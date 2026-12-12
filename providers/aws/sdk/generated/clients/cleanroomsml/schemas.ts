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
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:membership\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\/trained-model\\/[-a-zA-Z0-9_/.]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:membership\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\/trained-model-inference-job\\/[-a-zA-Z0-9_/.]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!\\s*$)[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:training-dataset\\/[-a-zA-Z0-9_/.]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:kms:[-a-z0-9]+:[0-9]{12}:key\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t\\r\\n]*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:audience-model\\/[-a-zA-Z0-9_/.]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:configured-audience-model\\/[-a-zA-Z0-9_/.]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws[-a-z]*:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:configured-model-algorithm\\/[-a-zA-Z0-9_/.]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:membership\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\/configured-model-algorithm-association\\/[-a-zA-Z0-9_/.]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:membership\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\/ml-input-channel\\/[-a-zA-Z0-9_/.]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:audience-generation-job\\/[-a-zA-Z0-9_/.]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-f]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:((membership\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\/(configured-model-algorithm-association|trained-model|trained-model-inference-job|ml-input-channel))|training-dataset|audience-model|configured-audience-model|audience-generation-job|configured-model-algorithm)\\/[-a-zA-Z0-9_/.]+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9\\.\\-_]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s3:\\/\\/.+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:cleanrooms:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:membership\\/[\\d\\w-]+\\/analysistemplate\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:[\\w]+:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:membership\\/[\\d\\w-]+\\/configuredtableassociation\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_](([a-zA-Z0-9_ ]+-)*([a-zA-Z0-9_ ]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z_]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_](([a-zA-Z0-9_]+-)*([a-zA-Z0-9_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9_](([a-z0-9_]+-)*([a-z0-9_]+))?$", "u"),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_#=@/;,\\- \\^\\$\\?\\[\\]\\{\\}\\|\\\\\\*\\+\\.\\(\\)]+$",
      "u",
    ),
  ),
);

export const CancelTrainedModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    trainedModelArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    versionIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type CancelTrainedModelRequest = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly versionIdentifier?: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
};

export const ValidationException = AccessDeniedException;

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
};

export const CancelTrainedModelInferenceJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      trainedModelInferenceJobArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
    }),
  );

export type CancelTrainedModelInferenceJobRequest = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly trainedModelInferenceJobArn: typeof Schema_String.Type;
};

export const CreateAudienceModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      audienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    }),
  );

export type CreateAudienceModelResponseContent = {
  readonly audienceModelArn: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      quotaName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quotaValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
      ),
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly quotaName?: typeof Schema_String.Type;
  readonly quotaValue?: typeof Schema_Number.Type;
};

export const CreateConfiguredAudienceModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredAudienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_9,
      ),
    }),
  );

export type CreateConfiguredAudienceModelResponseContent = {
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
};

export const CreateConfiguredModelAlgorithmResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredModelAlgorithmArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_11,
      ),
    }),
  );

export type CreateConfiguredModelAlgorithmResponseContent = {
  readonly configuredModelAlgorithmArn: typeof Schema_String.Type;
};

export const CreateConfiguredModelAlgorithmAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredModelAlgorithmAssociationArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
    }),
  );

export type CreateConfiguredModelAlgorithmAssociationResponseContent = {
  readonly configuredModelAlgorithmAssociationArn: typeof Schema_String.Type;
};

export const CreateMLInputChannelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      mlInputChannelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_13,
      ),
    }),
  );

export type CreateMLInputChannelResponseContent = {
  readonly mlInputChannelArn: typeof Schema_String.Type;
};

export const CreateTrainedModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      versionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type CreateTrainedModelResponseContent = {
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly versionIdentifier?: typeof Schema_String.Type;
};

export const InternalServiceException = AccessDeniedException;

export type InternalServiceException = {
  readonly message: typeof Schema_String.Type;
};

export const CreateTrainingDatasetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      trainingDatasetArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_5,
      ),
    }),
  );

export type CreateTrainingDatasetResponseContent = {
  readonly trainingDatasetArn: typeof Schema_String.Type;
};

export const DeleteAudienceGenerationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      audienceGenerationJobArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_15,
      ),
    }),
  );

export type DeleteAudienceGenerationJobRequest = {
  readonly audienceGenerationJobArn: typeof Schema_String.Type;
};

export const DeleteAudienceModelRequest = CreateAudienceModelResponseContent;

export type DeleteAudienceModelRequest = {
  readonly audienceModelArn: typeof Schema_String.Type;
};

export const DeleteConfiguredAudienceModelRequest =
  CreateConfiguredAudienceModelResponseContent;

export type DeleteConfiguredAudienceModelRequest = {
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
};

export const DeleteConfiguredAudienceModelPolicyRequest =
  CreateConfiguredAudienceModelResponseContent;

export type DeleteConfiguredAudienceModelPolicyRequest = {
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
};

export const DeleteConfiguredModelAlgorithmRequest =
  CreateConfiguredModelAlgorithmResponseContent;

export type DeleteConfiguredModelAlgorithmRequest = {
  readonly configuredModelAlgorithmArn: typeof Schema_String.Type;
};

export const DeleteConfiguredModelAlgorithmAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredModelAlgorithmAssociationArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type DeleteConfiguredModelAlgorithmAssociationRequest = {
  readonly configuredModelAlgorithmAssociationArn: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const DeleteMLConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type DeleteMLConfigurationRequest = {
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const DeleteMLInputChannelDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      mlInputChannelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_13,
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type DeleteMLInputChannelDataRequest = {
  readonly mlInputChannelArn: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const DeleteTrainedModelOutputRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      versionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type DeleteTrainedModelOutputRequest = {
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly versionIdentifier?: typeof Schema_String.Type;
};

export const DeleteTrainingDatasetRequest =
  CreateTrainingDatasetResponseContent;

export type DeleteTrainingDatasetRequest = {
  readonly trainingDatasetArn: typeof Schema_String.Type;
};

export const GetAudienceGenerationJobRequest =
  DeleteAudienceGenerationJobRequest;

export type GetAudienceGenerationJobRequest = {
  readonly audienceGenerationJobArn: typeof Schema_String.Type;
};

export const GetAudienceModelRequest = CreateAudienceModelResponseContent;

export type GetAudienceModelRequest = {
  readonly audienceModelArn: typeof Schema_String.Type;
};

export const GetCollaborationConfiguredModelAlgorithmAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredModelAlgorithmAssociationArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type GetCollaborationConfiguredModelAlgorithmAssociationRequest = {
  readonly configuredModelAlgorithmAssociationArn: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
};

export const GetCollaborationMLInputChannelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      mlInputChannelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_13,
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type GetCollaborationMLInputChannelRequest = {
  readonly mlInputChannelArn: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
};

export const GetCollaborationTrainedModelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      versionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type GetCollaborationTrainedModelRequest = {
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly versionIdentifier?: typeof Schema_String.Type;
};

export const GetConfiguredAudienceModelRequest =
  CreateConfiguredAudienceModelResponseContent;

export type GetConfiguredAudienceModelRequest = {
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
};

export const GetConfiguredAudienceModelPolicyRequest =
  CreateConfiguredAudienceModelResponseContent;

export type GetConfiguredAudienceModelPolicyRequest = {
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
};

export const GetConfiguredAudienceModelPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredAudienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      configuredAudienceModelPolicy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(20480),
      ),
      policyHash: Schema_String.check(
        Schema_isMinCodePoints(64),
        Schema_isMaxCodePoints(128),
        schemaPattern_16,
      ),
    }),
  );

export type GetConfiguredAudienceModelPolicyResponseContent = {
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
  readonly configuredAudienceModelPolicy: typeof Schema_String.Type;
  readonly policyHash: typeof Schema_String.Type;
};

export const GetConfiguredModelAlgorithmRequest =
  CreateConfiguredModelAlgorithmResponseContent;

export type GetConfiguredModelAlgorithmRequest = {
  readonly configuredModelAlgorithmArn: typeof Schema_String.Type;
};

export const GetConfiguredModelAlgorithmAssociationRequest =
  DeleteConfiguredModelAlgorithmAssociationRequest;

export type GetConfiguredModelAlgorithmAssociationRequest = {
  readonly configuredModelAlgorithmAssociationArn: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const GetMLConfigurationRequest = DeleteMLConfigurationRequest;

export type GetMLConfigurationRequest = {
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const GetMLInputChannelRequest = DeleteMLInputChannelDataRequest;

export type GetMLInputChannelRequest = {
  readonly mlInputChannelArn: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const GetTrainedModelRequest = DeleteTrainedModelOutputRequest;

export type GetTrainedModelRequest = {
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly versionIdentifier?: typeof Schema_String.Type;
};

export const GetTrainedModelInferenceJobRequest =
  CancelTrainedModelInferenceJobRequest;

export type GetTrainedModelInferenceJobRequest = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly trainedModelInferenceJobArn: typeof Schema_String.Type;
};

export const GetTrainingDatasetRequest = CreateTrainingDatasetResponseContent;

export type GetTrainingDatasetRequest = {
  readonly trainingDatasetArn: typeof Schema_String.Type;
};

export const ListAudienceExportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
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
      audienceGenerationJobArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_15,
          ),
        ),
      ),
    }),
);

export type ListAudienceExportJobsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly audienceGenerationJobArn?: typeof Schema_String.Type;
};

export const ListAudienceGenerationJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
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
      configuredAudienceModelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
      ),
      collaborationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListAudienceGenerationJobsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly configuredAudienceModelArn?: typeof Schema_String.Type;
  readonly collaborationId?: typeof Schema_String.Type;
};

export const ListAudienceModelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10240),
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

export type ListAudienceModelsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListCollaborationConfiguredModelAlgorithmAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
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
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type ListCollaborationConfiguredModelAlgorithmAssociationsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
};

export const ListCollaborationMLInputChannelsRequest =
  ListCollaborationConfiguredModelAlgorithmAssociationsRequest;

export type ListCollaborationMLInputChannelsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
};

export const ListCollaborationTrainedModelExportJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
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
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      trainedModelVersionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListCollaborationTrainedModelExportJobsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly trainedModelVersionIdentifier?: typeof Schema_String.Type;
};

export const ListCollaborationTrainedModelInferenceJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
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
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      trainedModelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      trainedModelVersionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListCollaborationTrainedModelInferenceJobsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly trainedModelArn?: typeof Schema_String.Type;
  readonly trainedModelVersionIdentifier?: typeof Schema_String.Type;
};

export const ListCollaborationTrainedModelsRequest =
  ListCollaborationConfiguredModelAlgorithmAssociationsRequest;

export type ListCollaborationTrainedModelsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
};

export const ListConfiguredAudienceModelsRequest = ListAudienceModelsRequest;

export type ListConfiguredAudienceModelsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListConfiguredModelAlgorithmAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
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
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type ListConfiguredModelAlgorithmAssociationsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const ListConfiguredModelAlgorithmsRequest = ListAudienceModelsRequest;

export type ListConfiguredModelAlgorithmsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListMLInputChannelsRequest =
  ListConfiguredModelAlgorithmAssociationsRequest;

export type ListMLInputChannelsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_17,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const ListTrainedModelInferenceJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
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
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      trainedModelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      trainedModelVersionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListTrainedModelInferenceJobsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly trainedModelArn?: typeof Schema_String.Type;
  readonly trainedModelVersionIdentifier?: typeof Schema_String.Type;
};

export const ListTrainedModelsRequest =
  ListConfiguredModelAlgorithmAssociationsRequest;

export type ListTrainedModelsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const ListTrainingDatasetsRequest = ListAudienceModelsRequest;

export type ListTrainingDatasetsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const PutConfiguredAudienceModelPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredAudienceModelPolicy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(20480),
      ),
      policyHash: Schema_String.check(
        Schema_isMinCodePoints(64),
        Schema_isMaxCodePoints(128),
        schemaPattern_16,
      ),
    }),
  );

export type PutConfiguredAudienceModelPolicyResponseContent = {
  readonly configuredAudienceModelPolicy: typeof Schema_String.Type;
  readonly policyHash: typeof Schema_String.Type;
};

export const StartAudienceGenerationJobResponseContent =
  DeleteAudienceGenerationJobRequest;

export type StartAudienceGenerationJobResponseContent = {
  readonly audienceGenerationJobArn: typeof Schema_String.Type;
};

export const StartTrainedModelInferenceJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      trainedModelInferenceJobArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
    }),
  );

export type StartTrainedModelInferenceJobResponseContent = {
  readonly trainedModelInferenceJobArn: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_17,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateConfiguredAudienceModelResponseContent =
  CreateConfiguredAudienceModelResponseContent;

export type UpdateConfiguredAudienceModelResponseContent = {
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
};

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SharedAudienceMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SharedAudienceMetrics" }),
);

export type SharedAudienceMetrics = typeof Schema_String.Type;

export const TagOnCreatePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TagOnCreatePolicy" }),
);

export type TagOnCreatePolicy = typeof Schema_String.Type;

export const InferenceContainerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageUri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_18,
    ),
  }).annotate({ identifier: "InferenceContainerConfig" }),
);

export type InferenceContainerConfig = {
  readonly imageUri: typeof Schema_String.Type;
};

export const PayerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    computePayerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
    syntheticDataPayerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
  }).annotate({ identifier: "PayerConfiguration" }),
);

export type PayerConfiguration = {
  readonly computePayerAccountId?: typeof Schema_String.Type;
  readonly syntheticDataPayerAccountId?: typeof Schema_String.Type;
};

export const HyperParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2500),
      schemaPattern_18,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_18,
      ),
    ).annotate({
      identifier: "HyperParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type HyperParameters = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_19,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_20,
      ),
    ).annotate({
      identifier: "Environment",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Environment = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const StoppingCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxRuntimeInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 86400 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(2419200).annotate({
            expected: "a value less than or equal to 2419200",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "StoppingCondition" }),
);

export type StoppingCondition = {
  readonly maxRuntimeInSeconds?: typeof Schema_Number.Type;
};

export const IncrementalTrainingDataChannel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      versionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      channelName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_21,
      ),
    }).annotate({ identifier: "IncrementalTrainingDataChannel" }),
);

export type IncrementalTrainingDataChannel = {
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly versionIdentifier?: typeof Schema_String.Type;
  readonly channelName: typeof Schema_String.Type;
};

export const ModelTrainingDataChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mlInputChannelArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_13,
    ),
    channelName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_21,
    ),
    s3DataDistributionType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<S3DataDistributionType> => S3DataDistributionType,
        ).annotate({ default: "FullyReplicated" }),
      ),
    ),
  }).annotate({ identifier: "ModelTrainingDataChannel" }),
);

export type ModelTrainingDataChannel = {
  readonly mlInputChannelArn: typeof Schema_String.Type;
  readonly channelName: typeof Schema_String.Type;
  readonly s3DataDistributionType?: S3DataDistributionType;
};

export const TrainingInputMode: Schema_Codec<TrainingInputMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "TrainingInputMode" }),
  );

export type TrainingInputMode = typeof Schema_String.Type;

export const AudienceGenerationJobStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AudienceGenerationJobStatus" }),
);

export type AudienceGenerationJobStatus = typeof Schema_String.Type;

export const StatusDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statusCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "StatusDetails" }),
);

export type StatusDetails = {
  readonly statusCode?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const AudienceModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudienceModelStatus" }),
);

export type AudienceModelStatus = typeof Schema_String.Type;

export const MLInputChannelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MLInputChannelStatus" }),
);

export type MLInputChannelStatus = typeof Schema_String.Type;

export const IncrementalTrainingDataChannelOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      channelName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_21,
      ),
      versionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      modelName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "IncrementalTrainingDataChannelOutput" }),
  );

export type IncrementalTrainingDataChannelOutput = {
  readonly channelName: typeof Schema_String.Type;
  readonly versionIdentifier?: typeof Schema_String.Type;
  readonly modelName: typeof Schema_String.Type;
};

export const TrainedModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrainedModelStatus" }),
);

export type TrainedModelStatus = typeof Schema_String.Type;

export const MetricsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricsStatus" }),
);

export type MetricsStatus = typeof Schema_String.Type;

export const LogsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogsStatus" }),
);

export type LogsStatus = typeof Schema_String.Type;

export const ConfiguredAudienceModelStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ConfiguredAudienceModelStatus" }),
);

export type ConfiguredAudienceModelStatus = typeof Schema_String.Type;

export const TrainedModelInferenceJobStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "TrainedModelInferenceJobStatus" }),
);

export type TrainedModelInferenceJobStatus = typeof Schema_String.Type;

export const ModelInferenceDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mlInputChannelArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_13,
    ),
  }).annotate({ identifier: "ModelInferenceDataSource" }),
);

export type ModelInferenceDataSource = {
  readonly mlInputChannelArn: typeof Schema_String.Type;
};

export const InferenceContainerExecutionParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxPayloadInMB: Schema_optionalKey(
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
    }).annotate({ identifier: "InferenceContainerExecutionParameters" }),
  );

export type InferenceContainerExecutionParameters = {
  readonly maxPayloadInMB?: typeof Schema_Number.Type;
};

export const InferenceEnvironmentMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10240),
      schemaPattern_19,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(16).annotate({
      expected: "a value with at most 16 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_20,
      ),
    ).annotate({
      identifier: "InferenceEnvironmentMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InferenceEnvironmentMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const TrainingDatasetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrainingDatasetStatus" }),
);

export type TrainingDatasetStatus = typeof Schema_String.Type;

export const CollaborationConfiguredModelAlgorithmAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      configuredModelAlgorithmAssociationArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      configuredModelAlgorithmArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_14,
      ),
    }).annotate({
      identifier: "CollaborationConfiguredModelAlgorithmAssociationSummary",
    }),
  );

export type CollaborationConfiguredModelAlgorithmAssociationSummary = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly configuredModelAlgorithmAssociationArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly configuredModelAlgorithmArn: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
};

export const ConfiguredModelAlgorithmAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      configuredModelAlgorithmAssociationArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      configuredModelAlgorithmArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }).annotate({ identifier: "ConfiguredModelAlgorithmAssociationSummary" }),
  );

export type ConfiguredModelAlgorithmAssociationSummary = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly configuredModelAlgorithmAssociationArn: typeof Schema_String.Type;
  readonly configuredModelAlgorithmArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
};

export const ConfiguredModelAlgorithmSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      configuredModelAlgorithmArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
    }).annotate({ identifier: "ConfiguredModelAlgorithmSummary" }),
);

export type ConfiguredModelAlgorithmSummary = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly configuredModelAlgorithmArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const PolicyExistenceCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyExistenceCondition" }),
);

export type PolicyExistenceCondition = typeof Schema_String.Type;

export const AudienceSizeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudienceSizeType" }),
);

export type AudienceSizeType = typeof Schema_String.Type;

export const MetricDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_23,
    ),
    regex: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
      schemaPattern_23,
    ),
  }).annotate({ identifier: "MetricDefinition" }),
);

export type MetricDefinition = {
  readonly name: typeof Schema_String.Type;
  readonly regex: typeof Schema_String.Type;
};

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceType" }),
);

export type InstanceType = typeof Schema_String.Type;

export const S3DataDistributionType: Schema_Codec<S3DataDistributionType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "S3DataDistributionType" }),
  );

export type S3DataDistributionType = typeof Schema_String.Type;

export const DatasetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasetType" }),
);

export type DatasetType = typeof Schema_String.Type;

export const S3ConfigMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1285),
      schemaPattern_22,
    ),
  }).annotate({ identifier: "S3ConfigMap" }),
);

export type S3ConfigMap = {
  readonly s3Uri: typeof Schema_String.Type;
};

export const InferenceInstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InferenceInstanceType" }),
);

export type InferenceInstanceType = typeof Schema_String.Type;

export const InferenceReceiverMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_14,
    ),
  }).annotate({ identifier: "InferenceReceiverMember" }),
);

export type InferenceReceiverMember = {
  readonly accountId: typeof Schema_String.Type;
};

export const AudienceExportJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudienceExportJobStatus" }),
);

export type AudienceExportJobStatus = typeof Schema_String.Type;

export const TrainedModelExportJobStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "TrainedModelExportJobStatus" }),
);

export type TrainedModelExportJobStatus = typeof Schema_String.Type;

export const TrainedModelExportReceiverMember =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_14,
      ),
    }).annotate({ identifier: "TrainedModelExportReceiverMember" }),
  );

export type TrainedModelExportReceiverMember = {
  readonly accountId: typeof Schema_String.Type;
};

export const ParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_27,
        ),
      ).annotate({
        identifier: "ParameterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ParameterMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const TrainedModelExportFileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrainedModelExportFileType" }),
);

export type TrainedModelExportFileType = typeof Schema_String.Type;

export const ResultFormat: Schema_Codec<ResultFormat> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ResultFormat" }),
  );

export type ResultFormat = typeof Schema_String.Type;

export const ColumnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColumnType" }),
);

export type ColumnType = typeof Schema_String.Type;

export const GlueDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tableName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_26,
    ),
    databaseName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_28,
    ),
    catalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
  }).annotate({ identifier: "GlueDataSource" }),
);

export type GlueDataSource = {
  readonly tableName: typeof Schema_String.Type;
  readonly databaseName: typeof Schema_String.Type;
  readonly catalogId?: typeof Schema_String.Type;
};

export const WorkerComputeType: Schema_Codec<WorkerComputeType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "WorkerComputeType" }),
  );

export type WorkerComputeType = typeof Schema_String.Type;

export const AccessBudgetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessBudgetType" }),
);

export type AccessBudgetType = typeof Schema_String.Type;

export const AutoRefreshMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoRefreshMode" }),
);

export type AutoRefreshMode = typeof Schema_String.Type;

export const LogType: Schema_Codec<LogType> = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "LogType" }),
);

export type LogType = typeof Schema_String.Type;

export const NoiseLevelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NoiseLevelType" }),
);

export type NoiseLevelType = typeof Schema_String.Type;

export const TrainedModelArtifactMaxSizeUnitType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "TrainedModelArtifactMaxSizeUnitType",
    }),
  );

export type TrainedModelArtifactMaxSizeUnitType = typeof Schema_String.Type;

export const TrainedModelExportsMaxSizeUnitType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "TrainedModelExportsMaxSizeUnitType",
    }),
  );

export type TrainedModelExportsMaxSizeUnitType = typeof Schema_String.Type;

export const TrainedModelInferenceMaxOutputSizeUnitType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "TrainedModelInferenceMaxOutputSizeUnitType",
    }),
  );

export type TrainedModelInferenceMaxOutputSizeUnitType =
  typeof Schema_String.Type;

export const SparkProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(500)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
    ).annotate({
      identifier: "SparkProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SparkProperties = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SyntheticDataColumnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SyntheticDataColumnType" }),
);

export type SyntheticDataColumnType = typeof Schema_String.Type;

export const MembershipInferenceAttackVersion =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "MembershipInferenceAttackVersion" }),
  );

export type MembershipInferenceAttackVersion = typeof Schema_String.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof Schema_String.Type;

export const CustomEntityConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customDataIdentifiers: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_30,
      ),
    ).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "CustomEntityConfig" }),
);

export type CustomEntityConfig = {
  readonly customDataIdentifiers: ReadonlyArray<typeof Schema_String.Type>;
};

export const CreateAudienceModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trainingDataStartTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    trainingDataEndTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_4,
    ),
    trainingDatasetArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
      ),
    ),
  }),
);

export type CreateAudienceModelRequest = {
  readonly trainingDataStartTime?: typeof Schema_String.Type;
  readonly trainingDataEndTime?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly trainingDatasetArn: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly description?: typeof Schema_String.Type;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags: TagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_17,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const AudienceGenerationJobSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      audienceGenerationJobArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_15,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      status: AudienceGenerationJobStatus,
      configuredAudienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      collaborationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      startedBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ),
      ),
    }).annotate({ identifier: "AudienceGenerationJobSummary" }),
);

export type AudienceGenerationJobSummary = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly audienceGenerationJobArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: AudienceGenerationJobStatus;
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
  readonly collaborationId?: typeof Schema_String.Type;
  readonly startedBy?: typeof Schema_String.Type;
};

export const GetAudienceModelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      trainingDataStartTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      trainingDataEndTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      audienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      trainingDatasetArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      status: AudienceModelStatus,
      statusDetails: Schema_optionalKey(optionalRestJsonMember(StatusDetails)),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_6,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
    }),
);

export type GetAudienceModelResponseContent = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly trainingDataStartTime?: typeof Schema_String.Type;
  readonly trainingDataEndTime?: typeof Schema_String.Type;
  readonly audienceModelArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly trainingDatasetArn: typeof Schema_String.Type;
  readonly status: AudienceModelStatus;
  readonly statusDetails?: StatusDetails;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly description?: typeof Schema_String.Type;
};

export const AudienceModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    audienceModelArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_4,
    ),
    trainingDatasetArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    status: AudienceModelStatus,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
      ),
    ),
  }).annotate({ identifier: "AudienceModelSummary" }),
);

export type AudienceModelSummary = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly audienceModelArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly trainingDatasetArn: typeof Schema_String.Type;
  readonly status: AudienceModelStatus;
  readonly description?: typeof Schema_String.Type;
};

export const CollaborationMLInputChannelSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      configuredModelAlgorithmAssociations: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      mlInputChannelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_13,
      ),
      status: MLInputChannelStatus,
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_14,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      payerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PayerConfiguration),
      ),
    }).annotate({ identifier: "CollaborationMLInputChannelSummary" }),
  );

export type CollaborationMLInputChannelSummary = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly configuredModelAlgorithmAssociations: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly mlInputChannelArn: typeof Schema_String.Type;
  readonly status: MLInputChannelStatus;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly payerConfiguration?: PayerConfiguration;
};

export const MLInputChannelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_4,
    ),
    configuredModelAlgorithmAssociations: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    protectedQueryIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    mlInputChannelArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_13,
    ),
    status: MLInputChannelStatus,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
      ),
    ),
    payerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PayerConfiguration),
    ),
  }).annotate({ identifier: "MLInputChannelSummary" }),
);

export type MLInputChannelSummary = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly configuredModelAlgorithmAssociations: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly protectedQueryIdentifier?: typeof Schema_String.Type;
  readonly mlInputChannelArn: typeof Schema_String.Type;
  readonly status: MLInputChannelStatus;
  readonly description?: typeof Schema_String.Type;
  readonly payerConfiguration?: PayerConfiguration;
};

export const ListTrainedModelVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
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
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      status: Schema_optionalKey(optionalRestJsonMember(TrainedModelStatus)),
    }),
);

export type ListTrainedModelVersionsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly status?: TrainedModelStatus;
};

export const CollaborationTrainedModelSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      versionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      incrementalTrainingDataChannels: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IncrementalTrainingDataChannelOutput).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      status: TrainedModelStatus,
      configuredModelAlgorithmAssociationArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_14,
      ),
      mlModelTrainingPayerAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ),
      ),
    }).annotate({ identifier: "CollaborationTrainedModelSummary" }),
  );

export type CollaborationTrainedModelSummary = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly versionIdentifier?: typeof Schema_String.Type;
  readonly incrementalTrainingDataChannels?: ReadonlyArray<IncrementalTrainingDataChannelOutput>;
  readonly description?: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly status: TrainedModelStatus;
  readonly configuredModelAlgorithmAssociationArn: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly mlModelTrainingPayerAccountId?: typeof Schema_String.Type;
};

export const TrainedModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    trainedModelArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    versionIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    incrementalTrainingDataChannels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IncrementalTrainingDataChannelOutput).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
      ),
    ),
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    status: TrainedModelStatus,
    configuredModelAlgorithmAssociationArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    mlModelTrainingPayerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
  }).annotate({ identifier: "TrainedModelSummary" }),
);

export type TrainedModelSummary = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly versionIdentifier?: typeof Schema_String.Type;
  readonly incrementalTrainingDataChannels?: ReadonlyArray<IncrementalTrainingDataChannelOutput>;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly status: TrainedModelStatus;
  readonly configuredModelAlgorithmAssociationArn: typeof Schema_String.Type;
  readonly mlModelTrainingPayerAccountId?: typeof Schema_String.Type;
};

export const TrainingDatasetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    trainingDatasetArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_4,
    ),
    status: TrainingDatasetStatus,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
      ),
    ),
  }).annotate({ identifier: "TrainingDatasetSummary" }),
);

export type TrainingDatasetSummary = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly trainingDatasetArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: TrainingDatasetStatus;
  readonly description?: typeof Schema_String.Type;
};

export const ListCollaborationConfiguredModelAlgorithmAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      collaborationConfiguredModelAlgorithmAssociations: Schema_Array(
        CollaborationConfiguredModelAlgorithmAssociationSummary,
      ),
    }),
  );

export type ListCollaborationConfiguredModelAlgorithmAssociationsResponseContent =
  {
    readonly nextToken?: typeof Schema_String.Type;
    readonly collaborationConfiguredModelAlgorithmAssociations: ReadonlyArray<CollaborationConfiguredModelAlgorithmAssociationSummary>;
  };

export const ListConfiguredModelAlgorithmAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      configuredModelAlgorithmAssociations: Schema_Array(
        ConfiguredModelAlgorithmAssociationSummary,
      ),
    }),
  );

export type ListConfiguredModelAlgorithmAssociationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly configuredModelAlgorithmAssociations: ReadonlyArray<ConfiguredModelAlgorithmAssociationSummary>;
};

export const ListConfiguredModelAlgorithmsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      configuredModelAlgorithms: Schema_Array(ConfiguredModelAlgorithmSummary),
    }),
  );

export type ListConfiguredModelAlgorithmsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly configuredModelAlgorithms: ReadonlyArray<ConfiguredModelAlgorithmSummary>;
};

export const PutConfiguredAudienceModelPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredAudienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      configuredAudienceModelPolicy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(20480),
      ),
      previousPolicyHash: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(64),
            Schema_isMaxCodePoints(128),
            schemaPattern_16,
          ),
        ),
      ),
      policyExistenceCondition: Schema_optionalKey(
        optionalRestJsonMember(PolicyExistenceCondition),
      ),
    }),
  );

export type PutConfiguredAudienceModelPolicyRequest = {
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
  readonly configuredAudienceModelPolicy: typeof Schema_String.Type;
  readonly previousPolicyHash?: typeof Schema_String.Type;
  readonly policyExistenceCondition?: PolicyExistenceCondition;
};

export const AudienceSizeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    audienceSizeType: AudienceSizeType,
    audienceSizeBins: Schema_Array(
      Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20000000).annotate({
          expected: "a value less than or equal to 20000000",
        }),
      ),
    ).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "AudienceSizeConfig" }),
);

export type AudienceSizeConfig = {
  readonly audienceSizeType: AudienceSizeType;
  readonly audienceSizeBins: ReadonlyArray<typeof Schema_Number.Type>;
};

export const AudienceSize = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: AudienceSizeType,
    value: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(20000000).annotate({
        expected: "a value less than or equal to 20000000",
      }),
    ),
  }).annotate({ identifier: "AudienceSize" }),
);

export type AudienceSize = {
  readonly type: AudienceSizeType;
  readonly value: typeof Schema_Number.Type;
};

export const ContainerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageUri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_18,
    ),
    entrypoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_18,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
    arguments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_18,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
    metricDefinitions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MetricDefinition).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(40),
        ),
      ),
    ),
  }).annotate({ identifier: "ContainerConfig" }),
);

export type ContainerConfig = {
  readonly imageUri: typeof Schema_String.Type;
  readonly entrypoint?: ReadonlyArray<typeof Schema_String.Type>;
  readonly arguments?: ReadonlyArray<typeof Schema_String.Type>;
  readonly metricDefinitions?: ReadonlyArray<MetricDefinition>;
};

export const ResourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 1 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    instanceType: InstanceType,
    volumeSizeInGB: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(8192).annotate({
        expected: "a value less than or equal to 8192",
      }),
    ),
  }).annotate({ identifier: "ResourceConfig" }),
);

export type ResourceConfig = {
  readonly instanceCount?: typeof Schema_Number.Type;
  readonly instanceType: InstanceType;
  readonly volumeSizeInGB: typeof Schema_Number.Type;
};

export const AudienceDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Destination: S3ConfigMap,
  }).annotate({ identifier: "AudienceDestination" }),
);

export type AudienceDestination = {
  readonly s3Destination: S3ConfigMap;
};

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Destination: S3ConfigMap,
  }).annotate({ identifier: "Destination" }),
);

export type Destination = {
  readonly s3Destination: S3ConfigMap;
};

export const InferenceResourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceType: InferenceInstanceType,
    instanceCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 1 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "InferenceResourceConfig" }),
);

export type InferenceResourceConfig = {
  readonly instanceType: InferenceInstanceType;
  readonly instanceCount?: typeof Schema_Number.Type;
};

export const InferenceOutputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accept: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "application/json" }).check(
            Schema_isMaxCodePoints(256),
            schemaPattern_18,
          ),
        ),
      ),
      members: Schema_Array(InferenceReceiverMember).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    }).annotate({ identifier: "InferenceOutputConfiguration" }),
);

export type InferenceOutputConfiguration = {
  readonly accept?: typeof Schema_String.Type;
  readonly members: ReadonlyArray<InferenceReceiverMember>;
};

export const TrainedModelExportOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      members: Schema_Array(TrainedModelExportReceiverMember).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    }).annotate({ identifier: "TrainedModelExportOutputConfiguration" }),
  );

export type TrainedModelExportOutputConfiguration = {
  readonly members: ReadonlyArray<TrainedModelExportReceiverMember>;
};

export const ProtectedQuerySQLParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      queryString: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(500000)),
        ),
      ),
      analysisTemplateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(200),
            schemaPattern_24,
          ),
        ),
      ),
      parameters: Schema_optionalKey(optionalRestJsonMember(ParameterMap)),
    }).annotate({
      identifier: "ProtectedQuerySQLParameters",
      format: "password",
    }),
);

export type ProtectedQuerySQLParameters = {
  readonly queryString?: typeof Schema_String.Type;
  readonly analysisTemplateArn?: typeof Schema_String.Type;
  readonly parameters?: ParameterMap;
};

export const ColumnSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    columnName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_26,
    ),
    columnTypes: Schema_Array(ColumnType).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }).annotate({ identifier: "ColumnSchema" }),
);

export type ColumnSchema = {
  readonly columnName: typeof Schema_String.Type;
  readonly columnTypes: ReadonlyArray<ColumnType>;
};

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    glueDataSource: GlueDataSource,
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = {
  readonly glueDataSource: GlueDataSource;
};

export const AccessBudgetDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    remainingBudget: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    budget: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    budgetType: AccessBudgetType,
    autoRefresh: Schema_optionalKey(optionalRestJsonMember(AutoRefreshMode)),
  }).annotate({ identifier: "AccessBudgetDetails" }),
);

export type AccessBudgetDetails = {
  readonly startTime: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
  readonly remainingBudget: typeof Schema_Number.Type;
  readonly budget: typeof Schema_Number.Type;
  readonly budgetType: AccessBudgetType;
  readonly autoRefresh?: AutoRefreshMode;
};

export const MetricsConfigurationPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    noiseLevel: NoiseLevelType,
  }).annotate({ identifier: "MetricsConfigurationPolicy" }),
);

export type MetricsConfigurationPolicy = {
  readonly noiseLevel: NoiseLevelType;
};

export const TrainedModelArtifactMaxSize = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      unit: TrainedModelArtifactMaxSizeUnitType,
      value: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0.01).annotate({
          expected: "a value greater than or equal to 0.01",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "TrainedModelArtifactMaxSize" }),
);

export type TrainedModelArtifactMaxSize = {
  readonly unit: TrainedModelArtifactMaxSizeUnitType;
  readonly value: typeof Schema_Number.Type;
};

export const TrainedModelExportsMaxSize = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    unit: TrainedModelExportsMaxSizeUnitType,
    value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0.01).annotate({
        expected: "a value greater than or equal to 0.01",
      }),
      Schema_isLessThanOrEqualTo(50).annotate({
        expected: "a value less than or equal to 50",
      }),
    ),
  }).annotate({ identifier: "TrainedModelExportsMaxSize" }),
);

export type TrainedModelExportsMaxSize = {
  readonly unit: TrainedModelExportsMaxSizeUnitType;
  readonly value: typeof Schema_Number.Type;
};

export const TrainedModelInferenceMaxOutputSize =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      unit: TrainedModelInferenceMaxOutputSizeUnitType,
      value: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0.01).annotate({
          expected: "a value greater than or equal to 0.01",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "TrainedModelInferenceMaxOutputSize" }),
  );

export type TrainedModelInferenceMaxOutputSize = {
  readonly unit: TrainedModelInferenceMaxOutputSizeUnitType;
  readonly value: typeof Schema_Number.Type;
};

export const WorkerComputeConfigurationProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          spark: SparkProperties,
        }).annotate({ title: "spark" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "WorkerComputeConfigurationProperties" }),
  );

export type WorkerComputeConfigurationProperties = {
  readonly spark: SparkProperties;
};

export const SyntheticDataColumnProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      columnName: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_29,
      ),
      columnType: SyntheticDataColumnType,
      isPredictiveValue: Schema_Boolean,
    }).annotate({ identifier: "SyntheticDataColumnProperties" }),
);

export type SyntheticDataColumnProperties = {
  readonly columnName: typeof Schema_String.Type;
  readonly columnType: SyntheticDataColumnType;
  readonly isPredictiveValue: typeof Schema_Boolean.Type;
};

export const MembershipInferenceAttackScore = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      attackVersion: MembershipInferenceAttackVersion,
      score: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "MembershipInferenceAttackScore" }),
);

export type MembershipInferenceAttackScore = {
  readonly attackVersion: MembershipInferenceAttackVersion;
  readonly score: typeof Schema_Number.Type;
};

export const LogRedactionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entitiesToRedact: Schema_Array(EntityType).check(
      Schema_isMinLength(1),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    customEntityConfig: Schema_optionalKey(
      optionalRestJsonMember(CustomEntityConfig),
    ),
  }).annotate({ identifier: "LogRedactionConfiguration" }),
);

export type LogRedactionConfiguration = {
  readonly entitiesToRedact: ReadonlyArray<EntityType>;
  readonly customEntityConfig?: CustomEntityConfig;
};

export const ListAudienceGenerationJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      audienceGenerationJobs: Schema_Array(AudienceGenerationJobSummary),
    }),
  );

export type ListAudienceGenerationJobsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly audienceGenerationJobs: ReadonlyArray<AudienceGenerationJobSummary>;
};

export const ListAudienceModelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      audienceModels: Schema_Array(AudienceModelSummary),
    }),
  );

export type ListAudienceModelsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly audienceModels: ReadonlyArray<AudienceModelSummary>;
};

export const ListCollaborationMLInputChannelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      collaborationMLInputChannelsList: Schema_Array(
        CollaborationMLInputChannelSummary,
      ),
    }),
  );

export type ListCollaborationMLInputChannelsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly collaborationMLInputChannelsList: ReadonlyArray<CollaborationMLInputChannelSummary>;
};

export const ListMLInputChannelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      mlInputChannelsList: Schema_Array(MLInputChannelSummary),
    }),
  );

export type ListMLInputChannelsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly mlInputChannelsList: ReadonlyArray<MLInputChannelSummary>;
};

export const ListCollaborationTrainedModelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      collaborationTrainedModels: Schema_Array(
        CollaborationTrainedModelSummary,
      ),
    }),
  );

export type ListCollaborationTrainedModelsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly collaborationTrainedModels: ReadonlyArray<CollaborationTrainedModelSummary>;
};

export const ListTrainedModelVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      trainedModels: Schema_Array(TrainedModelSummary),
    }),
  );

export type ListTrainedModelVersionsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly trainedModels: ReadonlyArray<TrainedModelSummary>;
};

export const ListTrainedModelsResponseContent =
  ListTrainedModelVersionsResponseContent;

export type ListTrainedModelsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly trainedModels: ReadonlyArray<TrainedModelSummary>;
};

export const ListTrainingDatasetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      trainingDatasets: Schema_Array(TrainingDatasetSummary),
    }),
  );

export type ListTrainingDatasetsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly trainingDatasets: ReadonlyArray<TrainingDatasetSummary>;
};

export const StartAudienceExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      audienceGenerationJobArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_15,
      ),
      audienceSize: AudienceSize,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
    }),
);

export type StartAudienceExportJobRequest = {
  readonly name: typeof Schema_String.Type;
  readonly audienceGenerationJobArn: typeof Schema_String.Type;
  readonly audienceSize: AudienceSize;
  readonly description?: typeof Schema_String.Type;
};

export const AudienceExportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_4,
    ),
    audienceGenerationJobArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_15,
    ),
    audienceSize: AudienceSize,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
      ),
    ),
    status: AudienceExportJobStatus,
    statusDetails: Schema_optionalKey(optionalRestJsonMember(StatusDetails)),
    outputLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1285),
          schemaPattern_22,
        ),
      ),
    ),
  }).annotate({ identifier: "AudienceExportJobSummary" }),
);

export type AudienceExportJobSummary = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly audienceGenerationJobArn: typeof Schema_String.Type;
  readonly audienceSize: AudienceSize;
  readonly description?: typeof Schema_String.Type;
  readonly status: AudienceExportJobStatus;
  readonly statusDetails?: StatusDetails;
  readonly outputLocation?: typeof Schema_String.Type;
};

export const RelevanceMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    audienceSize: AudienceSize,
    score: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RelevanceMetric" }),
);

export type RelevanceMetric = {
  readonly audienceSize: AudienceSize;
  readonly score?: typeof Schema_Number.Type;
};

export const CreateConfiguredModelAlgorithmRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      trainingContainerConfig: Schema_optionalKey(
        optionalRestJsonMember(ContainerConfig),
      ),
      inferenceContainerConfig: Schema_optionalKey(
        optionalRestJsonMember(InferenceContainerConfig),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type CreateConfiguredModelAlgorithmRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly trainingContainerConfig?: ContainerConfig;
  readonly inferenceContainerConfig?: InferenceContainerConfig;
  readonly tags?: TagMap;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const GetConfiguredModelAlgorithmResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      configuredModelAlgorithmArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      trainingContainerConfig: Schema_optionalKey(
        optionalRestJsonMember(ContainerConfig),
      ),
      inferenceContainerConfig: Schema_optionalKey(
        optionalRestJsonMember(InferenceContainerConfig),
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type GetConfiguredModelAlgorithmResponseContent = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly configuredModelAlgorithmArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly trainingContainerConfig?: ContainerConfig;
  readonly inferenceContainerConfig?: InferenceContainerConfig;
  readonly roleArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const CreateTrainedModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_4,
    ),
    configuredModelAlgorithmAssociationArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    hyperparameters: Schema_optionalKey(
      optionalRestJsonMember(HyperParameters),
    ),
    environment: Schema_optionalKey(optionalRestJsonMember(Environment)),
    resourceConfig: ResourceConfig,
    stoppingCondition: Schema_optionalKey(
      optionalRestJsonMember(StoppingCondition),
    ),
    incrementalTrainingDataChannels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IncrementalTrainingDataChannel).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    dataChannels: Schema_Array(ModelTrainingDataChannel).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    trainingInputMode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<TrainingInputMode> => TrainingInputMode,
        ).annotate({ default: "File" }),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
      ),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    mlModelTrainingPayerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
  }),
);

export type CreateTrainedModelRequest = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly configuredModelAlgorithmAssociationArn: typeof Schema_String.Type;
  readonly hyperparameters?: HyperParameters;
  readonly environment?: Environment;
  readonly resourceConfig: ResourceConfig;
  readonly stoppingCondition?: StoppingCondition;
  readonly incrementalTrainingDataChannels?: ReadonlyArray<IncrementalTrainingDataChannel>;
  readonly dataChannels: ReadonlyArray<ModelTrainingDataChannel>;
  readonly trainingInputMode?: TrainingInputMode;
  readonly description?: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly mlModelTrainingPayerAccountId?: typeof Schema_String.Type;
};

export const GetCollaborationTrainedModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      versionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      incrementalTrainingDataChannels: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IncrementalTrainingDataChannelOutput).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      status: TrainedModelStatus,
      statusDetails: Schema_optionalKey(optionalRestJsonMember(StatusDetails)),
      configuredModelAlgorithmAssociationArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      resourceConfig: Schema_optionalKey(
        optionalRestJsonMember(ResourceConfig),
      ),
      trainingInputMode: Schema_optionalKey(
        optionalRestJsonMember(TrainingInputMode),
      ),
      stoppingCondition: Schema_optionalKey(
        optionalRestJsonMember(StoppingCondition),
      ),
      metricsStatus: Schema_optionalKey(optionalRestJsonMember(MetricsStatus)),
      metricsStatusDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      logsStatus: Schema_optionalKey(optionalRestJsonMember(LogsStatus)),
      logsStatusDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      trainingContainerImageDigest: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      mlModelTrainingPayerAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ),
      ),
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_14,
      ),
    }),
  );

export type GetCollaborationTrainedModelResponseContent = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly versionIdentifier?: typeof Schema_String.Type;
  readonly incrementalTrainingDataChannels?: ReadonlyArray<IncrementalTrainingDataChannelOutput>;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: TrainedModelStatus;
  readonly statusDetails?: StatusDetails;
  readonly configuredModelAlgorithmAssociationArn: typeof Schema_String.Type;
  readonly resourceConfig?: ResourceConfig;
  readonly trainingInputMode?: TrainingInputMode;
  readonly stoppingCondition?: StoppingCondition;
  readonly metricsStatus?: MetricsStatus;
  readonly metricsStatusDetails?: typeof Schema_String.Type;
  readonly logsStatus?: LogsStatus;
  readonly logsStatusDetails?: typeof Schema_String.Type;
  readonly trainingContainerImageDigest?: typeof Schema_String.Type;
  readonly mlModelTrainingPayerAccountId?: typeof Schema_String.Type;
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
};

export const GetTrainedModelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      versionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      incrementalTrainingDataChannels: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IncrementalTrainingDataChannelOutput).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      status: TrainedModelStatus,
      statusDetails: Schema_optionalKey(optionalRestJsonMember(StatusDetails)),
      configuredModelAlgorithmAssociationArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      resourceConfig: Schema_optionalKey(
        optionalRestJsonMember(ResourceConfig),
      ),
      trainingInputMode: Schema_optionalKey(
        optionalRestJsonMember(TrainingInputMode),
      ),
      stoppingCondition: Schema_optionalKey(
        optionalRestJsonMember(StoppingCondition),
      ),
      metricsStatus: Schema_optionalKey(optionalRestJsonMember(MetricsStatus)),
      metricsStatusDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      logsStatus: Schema_optionalKey(optionalRestJsonMember(LogsStatus)),
      logsStatusDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      trainingContainerImageDigest: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      mlModelTrainingPayerAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ),
      ),
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      hyperparameters: Schema_optionalKey(
        optionalRestJsonMember(HyperParameters),
      ),
      environment: Schema_optionalKey(optionalRestJsonMember(Environment)),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_6,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      dataChannels: Schema_Array(ModelTrainingDataChannel).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }),
);

export type GetTrainedModelResponseContent = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly versionIdentifier?: typeof Schema_String.Type;
  readonly incrementalTrainingDataChannels?: ReadonlyArray<IncrementalTrainingDataChannelOutput>;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: TrainedModelStatus;
  readonly statusDetails?: StatusDetails;
  readonly configuredModelAlgorithmAssociationArn: typeof Schema_String.Type;
  readonly resourceConfig?: ResourceConfig;
  readonly trainingInputMode?: TrainingInputMode;
  readonly stoppingCondition?: StoppingCondition;
  readonly metricsStatus?: MetricsStatus;
  readonly metricsStatusDetails?: typeof Schema_String.Type;
  readonly logsStatus?: LogsStatus;
  readonly logsStatusDetails?: typeof Schema_String.Type;
  readonly trainingContainerImageDigest?: typeof Schema_String.Type;
  readonly mlModelTrainingPayerAccountId?: typeof Schema_String.Type;
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly hyperparameters?: HyperParameters;
  readonly environment?: Environment;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly dataChannels: ReadonlyArray<ModelTrainingDataChannel>;
};

export const ConfiguredAudienceModelOutputConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      destination: AudienceDestination,
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_10,
      ),
    }).annotate({ identifier: "ConfiguredAudienceModelOutputConfig" }),
  );

export type ConfiguredAudienceModelOutputConfig = {
  readonly destination: AudienceDestination;
  readonly roleArn: typeof Schema_String.Type;
};

export const MLOutputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    destination: Schema_optionalKey(optionalRestJsonMember(Destination)),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }).annotate({ identifier: "MLOutputConfiguration" }),
);

export type MLOutputConfiguration = {
  readonly destination?: Destination;
  readonly roleArn: typeof Schema_String.Type;
};

export const GetTrainedModelInferenceJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      trainedModelInferenceJobArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      configuredModelAlgorithmAssociationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      status: TrainedModelInferenceJobStatus,
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      trainedModelVersionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      resourceConfig: InferenceResourceConfig,
      outputConfiguration: InferenceOutputConfiguration,
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      dataSource: ModelInferenceDataSource,
      containerExecutionParameters: Schema_optionalKey(
        optionalRestJsonMember(InferenceContainerExecutionParameters),
      ),
      statusDetails: Schema_optionalKey(optionalRestJsonMember(StatusDetails)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      inferenceContainerImageDigest: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      environment: Schema_optionalKey(
        optionalRestJsonMember(InferenceEnvironmentMap),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_6,
          ),
        ),
      ),
      metricsStatus: Schema_optionalKey(optionalRestJsonMember(MetricsStatus)),
      metricsStatusDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      logsStatus: Schema_optionalKey(optionalRestJsonMember(LogsStatus)),
      logsStatusDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      mlModelInferencePayerAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ),
      ),
    }),
  );

export type GetTrainedModelInferenceJobResponseContent = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly trainedModelInferenceJobArn: typeof Schema_String.Type;
  readonly configuredModelAlgorithmAssociationArn?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: TrainedModelInferenceJobStatus;
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly trainedModelVersionIdentifier?: typeof Schema_String.Type;
  readonly resourceConfig: InferenceResourceConfig;
  readonly outputConfiguration: InferenceOutputConfiguration;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly dataSource: ModelInferenceDataSource;
  readonly containerExecutionParameters?: InferenceContainerExecutionParameters;
  readonly statusDetails?: StatusDetails;
  readonly description?: typeof Schema_String.Type;
  readonly inferenceContainerImageDigest?: typeof Schema_String.Type;
  readonly environment?: InferenceEnvironmentMap;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly metricsStatus?: MetricsStatus;
  readonly metricsStatusDetails?: typeof Schema_String.Type;
  readonly logsStatus?: LogsStatus;
  readonly logsStatusDetails?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly mlModelInferencePayerAccountId?: typeof Schema_String.Type;
};

export const StartTrainedModelInferenceJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      trainedModelVersionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      configuredModelAlgorithmAssociationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      resourceConfig: InferenceResourceConfig,
      outputConfiguration: InferenceOutputConfiguration,
      dataSource: ModelInferenceDataSource,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      containerExecutionParameters: Schema_optionalKey(
        optionalRestJsonMember(InferenceContainerExecutionParameters),
      ),
      environment: Schema_optionalKey(
        optionalRestJsonMember(InferenceEnvironmentMap),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_6,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      mlModelInferencePayerAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ),
      ),
    }),
  );

export type StartTrainedModelInferenceJobRequest = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly trainedModelVersionIdentifier?: typeof Schema_String.Type;
  readonly configuredModelAlgorithmAssociationArn?: typeof Schema_String.Type;
  readonly resourceConfig: InferenceResourceConfig;
  readonly outputConfiguration: InferenceOutputConfiguration;
  readonly dataSource: ModelInferenceDataSource;
  readonly description?: typeof Schema_String.Type;
  readonly containerExecutionParameters?: InferenceContainerExecutionParameters;
  readonly environment?: InferenceEnvironmentMap;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly mlModelInferencePayerAccountId?: typeof Schema_String.Type;
};

export const CollaborationTrainedModelInferenceJobSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      trainedModelInferenceJobArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      configuredModelAlgorithmAssociationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      trainedModelVersionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      status: TrainedModelInferenceJobStatus,
      outputConfiguration: InferenceOutputConfiguration,
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      metricsStatus: Schema_optionalKey(optionalRestJsonMember(MetricsStatus)),
      metricsStatusDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      logsStatus: Schema_optionalKey(optionalRestJsonMember(LogsStatus)),
      logsStatusDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      mlModelInferencePayerAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ),
      ),
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_14,
      ),
    }).annotate({ identifier: "CollaborationTrainedModelInferenceJobSummary" }),
  );

export type CollaborationTrainedModelInferenceJobSummary = {
  readonly trainedModelInferenceJobArn: typeof Schema_String.Type;
  readonly configuredModelAlgorithmAssociationArn?: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly trainedModelVersionIdentifier?: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly status: TrainedModelInferenceJobStatus;
  readonly outputConfiguration: InferenceOutputConfiguration;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly metricsStatus?: MetricsStatus;
  readonly metricsStatusDetails?: typeof Schema_String.Type;
  readonly logsStatus?: LogsStatus;
  readonly logsStatusDetails?: typeof Schema_String.Type;
  readonly mlModelInferencePayerAccountId?: typeof Schema_String.Type;
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
};

export const TrainedModelInferenceJobSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      trainedModelInferenceJobArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      configuredModelAlgorithmAssociationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      trainedModelVersionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      status: TrainedModelInferenceJobStatus,
      outputConfiguration: InferenceOutputConfiguration,
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      metricsStatus: Schema_optionalKey(optionalRestJsonMember(MetricsStatus)),
      metricsStatusDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      logsStatus: Schema_optionalKey(optionalRestJsonMember(LogsStatus)),
      logsStatusDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      mlModelInferencePayerAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ),
      ),
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "TrainedModelInferenceJobSummary" }),
);

export type TrainedModelInferenceJobSummary = {
  readonly trainedModelInferenceJobArn: typeof Schema_String.Type;
  readonly configuredModelAlgorithmAssociationArn?: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly trainedModelVersionIdentifier?: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly status: TrainedModelInferenceJobStatus;
  readonly outputConfiguration: InferenceOutputConfiguration;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly metricsStatus?: MetricsStatus;
  readonly metricsStatusDetails?: typeof Schema_String.Type;
  readonly logsStatus?: LogsStatus;
  readonly logsStatusDetails?: typeof Schema_String.Type;
  readonly mlModelInferencePayerAccountId?: typeof Schema_String.Type;
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
};

export const StartTrainedModelExportJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      trainedModelVersionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      outputConfiguration: TrainedModelExportOutputConfiguration,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
    }),
  );

export type StartTrainedModelExportJobRequest = {
  readonly name: typeof Schema_String.Type;
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly trainedModelVersionIdentifier?: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly outputConfiguration: TrainedModelExportOutputConfiguration;
  readonly description?: typeof Schema_String.Type;
};

export const CollaborationTrainedModelExportJobSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      outputConfiguration: TrainedModelExportOutputConfiguration,
      status: TrainedModelExportJobStatus,
      statusDetails: Schema_optionalKey(optionalRestJsonMember(StatusDetails)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_14,
      ),
      trainedModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      trainedModelVersionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }).annotate({ identifier: "CollaborationTrainedModelExportJobSummary" }),
  );

export type CollaborationTrainedModelExportJobSummary = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly outputConfiguration: TrainedModelExportOutputConfiguration;
  readonly status: TrainedModelExportJobStatus;
  readonly statusDetails?: StatusDetails;
  readonly description?: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly trainedModelArn: typeof Schema_String.Type;
  readonly trainedModelVersionIdentifier?: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
};

export const DatasetInputConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schema: Schema_Array(ColumnSchema).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
    dataSource: DataSource,
  }).annotate({ identifier: "DatasetInputConfig" }),
);

export type DatasetInputConfig = {
  readonly schema: ReadonlyArray<ColumnSchema>;
  readonly dataSource: DataSource;
};

export const AccessBudget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMaxCodePoints(200),
      schemaPattern_25,
    ),
    details: Schema_Array(AccessBudgetDetails).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
    aggregateRemainingBudget: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "AccessBudget" }),
);

export type AccessBudget = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly details: ReadonlyArray<AccessBudgetDetails>;
  readonly aggregateRemainingBudget: typeof Schema_Number.Type;
};

export const TrainedModelExportsConfigurationPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxSize: TrainedModelExportsMaxSize,
      filesToExport: Schema_Array(TrainedModelExportFileType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }).annotate({ identifier: "TrainedModelExportsConfigurationPolicy" }),
  );

export type TrainedModelExportsConfigurationPolicy = {
  readonly maxSize: TrainedModelExportsMaxSize;
  readonly filesToExport: ReadonlyArray<TrainedModelExportFileType>;
};

export const WorkerComputeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<WorkerComputeType> => WorkerComputeType,
        ).annotate({ default: "CR.1X" }),
      ),
    ),
    number: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 16 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
    ),
    properties: Schema_optionalKey(
      optionalRestJsonMember(WorkerComputeConfigurationProperties),
    ),
  }).annotate({ identifier: "WorkerComputeConfiguration" }),
);

export type WorkerComputeConfiguration = {
  readonly type?: WorkerComputeType;
  readonly number?: typeof Schema_Number.Type;
  readonly properties?: WorkerComputeConfigurationProperties;
};

export const ColumnClassificationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      columnMapping: Schema_Array(SyntheticDataColumnProperties).check(
        Schema_isMinLength(5),
      ),
    }).annotate({ identifier: "ColumnClassificationDetails" }),
);

export type ColumnClassificationDetails = {
  readonly columnMapping: ReadonlyArray<SyntheticDataColumnProperties>;
};

export const DataPrivacyScores = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipInferenceAttackScores: Schema_Array(
      MembershipInferenceAttackScore,
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
  }).annotate({ identifier: "DataPrivacyScores" }),
);

export type DataPrivacyScores = {
  readonly membershipInferenceAttackScores: ReadonlyArray<MembershipInferenceAttackScore>;
};

export const LogsConfigurationPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowedAccountIds: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    filterPattern: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    logType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend((): Schema_Codec<LogType> => LogType).annotate({
          default: "ALL",
        }),
      ),
    ),
    logRedactionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LogRedactionConfiguration),
    ),
  }).annotate({ identifier: "LogsConfigurationPolicy" }),
);

export type LogsConfigurationPolicy = {
  readonly allowedAccountIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly filterPattern?: typeof Schema_String.Type;
  readonly logType?: LogType;
  readonly logRedactionConfiguration?: LogRedactionConfiguration;
};

export const ListAudienceExportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      audienceExportJobs: Schema_Array(AudienceExportJobSummary),
    }),
  );

export type ListAudienceExportJobsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly audienceExportJobs: ReadonlyArray<AudienceExportJobSummary>;
};

export const AudienceQualityMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    relevanceMetrics: Schema_Array(RelevanceMetric),
    recallMetric: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AudienceQualityMetrics" }),
);

export type AudienceQualityMetrics = {
  readonly relevanceMetrics: ReadonlyArray<RelevanceMetric>;
  readonly recallMetric?: typeof Schema_Number.Type;
};

export const CreateConfiguredAudienceModelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      audienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      outputConfig: ConfiguredAudienceModelOutputConfig,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      sharedAudienceMetrics: Schema_Array(SharedAudienceMetrics).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      minMatchingSeedSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 500 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(25).annotate({
              expected: "a value greater than or equal to 25",
            }),
            Schema_isLessThanOrEqualTo(500000).annotate({
              expected: "a value less than or equal to 500000",
            }),
          ),
        ),
      ),
      audienceSizeConfig: Schema_optionalKey(
        optionalRestJsonMember(AudienceSizeConfig),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      childResourceTagOnCreatePolicy: Schema_optionalKey(
        optionalRestJsonMember(TagOnCreatePolicy),
      ),
    }),
  );

export type CreateConfiguredAudienceModelRequest = {
  readonly name: typeof Schema_String.Type;
  readonly audienceModelArn: typeof Schema_String.Type;
  readonly outputConfig: ConfiguredAudienceModelOutputConfig;
  readonly description?: typeof Schema_String.Type;
  readonly sharedAudienceMetrics: ReadonlyArray<SharedAudienceMetrics>;
  readonly minMatchingSeedSize?: typeof Schema_Number.Type;
  readonly audienceSizeConfig?: AudienceSizeConfig;
  readonly tags?: TagMap;
  readonly childResourceTagOnCreatePolicy?: TagOnCreatePolicy;
};

export const GetConfiguredAudienceModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      configuredAudienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      audienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      outputConfig: ConfiguredAudienceModelOutputConfig,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      status: ConfiguredAudienceModelStatus,
      sharedAudienceMetrics: Schema_Array(SharedAudienceMetrics).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      minMatchingSeedSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(25).annotate({
              expected: "a value greater than or equal to 25",
            }),
            Schema_isLessThanOrEqualTo(500000).annotate({
              expected: "a value less than or equal to 500000",
            }),
          ),
        ),
      ),
      audienceSizeConfig: Schema_optionalKey(
        optionalRestJsonMember(AudienceSizeConfig),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      childResourceTagOnCreatePolicy: Schema_optionalKey(
        optionalRestJsonMember(TagOnCreatePolicy),
      ),
    }),
  );

export type GetConfiguredAudienceModelResponseContent = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly audienceModelArn: typeof Schema_String.Type;
  readonly outputConfig: ConfiguredAudienceModelOutputConfig;
  readonly description?: typeof Schema_String.Type;
  readonly status: ConfiguredAudienceModelStatus;
  readonly sharedAudienceMetrics: ReadonlyArray<SharedAudienceMetrics>;
  readonly minMatchingSeedSize?: typeof Schema_Number.Type;
  readonly audienceSizeConfig?: AudienceSizeConfig;
  readonly tags?: TagMap;
  readonly childResourceTagOnCreatePolicy?: TagOnCreatePolicy;
};

export const UpdateConfiguredAudienceModelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredAudienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      outputConfig: Schema_optionalKey(
        optionalRestJsonMember(ConfiguredAudienceModelOutputConfig),
      ),
      audienceModelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      sharedAudienceMetrics: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SharedAudienceMetrics).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      minMatchingSeedSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(25).annotate({
              expected: "a value greater than or equal to 25",
            }),
            Schema_isLessThanOrEqualTo(500000).annotate({
              expected: "a value less than or equal to 500000",
            }),
          ),
        ),
      ),
      audienceSizeConfig: Schema_optionalKey(
        optionalRestJsonMember(AudienceSizeConfig),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
    }),
  );

export type UpdateConfiguredAudienceModelRequest = {
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
  readonly outputConfig?: ConfiguredAudienceModelOutputConfig;
  readonly audienceModelArn?: typeof Schema_String.Type;
  readonly sharedAudienceMetrics?: ReadonlyArray<SharedAudienceMetrics>;
  readonly minMatchingSeedSize?: typeof Schema_Number.Type;
  readonly audienceSizeConfig?: AudienceSizeConfig;
  readonly description?: typeof Schema_String.Type;
};

export const ConfiguredAudienceModelSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      audienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      outputConfig: ConfiguredAudienceModelOutputConfig,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      configuredAudienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      status: ConfiguredAudienceModelStatus,
    }).annotate({ identifier: "ConfiguredAudienceModelSummary" }),
);

export type ConfiguredAudienceModelSummary = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly audienceModelArn: typeof Schema_String.Type;
  readonly outputConfig: ConfiguredAudienceModelOutputConfig;
  readonly description?: typeof Schema_String.Type;
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
  readonly status: ConfiguredAudienceModelStatus;
};

export const GetMLConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      defaultOutputLocation: MLOutputConfiguration,
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetMLConfigurationResponseContent = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly defaultOutputLocation: MLOutputConfiguration;
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
};

export const PutMLConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    defaultOutputLocation: MLOutputConfiguration,
  }),
);

export type PutMLConfigurationRequest = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly defaultOutputLocation: MLOutputConfiguration;
};

export const ListCollaborationTrainedModelInferenceJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      collaborationTrainedModelInferenceJobs: Schema_Array(
        CollaborationTrainedModelInferenceJobSummary,
      ),
    }),
  );

export type ListCollaborationTrainedModelInferenceJobsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly collaborationTrainedModelInferenceJobs: ReadonlyArray<CollaborationTrainedModelInferenceJobSummary>;
};

export const ListTrainedModelInferenceJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      trainedModelInferenceJobs: Schema_Array(TrainedModelInferenceJobSummary),
    }),
  );

export type ListTrainedModelInferenceJobsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly trainedModelInferenceJobs: ReadonlyArray<TrainedModelInferenceJobSummary>;
};

export const ListCollaborationTrainedModelExportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      collaborationTrainedModelExportJobs: Schema_Array(
        CollaborationTrainedModelExportJobSummary,
      ),
    }),
  );

export type ListCollaborationTrainedModelExportJobsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly collaborationTrainedModelExportJobs: ReadonlyArray<CollaborationTrainedModelExportJobSummary>;
};

export const Dataset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: DatasetType,
    inputConfig: DatasetInputConfig,
  }).annotate({ identifier: "Dataset" }),
);

export type Dataset = {
  readonly type: DatasetType;
  readonly inputConfig: DatasetInputConfig;
};

export const PrivacyBudgets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        accessBudgets: Schema_Array(AccessBudget).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      }).annotate({ title: "accessBudgets" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrivacyBudgets" }),
);

export type PrivacyBudgets = {
  readonly accessBudgets: ReadonlyArray<AccessBudget>;
};

export const ComputeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        worker: WorkerComputeConfiguration,
      }).annotate({ title: "worker" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ComputeConfiguration" }),
);

export type ComputeConfiguration = {
  readonly worker: WorkerComputeConfiguration;
};

export const MLSyntheticDataParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    epsilon: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0.0001).annotate({
        expected: "a value greater than or equal to 0.0001",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    maxMembershipInferenceAttackScore: Schema_Number.annotate({
      format: "double",
    }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0.5).annotate({
        expected: "a value greater than or equal to 0.5",
      }),
      Schema_isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
    columnClassification: Schema_optionalKey(
      optionalRestJsonMember(ColumnClassificationDetails),
    ),
  }).annotate({ identifier: "MLSyntheticDataParameters" }),
);

export type MLSyntheticDataParameters = {
  readonly epsilon: typeof Schema_Number.Type;
  readonly maxMembershipInferenceAttackScore: typeof Schema_Number.Type;
  readonly columnClassification?: ColumnClassificationDetails;
};

export const SyntheticDataEvaluationScores = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataPrivacyScores: DataPrivacyScores,
    }).annotate({ identifier: "SyntheticDataEvaluationScores" }),
);

export type SyntheticDataEvaluationScores = {
  readonly dataPrivacyScores: DataPrivacyScores;
};

export const TrainedModelsConfigurationPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      containerLogs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(LogsConfigurationPolicy).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      containerMetrics: Schema_optionalKey(
        optionalRestJsonMember(MetricsConfigurationPolicy),
      ),
      maxArtifactSize: Schema_optionalKey(
        optionalRestJsonMember(TrainedModelArtifactMaxSize),
      ),
    }).annotate({ identifier: "TrainedModelsConfigurationPolicy" }),
  );

export type TrainedModelsConfigurationPolicy = {
  readonly containerLogs?: ReadonlyArray<LogsConfigurationPolicy>;
  readonly containerMetrics?: MetricsConfigurationPolicy;
  readonly maxArtifactSize?: TrainedModelArtifactMaxSize;
};

export const TrainedModelInferenceJobsConfigurationPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      containerLogs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(LogsConfigurationPolicy).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      maxOutputSize: Schema_optionalKey(
        optionalRestJsonMember(TrainedModelInferenceMaxOutputSize),
      ),
    }).annotate({ identifier: "TrainedModelInferenceJobsConfigurationPolicy" }),
  );

export type TrainedModelInferenceJobsConfigurationPolicy = {
  readonly containerLogs?: ReadonlyArray<LogsConfigurationPolicy>;
  readonly maxOutputSize?: TrainedModelInferenceMaxOutputSize;
};

export const ListConfiguredAudienceModelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      configuredAudienceModels: Schema_Array(ConfiguredAudienceModelSummary),
    }),
  );

export type ListConfiguredAudienceModelsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly configuredAudienceModels: ReadonlyArray<ConfiguredAudienceModelSummary>;
};

export const CreateTrainingDatasetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      trainingData: Schema_Array(Dataset).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
    }),
);

export type CreateTrainingDatasetRequest = {
  readonly name: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly trainingData: ReadonlyArray<Dataset>;
  readonly tags?: TagMap;
  readonly description?: typeof Schema_String.Type;
};

export const GetTrainingDatasetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      trainingDatasetArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      trainingData: Schema_Array(Dataset),
      status: TrainingDatasetStatus,
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
    }),
  );

export type GetTrainingDatasetResponseContent = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly trainingDatasetArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly trainingData: ReadonlyArray<Dataset>;
  readonly status: TrainingDatasetStatus;
  readonly roleArn: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly description?: typeof Schema_String.Type;
};

export const AudienceGenerationJobDataSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataSource: Schema_optionalKey(optionalRestJsonMember(S3ConfigMap)),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      sqlParameters: Schema_optionalKey(
        optionalRestJsonMember(ProtectedQuerySQLParameters),
      ),
      sqlComputeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ComputeConfiguration),
      ),
    }).annotate({ identifier: "AudienceGenerationJobDataSource" }),
);

export type AudienceGenerationJobDataSource = {
  readonly dataSource?: S3ConfigMap;
  readonly roleArn: typeof Schema_String.Type;
  readonly sqlParameters?: ProtectedQuerySQLParameters;
  readonly sqlComputeConfiguration?: ComputeConfiguration;
};

export const ProtectedQueryInputParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sqlParameters: ProtectedQuerySQLParameters,
      computeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ComputeConfiguration),
      ),
      resultFormat: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<ResultFormat> => ResultFormat,
          ).annotate({ default: "CSV" }),
        ),
      ),
    }).annotate({ identifier: "ProtectedQueryInputParameters" }),
);

export type ProtectedQueryInputParameters = {
  readonly sqlParameters: ProtectedQuerySQLParameters;
  readonly computeConfiguration?: ComputeConfiguration;
  readonly resultFormat?: ResultFormat;
};

export const SyntheticDataConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    syntheticDataParameters: MLSyntheticDataParameters,
    syntheticDataEvaluationScores: Schema_optionalKey(
      optionalRestJsonMember(SyntheticDataEvaluationScores),
    ),
  }).annotate({ identifier: "SyntheticDataConfiguration" }),
);

export type SyntheticDataConfiguration = {
  readonly syntheticDataParameters: MLSyntheticDataParameters;
  readonly syntheticDataEvaluationScores?: SyntheticDataEvaluationScores;
};

export const PrivacyConfigurationPolicies = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      trainedModels: Schema_optionalKey(
        optionalRestJsonMember(TrainedModelsConfigurationPolicy),
      ),
      trainedModelExports: Schema_optionalKey(
        optionalRestJsonMember(TrainedModelExportsConfigurationPolicy),
      ),
      trainedModelInferenceJobs: Schema_optionalKey(
        optionalRestJsonMember(TrainedModelInferenceJobsConfigurationPolicy),
      ),
    }).annotate({ identifier: "PrivacyConfigurationPolicies" }),
);

export type PrivacyConfigurationPolicies = {
  readonly trainedModels?: TrainedModelsConfigurationPolicy;
  readonly trainedModelExports?: TrainedModelExportsConfigurationPolicy;
  readonly trainedModelInferenceJobs?: TrainedModelInferenceJobsConfigurationPolicy;
};

export const GetAudienceGenerationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      audienceGenerationJobArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_15,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      status: AudienceGenerationJobStatus,
      statusDetails: Schema_optionalKey(optionalRestJsonMember(StatusDetails)),
      configuredAudienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      seedAudience: Schema_optionalKey(
        optionalRestJsonMember(AudienceGenerationJobDataSource),
      ),
      includeSeedInOutput: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      collaborationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      metrics: Schema_optionalKey(
        optionalRestJsonMember(AudienceQualityMetrics),
      ),
      startedBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      protectedQueryIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetAudienceGenerationJobResponseContent = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly audienceGenerationJobArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: AudienceGenerationJobStatus;
  readonly statusDetails?: StatusDetails;
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
  readonly seedAudience?: AudienceGenerationJobDataSource;
  readonly includeSeedInOutput?: typeof Schema_Boolean.Type;
  readonly collaborationId?: typeof Schema_String.Type;
  readonly metrics?: AudienceQualityMetrics;
  readonly startedBy?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly protectedQueryIdentifier?: typeof Schema_String.Type;
};

export const StartAudienceGenerationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      configuredAudienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      seedAudience: AudienceGenerationJobDataSource,
      includeSeedInOutput: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      collaborationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type StartAudienceGenerationJobRequest = {
  readonly name: typeof Schema_String.Type;
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
  readonly seedAudience: AudienceGenerationJobDataSource;
  readonly includeSeedInOutput?: typeof Schema_Boolean.Type;
  readonly collaborationId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const InputChannelDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        protectedQueryInputParameters: ProtectedQueryInputParameters,
      }).annotate({ title: "protectedQueryInputParameters" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InputChannelDataSource" }),
);

export type InputChannelDataSource = {
  readonly protectedQueryInputParameters: ProtectedQueryInputParameters;
};

export const GetCollaborationMLInputChannelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      mlInputChannelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_13,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      configuredModelAlgorithmAssociations: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      status: MLInputChannelStatus,
      statusDetails: Schema_optionalKey(optionalRestJsonMember(StatusDetails)),
      retentionInDays: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
      numberOfRecords: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100000000000).annotate({
              expected: "a value less than or equal to 100000000000",
            }),
          ),
        ),
      ),
      privacyBudgets: Schema_optionalKey(
        optionalRestJsonMember(PrivacyBudgets),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      syntheticDataConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SyntheticDataConfiguration),
      ),
      payerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PayerConfiguration),
      ),
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_14,
      ),
    }),
  );

export type GetCollaborationMLInputChannelResponseContent = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly mlInputChannelArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly configuredModelAlgorithmAssociations: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly status: MLInputChannelStatus;
  readonly statusDetails?: StatusDetails;
  readonly retentionInDays: typeof Schema_Number.Type;
  readonly numberOfRecords?: typeof Schema_Number.Type;
  readonly privacyBudgets?: PrivacyBudgets;
  readonly description?: typeof Schema_String.Type;
  readonly syntheticDataConfiguration?: SyntheticDataConfiguration;
  readonly payerConfiguration?: PayerConfiguration;
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
};

export const PrivacyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policies: PrivacyConfigurationPolicies,
  }).annotate({ identifier: "PrivacyConfiguration" }),
);

export type PrivacyConfiguration = {
  readonly policies: PrivacyConfigurationPolicies;
};

export const InputChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataSource: InputChannelDataSource,
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }).annotate({ identifier: "InputChannel" }),
);

export type InputChannel = {
  readonly dataSource: InputChannelDataSource;
  readonly roleArn: typeof Schema_String.Type;
};

export const CreateConfiguredModelAlgorithmAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      configuredModelAlgorithmArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      privacyConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PrivacyConfiguration),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateConfiguredModelAlgorithmAssociationRequest = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly configuredModelAlgorithmArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly privacyConfiguration?: PrivacyConfiguration;
  readonly tags?: TagMap;
};

export const GetCollaborationConfiguredModelAlgorithmAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      configuredModelAlgorithmAssociationArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      configuredModelAlgorithmArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_14,
      ),
      privacyConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PrivacyConfiguration),
      ),
    }),
  );

export type GetCollaborationConfiguredModelAlgorithmAssociationResponseContent =
  {
    readonly createTime: typeof Schema_String.Type;
    readonly updateTime: typeof Schema_String.Type;
    readonly configuredModelAlgorithmAssociationArn: typeof Schema_String.Type;
    readonly membershipIdentifier: typeof Schema_String.Type;
    readonly collaborationIdentifier: typeof Schema_String.Type;
    readonly configuredModelAlgorithmArn: typeof Schema_String.Type;
    readonly name: typeof Schema_String.Type;
    readonly description?: typeof Schema_String.Type;
    readonly creatorAccountId: typeof Schema_String.Type;
    readonly privacyConfiguration?: PrivacyConfiguration;
  };

export const GetConfiguredModelAlgorithmAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      configuredModelAlgorithmAssociationArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      configuredModelAlgorithmArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      privacyConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PrivacyConfiguration),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetConfiguredModelAlgorithmAssociationResponseContent = {
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly configuredModelAlgorithmAssociationArn: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly configuredModelAlgorithmArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly privacyConfiguration?: PrivacyConfiguration;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreateMLInputChannelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      configuredModelAlgorithmAssociations: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      inputChannel: InputChannel,
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      retentionInDays: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_6,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      payerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PayerConfiguration),
      ),
    }),
);

export type CreateMLInputChannelRequest = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly configuredModelAlgorithmAssociations: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly inputChannel: InputChannel;
  readonly name: typeof Schema_String.Type;
  readonly retentionInDays: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly payerConfiguration?: PayerConfiguration;
};

export const GetMLInputChannelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      mlInputChannelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_13,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_4,
      ),
      configuredModelAlgorithmAssociations: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      status: MLInputChannelStatus,
      statusDetails: Schema_optionalKey(optionalRestJsonMember(StatusDetails)),
      retentionInDays: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
      numberOfRecords: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100000000000).annotate({
              expected: "a value less than or equal to 100000000000",
            }),
          ),
        ),
      ),
      privacyBudgets: Schema_optionalKey(
        optionalRestJsonMember(PrivacyBudgets),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_7),
        ),
      ),
      syntheticDataConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SyntheticDataConfiguration),
      ),
      payerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PayerConfiguration),
      ),
      createTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      inputChannel: InputChannel,
      protectedQueryIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      numberOfFiles: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1000000).annotate({
              expected: "a value less than or equal to 1000000",
            }),
          ),
        ),
      ),
      sizeInGb: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1000000).annotate({
              expected: "a value less than or equal to 1000000",
            }),
          ),
        ),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_6,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetMLInputChannelResponseContent = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly mlInputChannelArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly configuredModelAlgorithmAssociations: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly status: MLInputChannelStatus;
  readonly statusDetails?: StatusDetails;
  readonly retentionInDays: typeof Schema_Number.Type;
  readonly numberOfRecords?: typeof Schema_Number.Type;
  readonly privacyBudgets?: PrivacyBudgets;
  readonly description?: typeof Schema_String.Type;
  readonly syntheticDataConfiguration?: SyntheticDataConfiguration;
  readonly payerConfiguration?: PayerConfiguration;
  readonly createTime: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_String.Type;
  readonly inputChannel: InputChannel;
  readonly protectedQueryIdentifier?: typeof Schema_String.Type;
  readonly numberOfFiles?: typeof Schema_Number.Type;
  readonly sizeInGb?: typeof Schema_Number.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

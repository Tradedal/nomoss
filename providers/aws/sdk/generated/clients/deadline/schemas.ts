// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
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
  Schema_isPattern(new globalThis.RegExp("^farm-[0-9a-f]{32}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^d-[0-9a-f]{10}$|^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^fleet-[0-9a-f]{32}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^queue-[0-9a-f]{32}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^job-[0-9a-f]{32}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^worker-[0-9a-f]{32}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^budget-[0-9a-f]{32}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):kms:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:key\\/[\\w-]{1,120}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):iam::\\d{12}:role(\\/[!-.0-~]+)*\\/[\\w+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sp-[0-9a-f]{32}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpc-[\\w]{1,120}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[\\w]{1,120}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[\\w]{1,120}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^le-[0-9a-f]{32}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^limit-[0-9a-f]{32}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]{1,100}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^monitor-[0-9a-f]{32}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z ]*$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^queueenv-[0-9a-f]{32}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[0-9a-z]{1,32}-[.0-9a-z]{1,32}$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^volume-[0-9a-f]{32}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^session-[0-9a-f]{32}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^sessionaction-[0-9a-f]{32}-(0|([1-9][0-9]{0,9}))$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-f]{32}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^step-[0-9a-f]{32}$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^task-[0-9a-f]{32}-(0|([1-9][0-9]{0,9}))$", "u"),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^UTC[-+][01][0-9]:(30|00)$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_/]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\.\\-]{0,255}$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_.:-]*$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(STEP:step-[0-9a-f]{32}:.*)|(JOB:job-[0-9a-f]{32}:.*)$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z][A-Z0-9_]*$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-]?(0|[1-9][0-9]*)$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[-]?(0|[1-9][0-9]*)([.][0-9]+)?([eE][+-]?[0-9]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([Tt][Rr][Uu][Ee]|[Ff][Aa][Ll][Ss][Ee]|[Yy][Ee][Ss]|[Nn][Oo]|[Oo][Nn]|[Oo][Ff][Ff]|[01])$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?:[a-z][a-z0-9-]{0,30})?$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\"'/\\[\\]:;|=,+*?<>\\s]*$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):secretsmanager:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:secret:[a-zA-Z0-9-/_+=.@]{1,2028}$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?:[0-9]{1,3}\\.){3}[0-9]{1,3}$", "u"),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?:[A-F0-9]{1,4}:){7}[A-F0-9]{1,4}$", "u"),
  ),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z][a-zA-Z0-9]{0,63}:)?amount(\\.[a-zA-Z][a-zA-Z0-9]{0,63})+$",
      "u",
    ),
  ),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z][a-zA-Z0-9]{0,63}:)?attr(\\.[a-zA-Z][a-zA-Z0-9]{0,63})+$",
      "u",
    ),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z_]([a-zA-Z0-9_\\-]{0,99})$", "u"),
  ),
);

export const InternalServerErrorException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      retryAfterSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type InternalServerErrorException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const AssumeFleetRoleForReadRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      fleetId: Schema_String.check(schemaPattern_5),
    }),
);

export type AssumeFleetRoleForReadRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
};

export const AssumeFleetRoleForWorkerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      fleetId: Schema_String.check(schemaPattern_5),
      workerId: Schema_String.check(schemaPattern_8),
    }),
);

export type AssumeFleetRoleForWorkerRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
};

export const AssumeQueueRoleForReadRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
    }),
);

export type AssumeQueueRoleForReadRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
};

export const AssumeQueueRoleForUserRequest = AssumeQueueRoleForReadRequest;

export type AssumeQueueRoleForUserRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
};

export const AssumeQueueRoleForWorkerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      fleetId: Schema_String.check(schemaPattern_5),
      workerId: Schema_String.check(schemaPattern_8),
      queueId: Schema_String.check(schemaPattern_6),
    }),
);

export type AssumeQueueRoleForWorkerRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
};

export const CreateBudgetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      budgetId: Schema_String.check(schemaPattern_9),
    }),
);

export type CreateBudgetResponseContent = {
  readonly budgetId: typeof Schema_String.Type;
};

export const CreateFarmResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
  }),
);

export type CreateFarmResponseContent = {
  readonly farmId: typeof Schema_String.Type;
};

export const CreateFleetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fleetId: Schema_String.check(schemaPattern_5),
  }),
);

export type CreateFleetResponseContent = {
  readonly fleetId: typeof Schema_String.Type;
};

export const CreateJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(schemaPattern_7),
  }),
);

export type CreateJobResponseContent = {
  readonly jobId: typeof Schema_String.Type;
};

export const CreateLicenseEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      licenseEndpointId: Schema_String.check(schemaPattern_16),
    }),
  );

export type CreateLicenseEndpointResponseContent = {
  readonly licenseEndpointId: typeof Schema_String.Type;
};

export const CreateLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    amountRequirementName: Schema_String.check(Schema_isMaxCodePoints(1024)),
    maxCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password", default: "" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
  }),
);

export type CreateLimitRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly amountRequirementName: typeof Schema_String.Type;
  readonly maxCount: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
};

export const CreateLimitResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    limitId: Schema_String.check(schemaPattern_17),
  }),
);

export type CreateLimitResponseContent = {
  readonly limitId: typeof Schema_String.Type;
};

export const CreateMonitorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      monitorId: Schema_String.check(schemaPattern_20),
      identityCenterApplicationArn: Schema_String,
    }),
);

export type CreateMonitorResponseContent = {
  readonly monitorId: typeof Schema_String.Type;
  readonly identityCenterApplicationArn: typeof Schema_String.Type;
};

export const CreateQueueResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queueId: Schema_String.check(schemaPattern_6),
  }),
);

export type CreateQueueResponseContent = {
  readonly queueId: typeof Schema_String.Type;
};

export const CreateQueueEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      queueEnvironmentId: Schema_String.check(schemaPattern_22),
    }),
  );

export type CreateQueueEnvironmentResponseContent = {
  readonly queueEnvironmentId: typeof Schema_String.Type;
};

export const CreateQueueFleetAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
      fleetId: Schema_String.check(schemaPattern_5),
    }),
  );

export type CreateQueueFleetAssociationRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
};

export const CreateQueueLimitAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
      limitId: Schema_String.check(schemaPattern_17),
    }),
  );

export type CreateQueueLimitAssociationRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly limitId: typeof Schema_String.Type;
};

export const CreateStorageProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      storageProfileId: Schema_String.check(schemaPattern_12),
    }),
  );

export type CreateStorageProfileResponseContent = {
  readonly storageProfileId: typeof Schema_String.Type;
};

export const CreateWorkerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workerId: Schema_String.check(schemaPattern_8),
    }),
);

export type CreateWorkerResponseContent = {
  readonly workerId: typeof Schema_String.Type;
};

export const DeleteBudgetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    budgetId: Schema_String.check(schemaPattern_9),
  }),
);

export type DeleteBudgetRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly budgetId: typeof Schema_String.Type;
};

export const DeleteFarmRequest = CreateFarmResponseContent;

export type DeleteFarmRequest = {
  readonly farmId: typeof Schema_String.Type;
};

export const DeleteFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type DeleteFleetRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteLicenseEndpointRequest =
  CreateLicenseEndpointResponseContent;

export type DeleteLicenseEndpointRequest = {
  readonly licenseEndpointId: typeof Schema_String.Type;
};

export const DeleteLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    limitId: Schema_String.check(schemaPattern_17),
  }),
);

export type DeleteLimitRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly limitId: typeof Schema_String.Type;
};

export const DeleteMeteredProductRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      licenseEndpointId: Schema_String.check(schemaPattern_16),
      productId: Schema_String.check(schemaPattern_23),
    }),
);

export type DeleteMeteredProductRequest = {
  readonly licenseEndpointId: typeof Schema_String.Type;
  readonly productId: typeof Schema_String.Type;
};

export const DeleteMonitorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorId: Schema_String.check(schemaPattern_20),
  }),
);

export type DeleteMonitorRequest = {
  readonly monitorId: typeof Schema_String.Type;
};

export const DeleteQueueRequest = AssumeQueueRoleForReadRequest;

export type DeleteQueueRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
};

export const DeleteQueueEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
      queueEnvironmentId: Schema_String.check(schemaPattern_22),
    }),
);

export type DeleteQueueEnvironmentRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly queueEnvironmentId: typeof Schema_String.Type;
};

export const DeleteQueueFleetAssociationRequest =
  CreateQueueFleetAssociationRequest;

export type DeleteQueueFleetAssociationRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
};

export const DeleteQueueLimitAssociationRequest =
  CreateQueueLimitAssociationRequest;

export type DeleteQueueLimitAssociationRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly limitId: typeof Schema_String.Type;
};

export const DeleteStorageProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      storageProfileId: Schema_String.check(schemaPattern_12),
    }),
);

export type DeleteStorageProfileRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly storageProfileId: typeof Schema_String.Type;
};

export const DeleteVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    volumeId: Schema_String.check(schemaPattern_24),
  }),
);

export type DeleteVolumeRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly volumeId: typeof Schema_String.Type;
};

export const DeleteWorkerRequest = AssumeFleetRoleForWorkerRequest;

export type DeleteWorkerRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
};

export const DisassociateMemberFromFarmRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      principalId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(47),
        schemaPattern_3,
      ),
    }),
  );

export type DisassociateMemberFromFarmRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly principalId: typeof Schema_String.Type;
};

export const DisassociateMemberFromFleetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      fleetId: Schema_String.check(schemaPattern_5),
      principalId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(47),
        schemaPattern_3,
      ),
    }),
  );

export type DisassociateMemberFromFleetRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly principalId: typeof Schema_String.Type;
};

export const DisassociateMemberFromJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
      jobId: Schema_String.check(schemaPattern_7),
      principalId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(47),
        schemaPattern_3,
      ),
    }),
  );

export type DisassociateMemberFromJobRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly principalId: typeof Schema_String.Type;
};

export const DisassociateMemberFromQueueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
      principalId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(47),
        schemaPattern_3,
      ),
    }),
  );

export type DisassociateMemberFromQueueRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly principalId: typeof Schema_String.Type;
};

export const GetBudgetRequest = DeleteBudgetRequest;

export type GetBudgetRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly budgetId: typeof Schema_String.Type;
};

export const GetFarmRequest = CreateFarmResponseContent;

export type GetFarmRequest = {
  readonly farmId: typeof Schema_String.Type;
};

export const GetFarmResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    costScaleFactor: Schema_Number.annotate({
      format: "float",
      default: 1,
    }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }),
);

export type GetFarmResponseContent = {
  readonly farmId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly costScaleFactor: typeof Schema_Number.Type;
};

export const GetFleetRequest = AssumeFleetRoleForReadRequest;

export type GetFleetRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
};

export const GetJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
  }),
);

export type GetJobRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
};

export const GetLicenseEndpointRequest = CreateLicenseEndpointResponseContent;

export type GetLicenseEndpointRequest = {
  readonly licenseEndpointId: typeof Schema_String.Type;
};

export const GetLimitRequest = DeleteLimitRequest;

export type GetLimitRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly limitId: typeof Schema_String.Type;
};

export const GetLimitResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    limitId: Schema_String.check(schemaPattern_17),
    currentCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    amountRequirementName: Schema_String.check(Schema_isMaxCodePoints(1024)),
    maxCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
  }),
);

export type GetLimitResponseContent = {
  readonly farmId: typeof Schema_String.Type;
  readonly limitId: typeof Schema_String.Type;
  readonly currentCount: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly amountRequirementName: typeof Schema_String.Type;
  readonly maxCount: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
};

export const GetMonitorRequest = DeleteMonitorRequest;

export type GetMonitorRequest = {
  readonly monitorId: typeof Schema_String.Type;
};

export const GetMonitorResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorId: Schema_String.check(schemaPattern_20),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    subdomain: Schema_String.check(schemaPattern_19),
    url: Schema_String,
    roleArn: Schema_String.check(schemaPattern_11),
    identityCenterInstanceArn: Schema_String.check(schemaPattern_18),
    identityCenterRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25),
          schemaPattern_4,
        ),
      ),
    ),
    identityCenterApplicationArn: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetMonitorResponseContent = {
  readonly monitorId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly subdomain: typeof Schema_String.Type;
  readonly url: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly identityCenterInstanceArn: typeof Schema_String.Type;
  readonly identityCenterRegion?: typeof Schema_String.Type;
  readonly identityCenterApplicationArn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const GetMonitorSettingsRequest = DeleteMonitorRequest;

export type GetMonitorSettingsRequest = {
  readonly monitorId: typeof Schema_String.Type;
};

export const GetQueueRequest = AssumeQueueRoleForReadRequest;

export type GetQueueRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
};

export const GetQueueEnvironmentRequest = DeleteQueueEnvironmentRequest;

export type GetQueueEnvironmentRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly queueEnvironmentId: typeof Schema_String.Type;
};

export const GetQueueFleetAssociationRequest =
  CreateQueueFleetAssociationRequest;

export type GetQueueFleetAssociationRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
};

export const GetQueueLimitAssociationRequest =
  CreateQueueLimitAssociationRequest;

export type GetQueueLimitAssociationRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly limitId: typeof Schema_String.Type;
};

export const GetSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    sessionId: Schema_String.check(schemaPattern_25),
  }),
);

export type GetSessionRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const GetSessionActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    sessionActionId: Schema_String.check(schemaPattern_26),
  }),
);

export type GetSessionActionRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly sessionActionId: typeof Schema_String.Type;
};

export const GetSessionsStatisticsAggregationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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
      aggregationId: Schema_String.check(schemaPattern_27),
    }),
  );

export type GetSessionsStatisticsAggregationRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly aggregationId: typeof Schema_String.Type;
};

export const GetStepRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
  }),
);

export type GetStepRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
};

export const GetStorageProfileRequest = DeleteStorageProfileRequest;

export type GetStorageProfileRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly storageProfileId: typeof Schema_String.Type;
};

export const GetStorageProfileForQueueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
      storageProfileId: Schema_String.check(schemaPattern_12),
    }),
  );

export type GetStorageProfileForQueueRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly storageProfileId: typeof Schema_String.Type;
};

export const GetTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
    taskId: Schema_String.check(schemaPattern_29),
  }),
);

export type GetTaskRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
};

export const GetVolumeRequest = DeleteVolumeRequest;

export type GetVolumeRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly volumeId: typeof Schema_String.Type;
};

export const GetWorkerRequest = AssumeFleetRoleForWorkerRequest;

export type GetWorkerRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
};

export const ListAvailableMeteredProductsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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

export type ListAvailableMeteredProductsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListFarmMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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

export type ListFarmMembersRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListFarmsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    principalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(47),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type ListFarmsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly principalId?: typeof Schema_String.Type;
};

export const ListFleetMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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

export type ListFleetMembersRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListJobMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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

export type ListJobMembersRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListJobParameterDefinitionsRequest = ListJobMembersRequest;

export type ListJobParameterDefinitionsRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListJobParameterDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobParameterDefinitions: Schema_Array(
        Schema_Json.annotate({ expected: "JSON value" }),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type ListJobParameterDefinitionsResponseContent = {
  readonly jobParameterDefinitions: ReadonlyArray<typeof Schema_Json.Type>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    principalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(47),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type ListJobsRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly principalId?: typeof Schema_String.Type;
};

export const ListLicenseEndpointsRequest = ListAvailableMeteredProductsRequest;

export type ListLicenseEndpointsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListLimitsRequest = ListFarmMembersRequest;

export type ListLimitsRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListMeteredProductsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    licenseEndpointId: Schema_String.check(schemaPattern_16),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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

export type ListMeteredProductsRequest = {
  readonly licenseEndpointId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListMonitorsRequest = ListAvailableMeteredProductsRequest;

export type ListMonitorsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListQueueEnvironmentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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

export type ListQueueEnvironmentsRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListQueueFleetAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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
      queueId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      fleetId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }),
  );

export type ListQueueFleetAssociationsRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly queueId?: typeof Schema_String.Type;
  readonly fleetId?: typeof Schema_String.Type;
};

export const ListQueueLimitAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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
      queueId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      limitId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
    }),
  );

export type ListQueueLimitAssociationsRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly queueId?: typeof Schema_String.Type;
  readonly limitId?: typeof Schema_String.Type;
};

export const ListQueueMembersRequest = ListQueueEnvironmentsRequest;

export type ListQueueMembersRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListSessionActionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
    taskId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_29)),
    ),
  }),
);

export type ListSessionActionsRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly sessionId?: typeof Schema_String.Type;
  readonly taskId?: typeof Schema_String.Type;
};

export const ListSessionsRequest = ListJobMembersRequest;

export type ListSessionsRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListSessionsForWorkerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      fleetId: Schema_String.check(schemaPattern_5),
      workerId: Schema_String.check(schemaPattern_8),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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

export type ListSessionsForWorkerRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListStepConsumersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListStepConsumersRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListStepDependenciesRequest = ListStepConsumersRequest;

export type ListStepDependenciesRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListStepsRequest = ListJobMembersRequest;

export type ListStepsRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListStorageProfilesRequest = ListFarmMembersRequest;

export type ListStorageProfilesRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListStorageProfilesForQueueRequest = ListQueueEnvironmentsRequest;

export type ListStorageProfilesForQueueRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const ListTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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

export type ListTasksRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListVolumesRequest = ListFleetMembersRequest;

export type ListVolumesRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListWorkersRequest = ListFleetMembersRequest;

export type ListWorkersRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const PutMeteredProductRequest = DeleteMeteredProductRequest;

export type PutMeteredProductRequest = {
  readonly licenseEndpointId: typeof Schema_String.Type;
  readonly productId: typeof Schema_String.Type;
};

export const StartSessionsStatisticsAggregationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      aggregationId: Schema_String.check(schemaPattern_27),
    }),
  );

export type StartSessionsStatisticsAggregationResponseContent = {
  readonly aggregationId: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateFarmRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    costScaleFactor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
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

export type UpdateFarmRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly costScaleFactor?: typeof Schema_Number.Type;
};

export const UpdateLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    limitId: Schema_String.check(schemaPattern_17),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    maxCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }),
);

export type UpdateLimitRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly limitId: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly maxCount?: typeof Schema_Number.Type;
};

export const UpdateMonitorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorId: Schema_String.check(schemaPattern_20),
    subdomain: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
  }),
);

export type UpdateMonitorRequest = {
  readonly monitorId: typeof Schema_String.Type;
  readonly subdomain?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
};

export const DeadlinePrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeadlinePrincipalType" }),
);

export type DeadlinePrincipalType = typeof Schema_String.Type;

export const MembershipLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MembershipLevel" }),
);

export type MembershipLevel = typeof Schema_String.Type;

export const ExceptionContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ExceptionContext",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExceptionContext = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ServiceQuotaExceededExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ServiceQuotaExceededExceptionReason",
    }),
  );

export type ServiceQuotaExceededExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const AwsCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessKeyId: Schema_String.annotate({ format: "password" }),
    secretAccessKey: Schema_String.annotate({ format: "password" }),
    sessionToken: Schema_String.annotate({ format: "password" }),
    expiration: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "AwsCredentials", format: "password" }),
);

export type AwsCredentials = {
  readonly accessKeyId: typeof Schema_String.Type;
  readonly secretAccessKey: typeof Schema_String.Type;
  readonly sessionToken: typeof Schema_String.Type;
  readonly expiration: typeof Schema_String.Type;
};

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof Schema_String.Type;

export const BatchGetJobIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
  }).annotate({ identifier: "BatchGetJobIdentifier" }),
);

export type BatchGetJobIdentifier = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
};

export const BatchGetSessionIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    sessionId: Schema_String.check(schemaPattern_25),
  }).annotate({ identifier: "BatchGetSessionIdentifier" }),
);

export type BatchGetSessionIdentifier = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const BatchGetSessionActionIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
      jobId: Schema_String.check(schemaPattern_7),
      sessionActionId: Schema_String.check(schemaPattern_26),
    }).annotate({ identifier: "BatchGetSessionActionIdentifier" }),
);

export type BatchGetSessionActionIdentifier = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly sessionActionId: typeof Schema_String.Type;
};

export const BatchGetStepIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
  }).annotate({ identifier: "BatchGetStepIdentifier" }),
);

export type BatchGetStepIdentifier = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
};

export const BatchGetTaskIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
    taskId: Schema_String.check(schemaPattern_29),
  }).annotate({ identifier: "BatchGetTaskIdentifier" }),
);

export type BatchGetTaskIdentifier = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
};

export const BatchGetWorkerIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    workerId: Schema_String.check(schemaPattern_8),
  }).annotate({ identifier: "BatchGetWorkerIdentifier" }),
);

export type BatchGetWorkerIdentifier = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
};

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = {
  readonly bucketName: typeof Schema_String.Type;
  readonly key: typeof Schema_String.Type;
};

export const JobTemplateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobTemplateType" }),
);

export type JobTemplateType = typeof Schema_String.Type;

export const UsageTrackingResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        queueId: Schema_String.check(schemaPattern_6),
      }).annotate({ title: "queueId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UsageTrackingResource" }),
);

export type UsageTrackingResource = {
  readonly queueId: typeof Schema_String.Type;
};

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const HostConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scriptBody: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(15000),
    ),
    scriptTimeoutSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 300 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(300).annotate({
            expected: "a value greater than or equal to 300",
          }),
          Schema_isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "HostConfiguration" }),
);

export type HostConfiguration = {
  readonly scriptBody: typeof Schema_String.Type;
  readonly scriptTimeoutSeconds?: typeof Schema_Number.Type;
};

export const CreateJobTargetTaskRunStatus: Schema_Codec<CreateJobTargetTaskRunStatus> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CreateJobTargetTaskRunStatus" }),
  );

export type CreateJobTargetTaskRunStatus = typeof Schema_String.Type;

export const DefaultQueueBudgetAction: Schema_Codec<DefaultQueueBudgetAction> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DefaultQueueBudgetAction" }),
  );

export type DefaultQueueBudgetAction = typeof Schema_String.Type;

export const JobAttachmentSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3BucketName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    rootPrefix: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_31,
    ),
  }).annotate({ identifier: "JobAttachmentSettings" }),
);

export type JobAttachmentSettings = {
  readonly s3BucketName: typeof Schema_String.Type;
  readonly rootPrefix: typeof Schema_String.Type;
};

export const EnvironmentTemplateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnvironmentTemplateType" }),
);

export type EnvironmentTemplateType = typeof Schema_String.Type;

export const StorageProfileOperatingSystemFamily =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "StorageProfileOperatingSystemFamily",
    }),
  );

export type StorageProfileOperatingSystemFamily = typeof Schema_String.Type;

export const BudgetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BudgetStatus" }),
);

export type BudgetStatus = typeof Schema_String.Type;

export const ConsumedUsages = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    approximateDollarUsage: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ConsumedUsages" }),
);

export type ConsumedUsages = {
  readonly approximateDollarUsage: typeof Schema_Number.Type;
};

export const FleetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FleetStatus" }),
);

export type FleetStatus = typeof Schema_String.Type;

export const AutoScalingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoScalingStatus" }),
);

export type AutoScalingStatus = typeof Schema_String.Type;

export const JobLifecycleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobLifecycleStatus" }),
);

export type JobLifecycleStatus = typeof Schema_String.Type;

export const TaskRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaskRunStatus" }),
);

export type TaskRunStatus = typeof Schema_String.Type;

export const JobTargetTaskRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobTargetTaskRunStatus" }),
);

export type JobTargetTaskRunStatus = typeof Schema_String.Type;

export const TaskRunStatusCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TaskRunStatusCounts",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TaskRunStatusCounts = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const LicenseEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LicenseEndpointStatus" }),
);

export type LicenseEndpointStatus = typeof Schema_String.Type;

export const SettingsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(8192),
    ),
  ).check(
    Schema_isMaxProperties(64).annotate({
      expected: "a value with at most 64 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_33,
      ),
    ).annotate({
      identifier: "SettingsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SettingsMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const QueueStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueueStatus" }),
);

export type QueueStatus = typeof Schema_String.Type;

export const QueueBlockedReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueueBlockedReason" }),
);

export type QueueBlockedReason = typeof Schema_String.Type;

export const QueueFleetAssociationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "QueueFleetAssociationStatus" }),
);

export type QueueFleetAssociationStatus = typeof Schema_String.Type;

export const QueueLimitAssociationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "QueueLimitAssociationStatus" }),
);

export type QueueLimitAssociationStatus = typeof Schema_String.Type;

export const SessionLifecycleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionLifecycleStatus" }),
);

export type SessionLifecycleStatus = typeof Schema_String.Type;

export const SessionLifecycleTargetStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SessionLifecycleTargetStatus" }),
);

export type SessionLifecycleTargetStatus = typeof Schema_String.Type;

export const SessionActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionActionStatus" }),
);

export type SessionActionStatus = typeof Schema_String.Type;

export const TaskRunManifestPropertiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputManifestPath: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      outputManifestHash: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "TaskRunManifestPropertiesResponse" }),
  );

export type TaskRunManifestPropertiesResponse = {
  readonly outputManifestPath?: typeof Schema_String.Type;
  readonly outputManifestHash?: typeof Schema_String.Type;
};

export const AcquiredLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    limitId: Schema_String.check(schemaPattern_17),
    count: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  }).annotate({ identifier: "AcquiredLimit" }),
);

export type AcquiredLimit = {
  readonly limitId: typeof Schema_String.Type;
  readonly count: typeof Schema_Number.Type;
};

export const SessionsStatisticsAggregationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "SessionsStatisticsAggregationStatus",
    }),
  );

export type SessionsStatisticsAggregationStatus = typeof Schema_String.Type;

export const StepLifecycleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StepLifecycleStatus" }),
);

export type StepLifecycleStatus = typeof Schema_String.Type;

export const StepTargetTaskRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StepTargetTaskRunStatus" }),
);

export type StepTargetTaskRunStatus = typeof Schema_String.Type;

export const DependencyCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dependenciesResolved: Schema_Number.check(Schema_isFinite()),
    dependenciesUnresolved: Schema_Number.check(Schema_isFinite()),
    consumersResolved: Schema_Number.check(Schema_isFinite()),
    consumersUnresolved: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "DependencyCounts" }),
);

export type DependencyCounts = {
  readonly dependenciesResolved: typeof Schema_Number.Type;
  readonly dependenciesUnresolved: typeof Schema_Number.Type;
  readonly consumersResolved: typeof Schema_Number.Type;
  readonly consumersUnresolved: typeof Schema_Number.Type;
};

export const TaskTargetRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaskTargetRunStatus" }),
);

export type TaskTargetRunStatus = typeof Schema_String.Type;

export const VolumeState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VolumeState" }),
);

export type VolumeState = typeof Schema_String.Type;

export const EbsVolumeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EbsVolumeType" }),
);

export type EbsVolumeType = typeof Schema_String.Type;

export const WorkerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkerStatus" }),
);

export type WorkerStatus = typeof Schema_String.Type;

export const MeteredProductSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    productId: Schema_String.check(schemaPattern_23),
    family: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    vendor: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    port: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1024).annotate({
        expected: "a value greater than or equal to 1024",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  }).annotate({ identifier: "MeteredProductSummary" }),
);

export type MeteredProductSummary = {
  readonly productId: typeof Schema_String.Type;
  readonly family: typeof Schema_String.Type;
  readonly vendor: typeof Schema_String.Type;
  readonly port: typeof Schema_Number.Type;
};

export const FarmSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FarmSummary" }),
);

export type FarmSummary = {
  readonly farmId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const LimitSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    limitId: Schema_String.check(schemaPattern_17),
    currentCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    amountRequirementName: Schema_String.check(Schema_isMaxCodePoints(1024)),
    maxCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  }).annotate({ identifier: "LimitSummary" }),
);

export type LimitSummary = {
  readonly farmId: typeof Schema_String.Type;
  readonly limitId: typeof Schema_String.Type;
  readonly currentCount: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly amountRequirementName: typeof Schema_String.Type;
  readonly maxCount: typeof Schema_Number.Type;
};

export const MembershipResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MembershipResourceType" }),
);

export type MembershipResourceType = typeof Schema_String.Type;

export const MonitorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorId: Schema_String.check(schemaPattern_20),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    subdomain: Schema_String.check(schemaPattern_19),
    url: Schema_String,
    roleArn: Schema_String.check(schemaPattern_11),
    identityCenterInstanceArn: Schema_String.check(schemaPattern_18),
    identityCenterRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25),
          schemaPattern_4,
        ),
      ),
    ),
    identityCenterApplicationArn: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MonitorSummary" }),
);

export type MonitorSummary = {
  readonly monitorId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly subdomain: typeof Schema_String.Type;
  readonly url: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly identityCenterInstanceArn: typeof Schema_String.Type;
  readonly identityCenterRegion?: typeof Schema_String.Type;
  readonly identityCenterApplicationArn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const QueueEnvironmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queueEnvironmentId: Schema_String.check(schemaPattern_22),
    name: Schema_String,
    priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  }).annotate({ identifier: "QueueEnvironmentSummary" }),
);

export type QueueEnvironmentSummary = {
  readonly queueEnvironmentId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
};

export const SessionsStatisticsResources = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          queueIds: Schema_Array(Schema_String.check(schemaPattern_6)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        }).annotate({ title: "queueIds" }),
        Schema_Struct({
          fleetIds: Schema_Array(Schema_String.check(schemaPattern_5)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        }).annotate({ title: "fleetIds" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "SessionsStatisticsResources" }),
);

export type SessionsStatisticsResources =
  | {
      readonly queueIds: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly fleetIds: ReadonlyArray<typeof Schema_String.Type>;
    };

export const Period = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Period" }),
);

export type Period = typeof Schema_String.Type;

export const UsageGroupByField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UsageGroupByField" }),
);

export type UsageGroupByField = typeof Schema_String.Type;

export const UsageStatistic = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UsageStatistic" }),
);

export type UsageStatistic = typeof Schema_String.Type;

export const UpdateJobLifecycleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateJobLifecycleStatus" }),
);

export type UpdateJobLifecycleStatus = typeof Schema_String.Type;

export const UpdateQueueFleetAssociationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "UpdateQueueFleetAssociationStatus" }),
  );

export type UpdateQueueFleetAssociationStatus = typeof Schema_String.Type;

export const UpdateQueueLimitAssociationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "UpdateQueueLimitAssociationStatus" }),
  );

export type UpdateQueueLimitAssociationStatus = typeof Schema_String.Type;

export const UpdatedWorkerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdatedWorkerStatus" }),
);

export type UpdatedWorkerStatus = typeof Schema_String.Type;

export const CancelSessionActions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(Schema_String.check(schemaPattern_26)).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
  ).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern_25)).annotate({
      identifier: "CancelSessionActions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CancelSessionActions = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const DesiredWorkerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DesiredWorkerStatus" }),
);

export type DesiredWorkerStatus = typeof Schema_String.Type;

export const BatchGetJobErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchGetJobErrorCode" }),
);

export type BatchGetJobErrorCode = typeof Schema_String.Type;

export const JobDetailsIdentifiers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(schemaPattern_7),
  }).annotate({ identifier: "JobDetailsIdentifiers" }),
);

export type JobDetailsIdentifiers = {
  readonly jobId: typeof Schema_String.Type;
};

export const JobAttachmentDetailsIdentifiers = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_String.check(schemaPattern_7),
    }).annotate({ identifier: "JobAttachmentDetailsIdentifiers" }),
);

export type JobAttachmentDetailsIdentifiers = {
  readonly jobId: typeof Schema_String.Type;
};

export const StepDetailsIdentifiers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
  }).annotate({ identifier: "StepDetailsIdentifiers" }),
);

export type StepDetailsIdentifiers = {
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
};

export const EnvironmentDetailsIdentifiers = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_String.check(schemaPattern_7),
      environmentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_34,
      ),
    }).annotate({ identifier: "EnvironmentDetailsIdentifiers" }),
);

export type EnvironmentDetailsIdentifiers = {
  readonly jobId: typeof Schema_String.Type;
  readonly environmentId: typeof Schema_String.Type;
};

export const StepDetailsEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
    schemaVersion: Schema_String,
    template: Schema_Json.annotate({
      expected: "JSON value",
      format: "password",
    }),
    dependencies: Schema_Array(Schema_String.check(schemaPattern_28)),
    extensions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_35,
          ),
        ).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(32),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    resolvedSymbolTable: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000000),
        ),
      ),
    ),
  }).annotate({ identifier: "StepDetailsEntity" }),
);

export type StepDetailsEntity = {
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly schemaVersion: typeof Schema_String.Type;
  readonly template: typeof Schema_Json.Type;
  readonly dependencies: ReadonlyArray<typeof Schema_String.Type>;
  readonly extensions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly resolvedSymbolTable?: typeof Schema_String.Type;
};

export const EnvironmentDetailsEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(schemaPattern_7),
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_34,
    ),
    schemaVersion: Schema_String,
    template: Schema_Json.annotate({
      expected: "JSON value",
      format: "password",
    }),
    extensions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_35,
          ),
        ).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(32),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    resolvedSymbolTable: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000000),
        ),
      ),
    ),
  }).annotate({ identifier: "EnvironmentDetailsEntity" }),
);

export type EnvironmentDetailsEntity = {
  readonly jobId: typeof Schema_String.Type;
  readonly environmentId: typeof Schema_String.Type;
  readonly schemaVersion: typeof Schema_String.Type;
  readonly template: typeof Schema_Json.Type;
  readonly extensions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly resolvedSymbolTable?: typeof Schema_String.Type;
};

export const BatchGetSessionErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchGetSessionErrorCode" }),
);

export type BatchGetSessionErrorCode = typeof Schema_String.Type;

export const BatchGetSessionActionErrorCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "BatchGetSessionActionErrorCode" }),
);

export type BatchGetSessionActionErrorCode = typeof Schema_String.Type;

export const BatchGetStepErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchGetStepErrorCode" }),
);

export type BatchGetStepErrorCode = typeof Schema_String.Type;

export const BatchGetTaskErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchGetTaskErrorCode" }),
);

export type BatchGetTaskErrorCode = typeof Schema_String.Type;

export const BatchGetWorkerErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchGetWorkerErrorCode" }),
);

export type BatchGetWorkerErrorCode = typeof Schema_String.Type;

export const BatchUpdateJobErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchUpdateJobErrorCode" }),
);

export type BatchUpdateJobErrorCode = typeof Schema_String.Type;

export const BatchUpdateTaskErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchUpdateTaskErrorCode" }),
);

export type BatchUpdateTaskErrorCode = typeof Schema_String.Type;

export const BudgetActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BudgetActionType" }),
);

export type BudgetActionType = typeof Schema_String.Type;

export const FixedBudgetSchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "FixedBudgetSchedule" }),
);

export type FixedBudgetSchedule = {
  readonly startTime: typeof Schema_String.Type;
  readonly endTime: typeof Schema_String.Type;
};

export const JobParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        int: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_36,
        ),
      }).annotate({ title: "int" }),
      Schema_Struct({
        float: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(26),
          schemaPattern_37,
        ),
      }).annotate({ title: "float" }),
      Schema_Struct({
        string: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      }).annotate({ title: "string" }),
      Schema_Struct({
        path: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      }).annotate({ title: "path" }),
      Schema_Struct({
        bool: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_38,
        ),
      }).annotate({ title: "bool" }),
      Schema_Struct({
        rangeExpr: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      }).annotate({ title: "rangeExpr" }),
      Schema_Struct({
        stringList: Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(64)),
      }).annotate({ title: "stringList" }),
      Schema_Struct({
        pathList: Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(64)),
      }).annotate({ title: "pathList" }),
      Schema_Struct({
        intList: Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(20),
            schemaPattern_36,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(512)),
      }).annotate({ title: "intList" }),
      Schema_Struct({
        floatList: Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(26),
            schemaPattern_37,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(512)),
      }).annotate({ title: "floatList" }),
      Schema_Struct({
        boolList: Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_38,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(512)),
      }).annotate({ title: "boolList" }),
      Schema_Struct({
        intListList: Schema_Array(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(20),
              schemaPattern_36,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(64)),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(512)),
      }).annotate({ title: "intListList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "JobParameter" }),
);

export type JobParameter =
  | {
      readonly int: typeof Schema_String.Type;
    }
  | {
      readonly float: typeof Schema_String.Type;
    }
  | {
      readonly string: typeof Schema_String.Type;
    }
  | {
      readonly path: typeof Schema_String.Type;
    }
  | {
      readonly bool: typeof Schema_String.Type;
    }
  | {
      readonly rangeExpr: typeof Schema_String.Type;
    }
  | {
      readonly stringList: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly pathList: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly intList: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly floatList: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly boolList: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly intListList: ReadonlyArray<
        ReadonlyArray<typeof Schema_String.Type>
      >;
    };

export const JobAttachmentsFileSystem: Schema_Codec<JobAttachmentsFileSystem> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "JobAttachmentsFileSystem" }),
  );

export type JobAttachmentsFileSystem = typeof Schema_String.Type;

export const PosixUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    user: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(31),
      schemaPattern_39,
    ),
    group: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(31),
      schemaPattern_39,
    ),
  }).annotate({ identifier: "PosixUser" }),
);

export type PosixUser = {
  readonly user: typeof Schema_String.Type;
  readonly group: typeof Schema_String.Type;
};

export const WindowsUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    user: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(111),
      schemaPattern_40,
    ),
    passwordArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_41,
    ),
  }).annotate({ identifier: "WindowsUser" }),
);

export type WindowsUser = {
  readonly user: typeof Schema_String.Type;
  readonly passwordArn: typeof Schema_String.Type;
};

export const RunAs = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RunAs" }),
);

export type RunAs = typeof Schema_String.Type;

export const PriorityFifoSchedulingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "PriorityFifoSchedulingConfiguration" }),
  );

export type PriorityFifoSchedulingConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const PriorityBalancedSchedulingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      renderingTaskBuffer: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 1 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "PriorityBalancedSchedulingConfiguration" }),
  );

export type PriorityBalancedSchedulingConfiguration = {
  readonly renderingTaskBuffer?: typeof Schema_Number.Type;
};

export const FileSystemLocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FileSystemLocationType" }),
);

export type FileSystemLocationType = typeof Schema_String.Type;

export const IpAddresses = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipV4Addresses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_42)),
      ),
    ),
    ipV6Addresses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_43)),
      ),
    ),
  }).annotate({ identifier: "IpAddresses" }),
);

export type IpAddresses = {
  readonly ipV4Addresses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipV6Addresses?: ReadonlyArray<typeof Schema_String.Type>;
};

export const FleetAmountCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_44,
    ),
    min: Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    max: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "FleetAmountCapability" }),
);

export type FleetAmountCapability = {
  readonly name: typeof Schema_String.Type;
  readonly min: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
};

export const FleetAttributeCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_45,
    ),
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_46,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
  }).annotate({ identifier: "FleetAttributeCapability" }),
);

export type FleetAttributeCapability = {
  readonly name: typeof Schema_String.Type;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const LogOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "LogOptions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogOptions = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const LogParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "LogParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogParameters = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const EnvironmentEnterSessionActionDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_34,
      ),
    }).annotate({ identifier: "EnvironmentEnterSessionActionDefinition" }),
  );

export type EnvironmentEnterSessionActionDefinition = {
  readonly environmentId: typeof Schema_String.Type;
};

export const EnvironmentExitSessionActionDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_34,
      ),
    }).annotate({ identifier: "EnvironmentExitSessionActionDefinition" }),
  );

export type EnvironmentExitSessionActionDefinition = {
  readonly environmentId: typeof Schema_String.Type;
};

export const SyncInputJobAttachmentsSessionActionDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      stepId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
      ),
    }).annotate({
      identifier: "SyncInputJobAttachmentsSessionActionDefinition",
    }),
  );

export type SyncInputJobAttachmentsSessionActionDefinition = {
  readonly stepId?: typeof Schema_String.Type;
};

export const UsageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UsageType" }),
);

export type UsageType = typeof Schema_String.Type;

export const Stats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    min: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    max: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    avg: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    sum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Stats" }),
);

export type Stats = {
  readonly min?: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
  readonly avg?: typeof Schema_Number.Type;
  readonly sum?: typeof Schema_Number.Type;
};

export const StepAttributeCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_45,
    ),
    anyOf: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_46,
          ),
        ),
      ),
    ),
    allOf: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_46,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "StepAttributeCapability" }),
);

export type StepAttributeCapability = {
  readonly name: typeof Schema_String.Type;
  readonly anyOf?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allOf?: ReadonlyArray<typeof Schema_String.Type>;
};

export const StepAmountCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_44,
    ),
    min: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    max: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "StepAmountCapability" }),
);

export type StepAmountCapability = {
  readonly name: typeof Schema_String.Type;
  readonly min?: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
  readonly value?: typeof Schema_Number.Type;
};

export const TaskParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        int: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_36,
        ),
      }).annotate({ title: "int" }),
      Schema_Struct({
        float: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(26),
          schemaPattern_37,
        ),
      }).annotate({ title: "float" }),
      Schema_Struct({
        string: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      }).annotate({ title: "string" }),
      Schema_Struct({
        path: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      }).annotate({ title: "path" }),
      Schema_Struct({
        chunkInt: Schema_String,
      }).annotate({ title: "chunkInt" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TaskParameterValue", format: "password" }),
);

export type TaskParameterValue =
  | {
      readonly int: typeof Schema_String.Type;
    }
  | {
      readonly float: typeof Schema_String.Type;
    }
  | {
      readonly string: typeof Schema_String.Type;
    }
  | {
      readonly path: typeof Schema_String.Type;
    }
  | {
      readonly chunkInt: typeof Schema_String.Type;
    };

export const DependencyConsumerResolutionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DependencyConsumerResolutionStatus",
    }),
  );

export type DependencyConsumerResolutionStatus = typeof Schema_String.Type;

export const LogicalOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogicalOperator" }),
);

export type LogicalOperator = typeof Schema_String.Type;

export const UserJobsFirst = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userIdentityId: Schema_String,
  }).annotate({ identifier: "UserJobsFirst" }),
);

export type UserJobsFirst = {
  readonly userIdentityId: typeof Schema_String.Type;
};

export const WorkerAmountCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_44,
    ),
    value: Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
  }).annotate({ identifier: "WorkerAmountCapability" }),
);

export type WorkerAmountCapability = {
  readonly name: typeof Schema_String.Type;
  readonly value: typeof Schema_Number.Type;
};

export const WorkerAttributeCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_45,
    ),
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_46,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
  }).annotate({ identifier: "WorkerAttributeCapability" }),
);

export type WorkerAttributeCapability = {
  readonly name: typeof Schema_String.Type;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const JobDetailsJobAttachmentSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      s3BucketName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      rootPrefix: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_31,
      ),
    }).annotate({ identifier: "JobDetailsJobAttachmentSettings" }),
);

export type JobDetailsJobAttachmentSettings = {
  readonly s3BucketName: typeof Schema_String.Type;
  readonly rootPrefix: typeof Schema_String.Type;
};

export const JobEntityErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobEntityErrorCode" }),
);

export type JobEntityErrorCode = typeof Schema_String.Type;

export const AutoScalingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoScalingMode" }),
);

export type AutoScalingMode = typeof Schema_String.Type;

export const CustomerManagedAutoScalingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      standbyWorkerCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      workerIdleDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 300 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      scaleOutWorkersPerMinute: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "CustomerManagedAutoScalingConfiguration" }),
  );

export type CustomerManagedAutoScalingConfiguration = {
  readonly standbyWorkerCount?: typeof Schema_Number.Type;
  readonly workerIdleDurationSeconds?: typeof Schema_Number.Type;
  readonly scaleOutWorkersPerMinute?: typeof Schema_Number.Type;
};

export const TagPropagationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TagPropagationMode" }),
);

export type TagPropagationMode = typeof Schema_String.Type;

export const VpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceConfigurationArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ).check(Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "VpcConfiguration" }),
);

export type VpcConfiguration = {
  readonly resourceConfigurationArns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const PersistentVolumeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sizeGiB: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 250 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(65536).annotate({
              expected: "a value less than or equal to 65536",
            }),
          ),
        ),
      ),
      iops: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 3000 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(100).annotate({
              expected: "a value greater than or equal to 100",
            }),
            Schema_isLessThanOrEqualTo(80000).annotate({
              expected: "a value less than or equal to 80000",
            }),
          ),
        ),
      ),
      throughputMiB: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 125 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(125).annotate({
              expected: "a value greater than or equal to 125",
            }),
            Schema_isLessThanOrEqualTo(2000).annotate({
              expected: "a value less than or equal to 2000",
            }),
          ),
        ),
      ),
      mountPath: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      lastUsedTtlHours: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 12 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(8760).annotate({
              expected: "a value less than or equal to 8760",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "PersistentVolumeConfiguration" }),
);

export type PersistentVolumeConfiguration = {
  readonly sizeGiB?: typeof Schema_Number.Type;
  readonly iops?: typeof Schema_Number.Type;
  readonly throughputMiB?: typeof Schema_Number.Type;
  readonly mountPath: typeof Schema_String.Type;
  readonly lastUsedTtlHours?: typeof Schema_Number.Type;
};

export const ServiceManagedEc2AutoScalingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      standbyWorkerCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      workerIdleDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 300 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(86400).annotate({
              expected: "a value less than or equal to 86400",
            }),
          ),
        ),
      ),
      scaleOutWorkersPerMinute: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ServiceManagedEc2AutoScalingConfiguration" }),
  );

export type ServiceManagedEc2AutoScalingConfiguration = {
  readonly standbyWorkerCount?: typeof Schema_Number.Type;
  readonly workerIdleDurationSeconds?: typeof Schema_Number.Type;
  readonly scaleOutWorkersPerMinute?: typeof Schema_Number.Type;
};

export const PathFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PathFormat" }),
);

export type PathFormat = typeof Schema_String.Type;

export const StepParameterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StepParameterType" }),
);

export type StepParameterType = typeof Schema_String.Type;

export const EnvironmentEnterSessionActionDefinitionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_34,
      ),
    }).annotate({
      identifier: "EnvironmentEnterSessionActionDefinitionSummary",
    }),
  );

export type EnvironmentEnterSessionActionDefinitionSummary = {
  readonly environmentId: typeof Schema_String.Type;
};

export const EnvironmentExitSessionActionDefinitionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_34,
      ),
    }).annotate({
      identifier: "EnvironmentExitSessionActionDefinitionSummary",
    }),
  );

export type EnvironmentExitSessionActionDefinitionSummary = {
  readonly environmentId: typeof Schema_String.Type;
};

export const SyncInputJobAttachmentsSessionActionDefinitionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      stepId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
      ),
    }).annotate({
      identifier: "SyncInputJobAttachmentsSessionActionDefinitionSummary",
    }),
  );

export type SyncInputJobAttachmentsSessionActionDefinitionSummary = {
  readonly stepId?: typeof Schema_String.Type;
};

export const SearchTermFilterExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    searchTerm: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    matchType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<SearchTermMatchingType> => SearchTermMatchingType,
        ).annotate({ default: "FUZZY_MATCH" }),
      ),
    ),
  }).annotate({ identifier: "SearchTermFilterExpression" }),
);

export type SearchTermFilterExpression = {
  readonly searchTerm: typeof Schema_String.Type;
  readonly matchType?: SearchTermMatchingType;
};

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof Schema_String.Type;

export const CompletedStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CompletedStatus" }),
);

export type CompletedStatus = typeof Schema_String.Type;

export const TaskRunManifestPropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputManifestPath: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      outputManifestHash: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "TaskRunManifestPropertiesRequest" }),
  );

export type TaskRunManifestPropertiesRequest = {
  readonly outputManifestPath?: typeof Schema_String.Type;
  readonly outputManifestHash?: typeof Schema_String.Type;
};

export const SessionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(128)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "SessionMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SessionMetadata = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const VCpuCountRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    min: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    max: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "VCpuCountRange" }),
);

export type VCpuCountRange = {
  readonly min: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
};

export const MemoryMiBRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    min: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(512).annotate({
        expected: "a value greater than or equal to 512",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    max: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(512).annotate({
            expected: "a value greater than or equal to 512",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MemoryMiBRange" }),
);

export type MemoryMiBRange = {
  readonly min: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
};

export const AcceleratorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AcceleratorType" }),
);

export type AcceleratorType = typeof Schema_String.Type;

export const AcceleratorCountRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    min: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    max: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AcceleratorCountRange" }),
);

export type AcceleratorCountRange = {
  readonly min: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
};

export const AcceleratorTotalMemoryMiBRange = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      min: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
      max: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "AcceleratorTotalMemoryMiBRange" }),
);

export type AcceleratorTotalMemoryMiBRange = {
  readonly min: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
};

export const CustomerManagedFleetOperatingSystemFamily =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CustomerManagedFleetOperatingSystemFamily",
    }),
  );

export type CustomerManagedFleetOperatingSystemFamily =
  typeof Schema_String.Type;

export const CpuArchitectureType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CpuArchitectureType" }),
);

export type CpuArchitectureType = typeof Schema_String.Type;

export const ServiceManagedFleetOperatingSystemFamily =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ServiceManagedFleetOperatingSystemFamily",
    }),
  );

export type ServiceManagedFleetOperatingSystemFamily =
  typeof Schema_String.Type;

export const Ec2EbsVolume = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sizeGiB: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 250 }).check(Schema_isFinite()),
      ),
    ),
    iops: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 3000 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3000).annotate({
            expected: "a value greater than or equal to 3000",
          }),
          Schema_isLessThanOrEqualTo(16000).annotate({
            expected: "a value less than or equal to 16000",
          }),
        ),
      ),
    ),
    throughputMiB: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 125 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(125).annotate({
            expected: "a value greater than or equal to 125",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Ec2EbsVolume" }),
);

export type Ec2EbsVolume = {
  readonly sizeGiB?: typeof Schema_Number.Type;
  readonly iops?: typeof Schema_Number.Type;
  readonly throughputMiB?: typeof Schema_Number.Type;
};

export const Ec2MarketType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ec2MarketType" }),
);

export type Ec2MarketType = typeof Schema_String.Type;

export const SchedulingMaxPriorityOverrideAlwaysScheduleFirst =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "SchedulingMaxPriorityOverrideAlwaysScheduleFirst",
    }),
  );

export type SchedulingMaxPriorityOverrideAlwaysScheduleFirst = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const SchedulingMinPriorityOverrideAlwaysScheduleLast =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "SchedulingMinPriorityOverrideAlwaysScheduleLast",
    }),
  );

export type SchedulingMinPriorityOverrideAlwaysScheduleLast = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const RangeConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RangeConstraint" }),
);

export type RangeConstraint = typeof Schema_String.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof Schema_String.Type;

export const SearchTermMatchingType: Schema_Codec<SearchTermMatchingType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SearchTermMatchingType" }),
  );

export type SearchTermMatchingType = typeof Schema_String.Type;

export const FleetSoftwareAddOnName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FleetSoftwareAddOnName" }),
);

export type FleetSoftwareAddOnName = typeof Schema_String.Type;

export const AssignedEnvironmentEnterSessionActionDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_34,
      ),
    }).annotate({
      identifier: "AssignedEnvironmentEnterSessionActionDefinition",
    }),
  );

export type AssignedEnvironmentEnterSessionActionDefinition = {
  readonly environmentId: typeof Schema_String.Type;
};

export const AssignedEnvironmentExitSessionActionDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_34,
      ),
    }).annotate({
      identifier: "AssignedEnvironmentExitSessionActionDefinition",
    }),
  );

export type AssignedEnvironmentExitSessionActionDefinition = {
  readonly environmentId: typeof Schema_String.Type;
};

export const AssignedSyncInputJobAttachmentsSessionActionDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      stepId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
      ),
    }).annotate({
      identifier: "AssignedSyncInputJobAttachmentsSessionActionDefinition",
    }),
  );

export type AssignedSyncInputJobAttachmentsSessionActionDefinition = {
  readonly stepId?: typeof Schema_String.Type;
};

export const AcceleratorName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AcceleratorName" }),
);

export type AcceleratorName = typeof Schema_String.Type;

export const AssociateMemberToFarmRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      principalType: DeadlinePrincipalType,
      identityStoreId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
        schemaPattern_2,
      ),
      membershipLevel: MembershipLevel,
      principalId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(47),
        schemaPattern_3,
      ),
      identityCenterRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(25),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type AssociateMemberToFarmRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly principalType: DeadlinePrincipalType;
  readonly identityStoreId: typeof Schema_String.Type;
  readonly membershipLevel: MembershipLevel;
  readonly principalId: typeof Schema_String.Type;
  readonly identityCenterRegion?: typeof Schema_String.Type;
};

export const AssociateMemberToFleetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      fleetId: Schema_String.check(schemaPattern_5),
      principalType: DeadlinePrincipalType,
      identityStoreId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
        schemaPattern_2,
      ),
      membershipLevel: MembershipLevel,
      principalId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(47),
        schemaPattern_3,
      ),
      identityCenterRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(25),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type AssociateMemberToFleetRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly principalType: DeadlinePrincipalType;
  readonly identityStoreId: typeof Schema_String.Type;
  readonly membershipLevel: MembershipLevel;
  readonly principalId: typeof Schema_String.Type;
  readonly identityCenterRegion?: typeof Schema_String.Type;
};

export const AssociateMemberToJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
      jobId: Schema_String.check(schemaPattern_7),
      principalType: DeadlinePrincipalType,
      identityStoreId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
        schemaPattern_2,
      ),
      membershipLevel: MembershipLevel,
      principalId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(47),
        schemaPattern_3,
      ),
      identityCenterRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(25),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type AssociateMemberToJobRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly principalType: DeadlinePrincipalType;
  readonly identityStoreId: typeof Schema_String.Type;
  readonly membershipLevel: MembershipLevel;
  readonly principalId: typeof Schema_String.Type;
  readonly identityCenterRegion?: typeof Schema_String.Type;
};

export const AssociateMemberToQueueRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
      principalType: DeadlinePrincipalType,
      identityStoreId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
        schemaPattern_2,
      ),
      membershipLevel: MembershipLevel,
      principalId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(47),
        schemaPattern_3,
      ),
      identityCenterRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(25),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type AssociateMemberToQueueRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly principalType: DeadlinePrincipalType;
  readonly identityStoreId: typeof Schema_String.Type;
  readonly membershipLevel: MembershipLevel;
  readonly principalId: typeof Schema_String.Type;
  readonly identityCenterRegion?: typeof Schema_String.Type;
};

export const FarmMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    principalId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(47),
      schemaPattern_3,
    ),
    principalType: DeadlinePrincipalType,
    identityStoreId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(36),
      schemaPattern_2,
    ),
    membershipLevel: MembershipLevel,
  }).annotate({ identifier: "FarmMember" }),
);

export type FarmMember = {
  readonly farmId: typeof Schema_String.Type;
  readonly principalId: typeof Schema_String.Type;
  readonly principalType: DeadlinePrincipalType;
  readonly identityStoreId: typeof Schema_String.Type;
  readonly membershipLevel: MembershipLevel;
};

export const FleetMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    principalId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(47),
      schemaPattern_3,
    ),
    principalType: DeadlinePrincipalType,
    identityStoreId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(36),
      schemaPattern_2,
    ),
    membershipLevel: MembershipLevel,
  }).annotate({ identifier: "FleetMember" }),
);

export type FleetMember = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly principalId: typeof Schema_String.Type;
  readonly principalType: DeadlinePrincipalType;
  readonly identityStoreId: typeof Schema_String.Type;
  readonly membershipLevel: MembershipLevel;
};

export const JobMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    principalId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(47),
      schemaPattern_3,
    ),
    principalType: DeadlinePrincipalType,
    identityStoreId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(36),
      schemaPattern_2,
    ),
    membershipLevel: MembershipLevel,
  }).annotate({ identifier: "JobMember" }),
);

export type JobMember = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly principalId: typeof Schema_String.Type;
  readonly principalType: DeadlinePrincipalType;
  readonly identityStoreId: typeof Schema_String.Type;
  readonly membershipLevel: MembershipLevel;
};

export const QueueMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    principalId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(47),
      schemaPattern_3,
    ),
    principalType: DeadlinePrincipalType,
    identityStoreId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(36),
      schemaPattern_2,
    ),
    membershipLevel: MembershipLevel,
  }).annotate({ identifier: "QueueMember" }),
);

export type QueueMember = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly principalId: typeof Schema_String.Type;
  readonly principalType: DeadlinePrincipalType;
  readonly identityStoreId: typeof Schema_String.Type;
  readonly membershipLevel: MembershipLevel;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    context: Schema_optionalKey(optionalRestJsonMember(ExceptionContext)),
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
  readonly context?: ExceptionContext;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
    context: Schema_optionalKey(optionalRestJsonMember(ExceptionContext)),
  }),
);

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
  readonly context?: ExceptionContext;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    context: Schema_optionalKey(optionalRestJsonMember(ExceptionContext)),
  }),
);

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
  readonly context?: ExceptionContext;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      reason: ServiceQuotaExceededExceptionReason,
      resourceType: Schema_String,
      serviceCode: Schema_String,
      quotaCode: Schema_String,
      resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      context: Schema_optionalKey(optionalRestJsonMember(ExceptionContext)),
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ServiceQuotaExceededExceptionReason;
  readonly resourceType: typeof Schema_String.Type;
  readonly serviceCode: typeof Schema_String.Type;
  readonly quotaCode: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly context?: ExceptionContext;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
    context: Schema_optionalKey(optionalRestJsonMember(ExceptionContext)),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
  readonly context?: ExceptionContext;
};

export const AssumeFleetRoleForReadResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      credentials: AwsCredentials,
    }).annotate({ format: "password" }),
  );

export type AssumeFleetRoleForReadResponseContent = {
  readonly credentials: AwsCredentials;
};

export const AssumeFleetRoleForWorkerResponseContent =
  AssumeFleetRoleForReadResponseContent;

export type AssumeFleetRoleForWorkerResponseContent = {
  readonly credentials: AwsCredentials;
};

export const AssumeQueueRoleForReadResponseContent =
  AssumeFleetRoleForReadResponseContent;

export type AssumeQueueRoleForReadResponseContent = {
  readonly credentials: AwsCredentials;
};

export const AssumeQueueRoleForUserResponseContent =
  AssumeFleetRoleForReadResponseContent;

export type AssumeQueueRoleForUserResponseContent = {
  readonly credentials: AwsCredentials;
};

export const AssumeQueueRoleForWorkerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      credentials: Schema_optionalKey(optionalRestJsonMember(AwsCredentials)),
    }).annotate({ format: "password" }),
  );

export type AssumeQueueRoleForWorkerResponseContent = {
  readonly credentials?: AwsCredentials;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ConflictExceptionReason,
    resourceId: Schema_String,
    resourceType: Schema_String,
    context: Schema_optionalKey(optionalRestJsonMember(ExceptionContext)),
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ConflictExceptionReason;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
  readonly context?: ExceptionContext;
};

export const BatchGetJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifiers: Schema_Array(BatchGetJobIdentifier).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchGetJobRequest = {
  readonly identifiers: ReadonlyArray<BatchGetJobIdentifier>;
};

export const BatchGetSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifiers: Schema_Array(BatchGetSessionIdentifier).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchGetSessionRequest = {
  readonly identifiers: ReadonlyArray<BatchGetSessionIdentifier>;
};

export const BatchGetSessionActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identifiers: Schema_Array(BatchGetSessionActionIdentifier).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    }),
);

export type BatchGetSessionActionRequest = {
  readonly identifiers: ReadonlyArray<BatchGetSessionActionIdentifier>;
};

export const BatchGetStepRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifiers: Schema_Array(BatchGetStepIdentifier).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchGetStepRequest = {
  readonly identifiers: ReadonlyArray<BatchGetStepIdentifier>;
};

export const BatchGetTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifiers: Schema_Array(BatchGetTaskIdentifier).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchGetTaskRequest = {
  readonly identifiers: ReadonlyArray<BatchGetTaskIdentifier>;
};

export const BatchGetWorkerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifiers: Schema_Array(BatchGetWorkerIdentifier).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchGetWorkerRequest = {
  readonly identifiers: ReadonlyArray<BatchGetWorkerIdentifier>;
};

export const CopyJobTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    targetS3Location: S3Location,
  }),
);

export type CopyJobTemplateRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly targetS3Location: S3Location;
};

export const CopyJobTemplateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      templateType: JobTemplateType,
    }),
);

export type CopyJobTemplateResponseContent = {
  readonly templateType: JobTemplateType;
};

export const CreateFarmRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password", default: "" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    costScaleFactor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float", default: 1 }).check(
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
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateFarmRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly costScaleFactor?: typeof Schema_Number.Type;
  readonly tags?: Tags;
};

export const CreateLicenseEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      vpcId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
        schemaPattern_13,
      ),
      subnetIds: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_14,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      securityGroupIds: Schema_Array(
        Schema_String.check(schemaPattern_15),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateLicenseEndpointRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly vpcId: typeof Schema_String.Type;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: Tags;
};

export const CreateMonitorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    identityCenterInstanceArn: Schema_String.check(schemaPattern_18),
    identityCenterRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25),
          schemaPattern_4,
        ),
      ),
    ),
    subdomain: Schema_String.check(schemaPattern_19),
    roleArn: Schema_String.check(schemaPattern_11),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateMonitorRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly identityCenterInstanceArn: typeof Schema_String.Type;
  readonly identityCenterRegion?: typeof Schema_String.Type;
  readonly subdomain: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: Tags;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const CreateQueueEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      priority: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      templateType: EnvironmentTemplateType,
      template: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(15000),
      ),
    }),
);

export type CreateQueueEnvironmentRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly templateType: EnvironmentTemplateType;
  readonly template: typeof Schema_String.Type;
};

export const GetQueueEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      queueEnvironmentId: Schema_String.check(schemaPattern_22),
      name: Schema_String,
      priority: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      templateType: EnvironmentTemplateType,
      template: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(15000),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      createdBy: Schema_String,
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetQueueEnvironmentResponseContent = {
  readonly queueEnvironmentId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly templateType: EnvironmentTemplateType;
  readonly template: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const UpdateQueueEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
      queueEnvironmentId: Schema_String.check(schemaPattern_22),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      priority: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      templateType: Schema_optionalKey(
        optionalRestJsonMember(EnvironmentTemplateType),
      ),
      template: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(15000),
          ),
        ),
      ),
    }),
);

export type UpdateQueueEnvironmentRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly queueEnvironmentId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly priority?: typeof Schema_Number.Type;
  readonly templateType?: EnvironmentTemplateType;
  readonly template?: typeof Schema_String.Type;
};

export const StorageProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    storageProfileId: Schema_String.check(schemaPattern_12),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    osFamily: StorageProfileOperatingSystemFamily,
  }).annotate({ identifier: "StorageProfileSummary" }),
);

export type StorageProfileSummary = {
  readonly storageProfileId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly osFamily: StorageProfileOperatingSystemFamily;
};

export const ListBudgetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    status: Schema_optionalKey(optionalRestJsonMember(BudgetStatus)),
  }),
);

export type ListBudgetsRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly status?: BudgetStatus;
};

export const BudgetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    budgetId: Schema_String.check(schemaPattern_9),
    usageTrackingResource: UsageTrackingResource,
    status: BudgetStatus,
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    approximateDollarLimit: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0.01).annotate({
        expected: "a value greater than or equal to 0.01",
      }),
    ),
    usages: ConsumedUsages,
    createdBy: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
  }).annotate({ identifier: "BudgetSummary" }),
);

export type BudgetSummary = {
  readonly budgetId: typeof Schema_String.Type;
  readonly usageTrackingResource: UsageTrackingResource;
  readonly status: BudgetStatus;
  readonly displayName: typeof Schema_String.Type;
  readonly approximateDollarLimit: typeof Schema_Number.Type;
  readonly usages: ConsumedUsages;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const ListFleetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    principalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(47),
          schemaPattern_3,
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(FleetStatus)),
  }),
);

export type ListFleetsRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly principalId?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly status?: FleetStatus;
};

export const JobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(schemaPattern_7),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    lifecycleStatus: JobLifecycleStatus,
    lifecycleStatusMessage: Schema_String,
    priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    taskRunStatus: Schema_optionalKey(optionalRestJsonMember(TaskRunStatus)),
    targetTaskRunStatus: Schema_optionalKey(
      optionalRestJsonMember(JobTargetTaskRunStatus),
    ),
    taskRunStatusCounts: Schema_optionalKey(
      optionalRestJsonMember(TaskRunStatusCounts),
    ),
    taskFailureRetryCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    maxFailedTasksCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    maxRetriesPerTask: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    maxWorkerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    sourceJobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
  }).annotate({ identifier: "JobSummary" }),
);

export type JobSummary = {
  readonly jobId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly lifecycleStatus: JobLifecycleStatus;
  readonly lifecycleStatusMessage: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly taskRunStatus?: TaskRunStatus;
  readonly targetTaskRunStatus?: JobTargetTaskRunStatus;
  readonly taskRunStatusCounts?: TaskRunStatusCounts;
  readonly taskFailureRetryCount?: typeof Schema_Number.Type;
  readonly maxFailedTasksCount?: typeof Schema_Number.Type;
  readonly maxRetriesPerTask?: typeof Schema_Number.Type;
  readonly maxWorkerCount?: typeof Schema_Number.Type;
  readonly sourceJobId?: typeof Schema_String.Type;
};

export const GetLicenseEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      licenseEndpointId: Schema_String.check(schemaPattern_16),
      status: LicenseEndpointStatus,
      statusMessage: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
      vpcId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_13,
          ),
        ),
      ),
      dnsName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      subnetIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(32),
              schemaPattern_14,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
      securityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_15)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }),
  );

export type GetLicenseEndpointResponseContent = {
  readonly licenseEndpointId: typeof Schema_String.Type;
  readonly status: LicenseEndpointStatus;
  readonly statusMessage: typeof Schema_String.Type;
  readonly vpcId?: typeof Schema_String.Type;
  readonly dnsName?: typeof Schema_String.Type;
  readonly subnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const LicenseEndpointSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    licenseEndpointId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(LicenseEndpointStatus)),
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    vpcId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "LicenseEndpointSummary" }),
);

export type LicenseEndpointSummary = {
  readonly licenseEndpointId?: typeof Schema_String.Type;
  readonly status?: LicenseEndpointStatus;
  readonly statusMessage?: typeof Schema_String.Type;
  readonly vpcId?: typeof Schema_String.Type;
};

export const GetMonitorSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      settings: SettingsMap,
    }),
  );

export type GetMonitorSettingsResponseContent = {
  readonly settings: SettingsMap;
};

export const UpdateMonitorSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      monitorId: Schema_String.check(schemaPattern_20),
      settings: SettingsMap,
    }),
);

export type UpdateMonitorSettingsRequest = {
  readonly monitorId: typeof Schema_String.Type;
  readonly settings: SettingsMap;
};

export const ListQueuesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    principalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(47),
          schemaPattern_3,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(QueueStatus)),
  }),
);

export type ListQueuesRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly principalId?: typeof Schema_String.Type;
  readonly status?: QueueStatus;
};

export const QueueSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    status: QueueStatus,
    defaultBudgetAction: DefaultQueueBudgetAction,
    blockedReason: Schema_optionalKey(
      optionalRestJsonMember(QueueBlockedReason),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "QueueSummary" }),
);

export type QueueSummary = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly status: QueueStatus;
  readonly defaultBudgetAction: DefaultQueueBudgetAction;
  readonly blockedReason?: QueueBlockedReason;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const GetQueueFleetAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      queueId: Schema_String.check(schemaPattern_6),
      fleetId: Schema_String.check(schemaPattern_5),
      status: QueueFleetAssociationStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      createdBy: Schema_String,
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetQueueFleetAssociationResponseContent = {
  readonly queueId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly status: QueueFleetAssociationStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const QueueFleetAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      queueId: Schema_String.check(schemaPattern_6),
      fleetId: Schema_String.check(schemaPattern_5),
      status: QueueFleetAssociationStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      createdBy: Schema_String,
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "QueueFleetAssociationSummary" }),
);

export type QueueFleetAssociationSummary = {
  readonly queueId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly status: QueueFleetAssociationStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const GetQueueLimitAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      queueId: Schema_String.check(schemaPattern_6),
      limitId: Schema_String.check(schemaPattern_17),
      status: QueueLimitAssociationStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      createdBy: Schema_String,
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetQueueLimitAssociationResponseContent = {
  readonly queueId: typeof Schema_String.Type;
  readonly limitId: typeof Schema_String.Type;
  readonly status: QueueLimitAssociationStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const QueueLimitAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      queueId: Schema_String.check(schemaPattern_6),
      limitId: Schema_String.check(schemaPattern_17),
      status: QueueLimitAssociationStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      createdBy: Schema_String,
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "QueueLimitAssociationSummary" }),
);

export type QueueLimitAssociationSummary = {
  readonly queueId: typeof Schema_String.Type;
  readonly limitId: typeof Schema_String.Type;
  readonly status: QueueLimitAssociationStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const UpdateSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    sessionId: Schema_String.check(schemaPattern_25),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    targetLifecycleStatus: SessionLifecycleTargetStatus,
  }),
);

export type UpdateSessionRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly targetLifecycleStatus: SessionLifecycleTargetStatus;
};

export const SessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_String.check(schemaPattern_25),
    fleetId: Schema_String.check(schemaPattern_5),
    workerId: Schema_String.check(schemaPattern_8),
    startedAt: Schema_String.annotate({ format: "date-time" }),
    lifecycleStatus: SessionLifecycleStatus,
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    targetLifecycleStatus: Schema_optionalKey(
      optionalRestJsonMember(SessionLifecycleTargetStatus),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SessionSummary" }),
);

export type SessionSummary = {
  readonly sessionId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
  readonly startedAt: typeof Schema_String.Type;
  readonly lifecycleStatus: SessionLifecycleStatus;
  readonly endedAt?: typeof Schema_String.Type;
  readonly targetLifecycleStatus?: SessionLifecycleTargetStatus;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const WorkerSessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_String.check(schemaPattern_25),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    startedAt: Schema_String.annotate({ format: "date-time" }),
    lifecycleStatus: SessionLifecycleStatus,
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    targetLifecycleStatus: Schema_optionalKey(
      optionalRestJsonMember(SessionLifecycleTargetStatus),
    ),
  }).annotate({ identifier: "WorkerSessionSummary" }),
);

export type WorkerSessionSummary = {
  readonly sessionId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly startedAt: typeof Schema_String.Type;
  readonly lifecycleStatus: SessionLifecycleStatus;
  readonly endedAt?: typeof Schema_String.Type;
  readonly targetLifecycleStatus?: SessionLifecycleTargetStatus;
};

export const UpdateStepRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    targetTaskRunStatus: StepTargetTaskRunStatus,
  }),
);

export type UpdateStepRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly targetTaskRunStatus: StepTargetTaskRunStatus;
};

export const StepSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stepId: Schema_String.check(schemaPattern_28),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    lifecycleStatus: StepLifecycleStatus,
    lifecycleStatusMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    taskRunStatus: TaskRunStatus,
    taskRunStatusCounts: TaskRunStatusCounts,
    taskFailureRetryCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    targetTaskRunStatus: Schema_optionalKey(
      optionalRestJsonMember(StepTargetTaskRunStatus),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    dependencyCounts: Schema_optionalKey(
      optionalRestJsonMember(DependencyCounts),
    ),
  }).annotate({ identifier: "StepSummary" }),
);

export type StepSummary = {
  readonly stepId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly lifecycleStatus: StepLifecycleStatus;
  readonly lifecycleStatusMessage?: typeof Schema_String.Type;
  readonly taskRunStatus: TaskRunStatus;
  readonly taskRunStatusCounts: TaskRunStatusCounts;
  readonly taskFailureRetryCount?: typeof Schema_Number.Type;
  readonly targetTaskRunStatus?: StepTargetTaskRunStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly dependencyCounts?: DependencyCounts;
};

export const UpdateTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
    taskId: Schema_String.check(schemaPattern_29),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    targetRunStatus: TaskTargetRunStatus,
  }),
);

export type UpdateTaskRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly targetRunStatus: TaskTargetRunStatus;
};

export const BatchUpdateTaskItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
    taskId: Schema_String.check(schemaPattern_29),
    targetRunStatus: TaskTargetRunStatus,
  }).annotate({ identifier: "BatchUpdateTaskItem" }),
);

export type BatchUpdateTaskItem = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly targetRunStatus: TaskTargetRunStatus;
};

export const VolumeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    volumeId: Schema_String.check(schemaPattern_24),
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    state: VolumeState,
    sizeGiB: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65536).annotate({
        expected: "a value less than or equal to 65536",
      }),
    ),
    availabilityZoneId: Schema_String,
    attachedWorkerId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
  }).annotate({ identifier: "VolumeSummary" }),
);

export type VolumeSummary = {
  readonly volumeId: typeof Schema_String.Type;
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly state: VolumeState;
  readonly sizeGiB: typeof Schema_Number.Type;
  readonly availabilityZoneId: typeof Schema_String.Type;
  readonly attachedWorkerId?: typeof Schema_String.Type;
};

export const GetVolumeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    volumeId: Schema_String.check(schemaPattern_24),
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    state: VolumeState,
    sizeGiB: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65536).annotate({
        expected: "a value less than or equal to 65536",
      }),
    ),
    availabilityZoneId: Schema_String,
    attachedWorkerId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    volumeType: EbsVolumeType,
    iops: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(80000).annotate({
            expected: "a value less than or equal to 80000",
          }),
        ),
      ),
    ),
    throughputMiB: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(125).annotate({
            expected: "a value greater than or equal to 125",
          }),
          Schema_isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastAssignedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastReleasedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    expiresAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type GetVolumeResponseContent = {
  readonly volumeId: typeof Schema_String.Type;
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly state: VolumeState;
  readonly sizeGiB: typeof Schema_Number.Type;
  readonly availabilityZoneId: typeof Schema_String.Type;
  readonly attachedWorkerId?: typeof Schema_String.Type;
  readonly volumeType: EbsVolumeType;
  readonly iops?: typeof Schema_Number.Type;
  readonly throughputMiB?: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastAssignedAt?: typeof Schema_String.Type;
  readonly lastReleasedAt?: typeof Schema_String.Type;
  readonly expiresAt?: typeof Schema_String.Type;
};

export const ListAvailableMeteredProductsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      meteredProducts: Schema_Array(MeteredProductSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type ListAvailableMeteredProductsResponseContent = {
  readonly meteredProducts: ReadonlyArray<MeteredProductSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListMeteredProductsResponseContent =
  ListAvailableMeteredProductsResponseContent;

export type ListMeteredProductsResponseContent = {
  readonly meteredProducts: ReadonlyArray<MeteredProductSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListFarmsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farms: Schema_Array(FarmSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
  }),
);

export type ListFarmsResponseContent = {
  readonly farms: ReadonlyArray<FarmSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListLimitsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    limits: Schema_Array(LimitSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
  }),
);

export type ListLimitsResponseContent = {
  readonly limits: ReadonlyArray<LimitSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListMembershipsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    principalId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(47),
      schemaPattern_3,
    ),
    identityStoreId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(36),
          schemaPattern_2,
        ),
      ),
    ),
    identityCenterRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25),
          schemaPattern_4,
        ),
      ),
    ),
    resourceTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MembershipResourceType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(4),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }),
);

export type ListMembershipsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly principalId: typeof Schema_String.Type;
  readonly identityStoreId?: typeof Schema_String.Type;
  readonly identityCenterRegion?: typeof Schema_String.Type;
  readonly resourceTypes?: ReadonlyArray<MembershipResourceType>;
};

export const ListMonitorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      monitors: Schema_Array(MonitorSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type ListMonitorsResponseContent = {
  readonly monitors: ReadonlyArray<MonitorSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListQueueEnvironmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environments: Schema_Array(QueueEnvironmentSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type ListQueueEnvironmentsResponseContent = {
  readonly environments: ReadonlyArray<QueueEnvironmentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const StartSessionsStatisticsAggregationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      resourceIds: SessionsStatisticsResources,
      startTime: Schema_String.annotate({ format: "date-time" }),
      endTime: Schema_String.annotate({ format: "date-time" }),
      timezone: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(9),
            Schema_isMaxCodePoints(9),
            schemaPattern_30,
          ),
        ),
      ),
      period: Schema_optionalKey(optionalRestJsonMember(Period)),
      groupBy: Schema_Array(UsageGroupByField).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      statistics: Schema_Array(UsageStatistic).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }),
  );

export type StartSessionsStatisticsAggregationRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly resourceIds: SessionsStatisticsResources;
  readonly startTime: typeof Schema_String.Type;
  readonly endTime: typeof Schema_String.Type;
  readonly timezone?: typeof Schema_String.Type;
  readonly period?: Period;
  readonly groupBy: ReadonlyArray<UsageGroupByField>;
  readonly statistics: ReadonlyArray<UsageStatistic>;
};

export const UpdateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    targetTaskRunStatus: Schema_optionalKey(
      optionalRestJsonMember(JobTargetTaskRunStatus),
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    maxFailedTasksCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    maxRetriesPerTask: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    lifecycleStatus: Schema_optionalKey(
      optionalRestJsonMember(UpdateJobLifecycleStatus),
    ),
    maxWorkerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type UpdateJobRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly targetTaskRunStatus?: JobTargetTaskRunStatus;
  readonly priority?: typeof Schema_Number.Type;
  readonly maxFailedTasksCount?: typeof Schema_Number.Type;
  readonly maxRetriesPerTask?: typeof Schema_Number.Type;
  readonly lifecycleStatus?: UpdateJobLifecycleStatus;
  readonly maxWorkerCount?: typeof Schema_Number.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const BatchUpdateJobItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    targetTaskRunStatus: Schema_optionalKey(
      optionalRestJsonMember(JobTargetTaskRunStatus),
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    maxFailedTasksCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    maxRetriesPerTask: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    lifecycleStatus: Schema_optionalKey(
      optionalRestJsonMember(UpdateJobLifecycleStatus),
    ),
    maxWorkerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "BatchUpdateJobItem" }),
);

export type BatchUpdateJobItem = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly targetTaskRunStatus?: JobTargetTaskRunStatus;
  readonly priority?: typeof Schema_Number.Type;
  readonly maxFailedTasksCount?: typeof Schema_Number.Type;
  readonly maxRetriesPerTask?: typeof Schema_Number.Type;
  readonly lifecycleStatus?: UpdateJobLifecycleStatus;
  readonly maxWorkerCount?: typeof Schema_Number.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const UpdateQueueFleetAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
      fleetId: Schema_String.check(schemaPattern_5),
      status: UpdateQueueFleetAssociationStatus,
    }),
  );

export type UpdateQueueFleetAssociationRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly status: UpdateQueueFleetAssociationStatus;
};

export const UpdateQueueLimitAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      queueId: Schema_String.check(schemaPattern_6),
      limitId: Schema_String.check(schemaPattern_17),
      status: UpdateQueueLimitAssociationStatus,
    }),
  );

export type UpdateQueueLimitAssociationRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly limitId: typeof Schema_String.Type;
  readonly status: UpdateQueueLimitAssociationStatus;
};

export const BatchGetJobError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    code: BatchGetJobErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "BatchGetJobError" }),
);

export type BatchGetJobError = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly code: BatchGetJobErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const JobEntityIdentifiersUnion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        jobDetails: JobDetailsIdentifiers,
      }).annotate({ title: "jobDetails" }),
      Schema_Struct({
        jobAttachmentDetails: JobAttachmentDetailsIdentifiers,
      }).annotate({ title: "jobAttachmentDetails" }),
      Schema_Struct({
        stepDetails: StepDetailsIdentifiers,
      }).annotate({ title: "stepDetails" }),
      Schema_Struct({
        environmentDetails: EnvironmentDetailsIdentifiers,
      }).annotate({ title: "environmentDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "JobEntityIdentifiersUnion" }),
);

export type JobEntityIdentifiersUnion =
  | {
      readonly jobDetails: JobDetailsIdentifiers;
    }
  | {
      readonly jobAttachmentDetails: JobAttachmentDetailsIdentifiers;
    }
  | {
      readonly stepDetails: StepDetailsIdentifiers;
    }
  | {
      readonly environmentDetails: EnvironmentDetailsIdentifiers;
    };

export const BatchGetSessionError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    sessionId: Schema_String.check(schemaPattern_25),
    code: BatchGetSessionErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "BatchGetSessionError" }),
);

export type BatchGetSessionError = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly code: BatchGetSessionErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const BatchGetSessionActionError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    sessionActionId: Schema_String.check(schemaPattern_26),
    code: BatchGetSessionActionErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "BatchGetSessionActionError" }),
);

export type BatchGetSessionActionError = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly sessionActionId: typeof Schema_String.Type;
  readonly code: BatchGetSessionActionErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const BatchGetStepError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
    code: BatchGetStepErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "BatchGetStepError" }),
);

export type BatchGetStepError = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly code: BatchGetStepErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const BatchGetTaskError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
    taskId: Schema_String.check(schemaPattern_29),
    code: BatchGetTaskErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "BatchGetTaskError" }),
);

export type BatchGetTaskError = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly code: BatchGetTaskErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const BatchGetWorkerError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    workerId: Schema_String.check(schemaPattern_8),
    code: BatchGetWorkerErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "BatchGetWorkerError" }),
);

export type BatchGetWorkerError = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
  readonly code: BatchGetWorkerErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const BatchUpdateJobError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    code: BatchUpdateJobErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "BatchUpdateJobError" }),
);

export type BatchUpdateJobError = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly code: BatchUpdateJobErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const BatchUpdateTaskError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
    taskId: Schema_String.check(schemaPattern_29),
    code: BatchUpdateTaskErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "BatchUpdateTaskError" }),
);

export type BatchUpdateTaskError = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly code: BatchUpdateTaskErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const BudgetActionToAdd = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: BudgetActionType,
    thresholdPercentage: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
  }).annotate({ identifier: "BudgetActionToAdd" }),
);

export type BudgetActionToAdd = {
  readonly type: BudgetActionType;
  readonly thresholdPercentage: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
};

export const ResponseBudgetAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: BudgetActionType,
    thresholdPercentage: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
  }).annotate({ identifier: "ResponseBudgetAction" }),
);

export type ResponseBudgetAction = {
  readonly type: BudgetActionType;
  readonly thresholdPercentage: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
};

export const BudgetActionToRemove = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: BudgetActionType,
    thresholdPercentage: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "BudgetActionToRemove" }),
);

export type BudgetActionToRemove = {
  readonly type: BudgetActionType;
  readonly thresholdPercentage: typeof Schema_Number.Type;
};

export const BudgetSchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        fixed: FixedBudgetSchedule,
      }).annotate({ title: "fixed" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "BudgetSchedule" }),
);

export type BudgetSchedule = {
  readonly fixed: FixedBudgetSchedule;
};

export const JobParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, JobParameter)
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(200).annotate({
        expected: "a value with at most 200 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ).annotate({
        identifier: "JobParameters",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type JobParameters = Readonly<
  Record<typeof Schema_String.Type, JobParameter>
>;

export const JobRunAsUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    posix: Schema_optionalKey(optionalRestJsonMember(PosixUser)),
    windows: Schema_optionalKey(optionalRestJsonMember(WindowsUser)),
    runAs: RunAs,
  }).annotate({ identifier: "JobRunAsUser" }),
);

export type JobRunAsUser = {
  readonly posix?: PosixUser;
  readonly windows?: WindowsUser;
  readonly runAs: RunAs;
};

export const FileSystemLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_21,
    ),
    path: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
    ),
    type: FileSystemLocationType,
  }).annotate({ identifier: "FileSystemLocation", format: "password" }),
);

export type FileSystemLocation = {
  readonly name: typeof Schema_String.Type;
  readonly path: typeof Schema_String.Type;
  readonly type: FileSystemLocationType;
};

export const HostPropertiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipAddresses: Schema_optionalKey(optionalRestJsonMember(IpAddresses)),
    hostName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_32)),
    ),
  }).annotate({ identifier: "HostPropertiesRequest" }),
);

export type HostPropertiesRequest = {
  readonly ipAddresses?: IpAddresses;
  readonly hostName?: typeof Schema_String.Type;
};

export const HostPropertiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipAddresses: Schema_optionalKey(optionalRestJsonMember(IpAddresses)),
    hostName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_32)),
    ),
    ec2InstanceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ec2InstanceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "HostPropertiesResponse" }),
);

export type HostPropertiesResponse = {
  readonly ipAddresses?: IpAddresses;
  readonly hostName?: typeof Schema_String.Type;
  readonly ec2InstanceArn?: typeof Schema_String.Type;
  readonly ec2InstanceType?: typeof Schema_String.Type;
};

export const FleetCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amounts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FleetAmountCapability).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
    ),
    attributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FleetAttributeCapability).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
    ),
  }).annotate({ identifier: "FleetCapabilities" }),
);

export type FleetCapabilities = {
  readonly amounts?: ReadonlyArray<FleetAmountCapability>;
  readonly attributes?: ReadonlyArray<FleetAttributeCapability>;
};

export const LogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logDriver: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    options: Schema_optionalKey(optionalRestJsonMember(LogOptions)),
    parameters: Schema_optionalKey(optionalRestJsonMember(LogParameters)),
    error: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "LogConfiguration" }),
);

export type LogConfiguration = {
  readonly logDriver: typeof Schema_String.Type;
  readonly options?: LogOptions;
  readonly parameters?: LogParameters;
  readonly error?: typeof Schema_String.Type;
};

export const Statistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queueId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    fleetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    jobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    jobName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    userId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    usageType: Schema_optionalKey(optionalRestJsonMember(UsageType)),
    licenseProduct: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    instanceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    count: Schema_Number.check(Schema_isFinite()),
    costInUsd: Stats,
    runtimeInSeconds: Stats,
    aggregationStartTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    aggregationEndTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Statistics" }),
);

export type Statistics = {
  readonly queueId?: typeof Schema_String.Type;
  readonly fleetId?: typeof Schema_String.Type;
  readonly jobId?: typeof Schema_String.Type;
  readonly jobName?: typeof Schema_String.Type;
  readonly userId?: typeof Schema_String.Type;
  readonly usageType?: UsageType;
  readonly licenseProduct?: typeof Schema_String.Type;
  readonly instanceType?: typeof Schema_String.Type;
  readonly count: typeof Schema_Number.Type;
  readonly costInUsd: Stats;
  readonly runtimeInSeconds: Stats;
  readonly aggregationStartTime?: typeof Schema_String.Type;
  readonly aggregationEndTime?: typeof Schema_String.Type;
};

export const StepRequiredCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributes: Schema_Array(StepAttributeCapability).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(25),
    ),
    amounts: Schema_Array(StepAmountCapability).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(25),
    ),
  }).annotate({ identifier: "StepRequiredCapabilities" }),
);

export type StepRequiredCapabilities = {
  readonly attributes: ReadonlyArray<StepAttributeCapability>;
  readonly amounts: ReadonlyArray<StepAmountCapability>;
};

export const TaskParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TaskParameterValue)
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "TaskParameters",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TaskParameters = Readonly<
  Record<typeof Schema_String.Type, TaskParameterValue>
>;

export const StepConsumer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stepId: Schema_String.check(schemaPattern_28),
    status: DependencyConsumerResolutionStatus,
  }).annotate({ identifier: "StepConsumer" }),
);

export type StepConsumer = {
  readonly stepId: typeof Schema_String.Type;
  readonly status: DependencyConsumerResolutionStatus;
};

export const StepDependency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stepId: Schema_String.check(schemaPattern_28),
    status: DependencyConsumerResolutionStatus,
  }).annotate({ identifier: "StepDependency" }),
);

export type StepDependency = {
  readonly stepId: typeof Schema_String.Type;
  readonly status: DependencyConsumerResolutionStatus;
};

export const WorkerCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amounts: Schema_Array(WorkerAmountCapability).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(17),
    ),
    attributes: Schema_Array(WorkerAttributeCapability).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(17),
    ),
  }).annotate({ identifier: "WorkerCapabilities" }),
);

export type WorkerCapabilities = {
  readonly amounts: ReadonlyArray<WorkerAmountCapability>;
  readonly attributes: ReadonlyArray<WorkerAttributeCapability>;
};

export const JobDetailsError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(schemaPattern_7),
    code: JobEntityErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "JobDetailsError" }),
);

export type JobDetailsError = {
  readonly jobId: typeof Schema_String.Type;
  readonly code: JobEntityErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const JobAttachmentDetailsError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(schemaPattern_7),
    code: JobEntityErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "JobAttachmentDetailsError" }),
);

export type JobAttachmentDetailsError = {
  readonly jobId: typeof Schema_String.Type;
  readonly code: JobEntityErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const StepDetailsError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
    code: JobEntityErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "StepDetailsError" }),
);

export type StepDetailsError = {
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly code: JobEntityErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const EnvironmentDetailsError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(schemaPattern_7),
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_34,
    ),
    code: JobEntityErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "EnvironmentDetailsError" }),
);

export type EnvironmentDetailsError = {
  readonly jobId: typeof Schema_String.Type;
  readonly environmentId: typeof Schema_String.Type;
  readonly code: JobEntityErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const ManifestProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileSystemLocationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_21,
        ),
      ),
    ),
    rootPath: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    rootPathFormat: PathFormat,
    outputRelativeDirectories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    inputManifestPath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    inputManifestHash: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "ManifestProperties", format: "password" }),
);

export type ManifestProperties = {
  readonly fileSystemLocationName?: typeof Schema_String.Type;
  readonly rootPath: typeof Schema_String.Type;
  readonly rootPathFormat: PathFormat;
  readonly outputRelativeDirectories?: ReadonlyArray<typeof Schema_String.Type>;
  readonly inputManifestPath?: typeof Schema_String.Type;
  readonly inputManifestHash?: typeof Schema_String.Type;
};

export const PathMappingRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourcePathFormat: PathFormat,
    sourcePath: Schema_String,
    destinationPath: Schema_String,
  }).annotate({ identifier: "PathMappingRule", format: "password" }),
);

export type PathMappingRule = {
  readonly sourcePathFormat: PathFormat;
  readonly sourcePath: typeof Schema_String.Type;
  readonly destinationPath: typeof Schema_String.Type;
};

export const FieldSortExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sortOrder: SortOrder,
    name: Schema_String,
  }).annotate({ identifier: "FieldSortExpression" }),
);

export type FieldSortExpression = {
  readonly sortOrder: SortOrder;
  readonly name: typeof Schema_String.Type;
};

export const ParameterSortExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sortOrder: SortOrder,
    name: Schema_String,
  }).annotate({ identifier: "ParameterSortExpression" }),
);

export type ParameterSortExpression = {
  readonly sortOrder: SortOrder;
  readonly name: typeof Schema_String.Type;
};

export const UpdatedSessionActionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    completedStatus: Schema_optionalKey(
      optionalRestJsonMember(CompletedStatus),
    ),
    processExitCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    progressMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    progressPercent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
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
    manifests: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TaskRunManifestPropertiesRequest).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "UpdatedSessionActionInfo" }),
);

export type UpdatedSessionActionInfo = {
  readonly completedStatus?: CompletedStatus;
  readonly processExitCode?: typeof Schema_Number.Type;
  readonly progressMessage?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly progressPercent?: typeof Schema_Number.Type;
  readonly manifests?: ReadonlyArray<TaskRunManifestPropertiesRequest>;
};

export const CustomerManagedWorkerCapabilities =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      vCpuCount: VCpuCountRange,
      memoryMiB: MemoryMiBRange,
      acceleratorTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AcceleratorType)),
      ),
      acceleratorCount: Schema_optionalKey(
        optionalRestJsonMember(AcceleratorCountRange),
      ),
      acceleratorTotalMemoryMiB: Schema_optionalKey(
        optionalRestJsonMember(AcceleratorTotalMemoryMiBRange),
      ),
      osFamily: CustomerManagedFleetOperatingSystemFamily,
      cpuArchitectureType: CpuArchitectureType,
      customAmounts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FleetAmountCapability).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(15),
          ),
        ),
      ),
      customAttributes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FleetAttributeCapability).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(15),
          ),
        ),
      ),
    }).annotate({ identifier: "CustomerManagedWorkerCapabilities" }),
  );

export type CustomerManagedWorkerCapabilities = {
  readonly vCpuCount: VCpuCountRange;
  readonly memoryMiB: MemoryMiBRange;
  readonly acceleratorTypes?: ReadonlyArray<AcceleratorType>;
  readonly acceleratorCount?: AcceleratorCountRange;
  readonly acceleratorTotalMemoryMiB?: AcceleratorTotalMemoryMiBRange;
  readonly osFamily: CustomerManagedFleetOperatingSystemFamily;
  readonly cpuArchitectureType: CpuArchitectureType;
  readonly customAmounts?: ReadonlyArray<FleetAmountCapability>;
  readonly customAttributes?: ReadonlyArray<FleetAttributeCapability>;
};

export const ServiceManagedEc2InstanceMarketOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: Ec2MarketType,
    }).annotate({ identifier: "ServiceManagedEc2InstanceMarketOptions" }),
  );

export type ServiceManagedEc2InstanceMarketOptions = {
  readonly type: Ec2MarketType;
};

export const SchedulingMaxPriorityOverride = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          alwaysScheduleFirst: SchedulingMaxPriorityOverrideAlwaysScheduleFirst,
        }).annotate({ title: "alwaysScheduleFirst" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "SchedulingMaxPriorityOverride" }),
);

export type SchedulingMaxPriorityOverride = {
  readonly alwaysScheduleFirst: SchedulingMaxPriorityOverrideAlwaysScheduleFirst;
};

export const SchedulingMinPriorityOverride = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          alwaysScheduleLast: SchedulingMinPriorityOverrideAlwaysScheduleLast,
        }).annotate({ title: "alwaysScheduleLast" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "SchedulingMinPriorityOverride" }),
);

export type SchedulingMinPriorityOverride = {
  readonly alwaysScheduleLast: SchedulingMinPriorityOverrideAlwaysScheduleLast;
};

export const StepParameterChunks = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    defaultTaskCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    targetRuntimeSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    rangeConstraint: RangeConstraint,
  }).annotate({ identifier: "StepParameterChunks" }),
);

export type StepParameterChunks = {
  readonly defaultTaskCount: typeof Schema_Number.Type;
  readonly targetRuntimeSeconds?: typeof Schema_Number.Type;
  readonly rangeConstraint: RangeConstraint;
};

export const DateTimeFilterExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    operator: ComparisonOperator,
    dateTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "DateTimeFilterExpression" }),
);

export type DateTimeFilterExpression = {
  readonly name: typeof Schema_String.Type;
  readonly operator: ComparisonOperator;
  readonly dateTime: typeof Schema_String.Type;
};

export const ParameterFilterExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    operator: ComparisonOperator,
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "ParameterFilterExpression" }),
);

export type ParameterFilterExpression = {
  readonly name: typeof Schema_String.Type;
  readonly operator: ComparisonOperator;
  readonly value: typeof Schema_String.Type;
};

export const StringFilterExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    operator: ComparisonOperator,
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "StringFilterExpression" }),
);

export type StringFilterExpression = {
  readonly name: typeof Schema_String.Type;
  readonly operator: ComparisonOperator;
  readonly value: typeof Schema_String.Type;
};

export const StringListFilterExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    operator: ComparisonOperator,
    values: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(16)),
  }).annotate({ identifier: "StringListFilterExpression" }),
);

export type StringListFilterExpression = {
  readonly name: typeof Schema_String.Type;
  readonly operator: ComparisonOperator;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const FleetSoftwareAddOn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: FleetSoftwareAddOnName,
  }).annotate({ identifier: "FleetSoftwareAddOn" }),
);

export type FleetSoftwareAddOn = {
  readonly name: FleetSoftwareAddOnName;
};

export const AcceleratorSelection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AcceleratorName,
    runtime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "latest" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
  }).annotate({ identifier: "AcceleratorSelection" }),
);

export type AcceleratorSelection = {
  readonly name: AcceleratorName;
  readonly runtime?: typeof Schema_String.Type;
};

export const ListFarmMembersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      members: Schema_Array(FarmMember),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type ListFarmMembersResponseContent = {
  readonly members: ReadonlyArray<FarmMember>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListFleetMembersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      members: Schema_Array(FleetMember),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type ListFleetMembersResponseContent = {
  readonly members: ReadonlyArray<FleetMember>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListJobMembersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      members: Schema_Array(JobMember),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type ListJobMembersResponseContent = {
  readonly members: ReadonlyArray<JobMember>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListQueueMembersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      members: Schema_Array(QueueMember),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type ListQueueMembersResponseContent = {
  readonly members: ReadonlyArray<QueueMember>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const MembershipSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        farm: FarmMember,
      }).annotate({ title: "farm" }),
      Schema_Struct({
        queue: QueueMember,
      }).annotate({ title: "queue" }),
      Schema_Struct({
        fleet: FleetMember,
      }).annotate({ title: "fleet" }),
      Schema_Struct({
        job: JobMember,
      }).annotate({ title: "job" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MembershipSummary" }),
);

export type MembershipSummary =
  | {
      readonly farm: FarmMember;
    }
  | {
      readonly queue: QueueMember;
    }
  | {
      readonly fleet: FleetMember;
    }
  | {
      readonly job: JobMember;
    };

export const ListStorageProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      storageProfiles: Schema_Array(StorageProfileSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type ListStorageProfilesResponseContent = {
  readonly storageProfiles: ReadonlyArray<StorageProfileSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListStorageProfilesForQueueResponseContent =
  ListStorageProfilesResponseContent;

export type ListStorageProfilesForQueueResponseContent = {
  readonly storageProfiles: ReadonlyArray<StorageProfileSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBudgetsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    budgets: Schema_Array(BudgetSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
  }),
);

export type ListBudgetsResponseContent = {
  readonly budgets: ReadonlyArray<BudgetSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobs: Schema_Array(JobSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
  }),
);

export type ListJobsResponseContent = {
  readonly jobs: ReadonlyArray<JobSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListLicenseEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      licenseEndpoints: Schema_Array(LicenseEndpointSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type ListLicenseEndpointsResponseContent = {
  readonly licenseEndpoints: ReadonlyArray<LicenseEndpointSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListQueuesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queues: Schema_Array(QueueSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
  }),
);

export type ListQueuesResponseContent = {
  readonly queues: ReadonlyArray<QueueSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListQueueFleetAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      queueFleetAssociations: Schema_Array(QueueFleetAssociationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type ListQueueFleetAssociationsResponseContent = {
  readonly queueFleetAssociations: ReadonlyArray<QueueFleetAssociationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListQueueLimitAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      queueLimitAssociations: Schema_Array(QueueLimitAssociationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type ListQueueLimitAssociationsResponseContent = {
  readonly queueLimitAssociations: ReadonlyArray<QueueLimitAssociationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSessionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessions: Schema_Array(SessionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type ListSessionsResponseContent = {
  readonly sessions: ReadonlyArray<SessionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSessionsForWorkerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessions: Schema_Array(WorkerSessionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type ListSessionsForWorkerResponseContent = {
  readonly sessions: ReadonlyArray<WorkerSessionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListStepsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    steps: Schema_Array(StepSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
  }),
);

export type ListStepsResponseContent = {
  readonly steps: ReadonlyArray<StepSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchUpdateTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    tasks: Schema_Array(BatchUpdateTaskItem).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchUpdateTaskRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly tasks: ReadonlyArray<BatchUpdateTaskItem>;
};

export const ListVolumesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    volumes: Schema_Array(VolumeSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
  }),
);

export type ListVolumesResponseContent = {
  readonly volumes: ReadonlyArray<VolumeSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchUpdateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    jobs: Schema_Array(BatchUpdateJobItem).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchUpdateJobRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly jobs: ReadonlyArray<BatchUpdateJobItem>;
};

export const BatchGetJobEntityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    workerId: Schema_String.check(schemaPattern_8),
    identifiers: Schema_Array(JobEntityIdentifiersUnion).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type BatchGetJobEntityRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
  readonly identifiers: ReadonlyArray<JobEntityIdentifiersUnion>;
};

export const BatchUpdateJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      errors: Schema_Array(BatchUpdateJobError),
    }),
);

export type BatchUpdateJobResponseContent = {
  readonly errors: ReadonlyArray<BatchUpdateJobError>;
};

export const BatchUpdateTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      errors: Schema_Array(BatchUpdateTaskError),
    }),
);

export type BatchUpdateTaskResponseContent = {
  readonly errors: ReadonlyArray<BatchUpdateTaskError>;
};

export const CreateBudgetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password", default: "" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    usageTrackingResource: UsageTrackingResource,
    approximateDollarLimit: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0.01).annotate({
        expected: "a value greater than or equal to 0.01",
      }),
    ),
    actions: Schema_Array(BudgetActionToAdd).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
    schedule: BudgetSchedule,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateBudgetRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly usageTrackingResource: UsageTrackingResource;
  readonly approximateDollarLimit: typeof Schema_Number.Type;
  readonly actions: ReadonlyArray<BudgetActionToAdd>;
  readonly schedule: BudgetSchedule;
  readonly tags?: Tags;
};

export const GetBudgetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    budgetId: Schema_String.check(schemaPattern_9),
    usageTrackingResource: UsageTrackingResource,
    status: BudgetStatus,
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    approximateDollarLimit: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0.01).annotate({
        expected: "a value greater than or equal to 0.01",
      }),
    ),
    usages: ConsumedUsages,
    createdBy: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    actions: Schema_Array(ResponseBudgetAction).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
    schedule: BudgetSchedule,
    queueStoppedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type GetBudgetResponseContent = {
  readonly budgetId: typeof Schema_String.Type;
  readonly usageTrackingResource: UsageTrackingResource;
  readonly status: BudgetStatus;
  readonly displayName: typeof Schema_String.Type;
  readonly approximateDollarLimit: typeof Schema_Number.Type;
  readonly usages: ConsumedUsages;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly actions: ReadonlyArray<ResponseBudgetAction>;
  readonly schedule: BudgetSchedule;
  readonly queueStoppedAt?: typeof Schema_String.Type;
};

export const UpdateBudgetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    budgetId: Schema_String.check(schemaPattern_9),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(BudgetStatus)),
    approximateDollarLimit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0.01).annotate({
            expected: "a value greater than or equal to 0.01",
          }),
        ),
      ),
    ),
    actionsToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BudgetActionToAdd).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    actionsToRemove: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BudgetActionToRemove).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    schedule: Schema_optionalKey(optionalRestJsonMember(BudgetSchedule)),
  }),
);

export type UpdateBudgetRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly budgetId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: BudgetStatus;
  readonly approximateDollarLimit?: typeof Schema_Number.Type;
  readonly actionsToAdd?: ReadonlyArray<BudgetActionToAdd>;
  readonly actionsToRemove?: ReadonlyArray<BudgetActionToRemove>;
  readonly schedule?: BudgetSchedule;
};

export const JobSearchSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    queueId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    lifecycleStatus: Schema_optionalKey(
      optionalRestJsonMember(JobLifecycleStatus),
    ),
    lifecycleStatusMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    taskRunStatus: Schema_optionalKey(optionalRestJsonMember(TaskRunStatus)),
    targetTaskRunStatus: Schema_optionalKey(
      optionalRestJsonMember(JobTargetTaskRunStatus),
    ),
    taskRunStatusCounts: Schema_optionalKey(
      optionalRestJsonMember(TaskRunStatusCounts),
    ),
    taskFailureRetryCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    maxFailedTasksCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    maxRetriesPerTask: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    createdBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobParameters: Schema_optionalKey(optionalRestJsonMember(JobParameters)),
    maxWorkerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    sourceJobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
  }).annotate({ identifier: "JobSearchSummary" }),
);

export type JobSearchSummary = {
  readonly jobId?: typeof Schema_String.Type;
  readonly queueId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly lifecycleStatus?: JobLifecycleStatus;
  readonly lifecycleStatusMessage?: typeof Schema_String.Type;
  readonly taskRunStatus?: TaskRunStatus;
  readonly targetTaskRunStatus?: JobTargetTaskRunStatus;
  readonly taskRunStatusCounts?: TaskRunStatusCounts;
  readonly taskFailureRetryCount?: typeof Schema_Number.Type;
  readonly priority?: typeof Schema_Number.Type;
  readonly maxFailedTasksCount?: typeof Schema_Number.Type;
  readonly maxRetriesPerTask?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly jobParameters?: JobParameters;
  readonly maxWorkerCount?: typeof Schema_Number.Type;
  readonly sourceJobId?: typeof Schema_String.Type;
};

export const CreateStorageProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      displayName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      osFamily: StorageProfileOperatingSystemFamily,
      fileSystemLocations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FileSystemLocation).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
    }),
);

export type CreateStorageProfileRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly osFamily: StorageProfileOperatingSystemFamily;
  readonly fileSystemLocations?: ReadonlyArray<FileSystemLocation>;
};

export const GetStorageProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      storageProfileId: Schema_String.check(schemaPattern_12),
      displayName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      osFamily: StorageProfileOperatingSystemFamily,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      createdBy: Schema_String,
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      fileSystemLocations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FileSystemLocation).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
    }),
  );

export type GetStorageProfileResponseContent = {
  readonly storageProfileId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly osFamily: StorageProfileOperatingSystemFamily;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly fileSystemLocations?: ReadonlyArray<FileSystemLocation>;
};

export const GetStorageProfileForQueueResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      storageProfileId: Schema_String.check(schemaPattern_12),
      displayName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      osFamily: StorageProfileOperatingSystemFamily,
      fileSystemLocations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FileSystemLocation).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
    }),
  );

export type GetStorageProfileForQueueResponseContent = {
  readonly storageProfileId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly osFamily: StorageProfileOperatingSystemFamily;
  readonly fileSystemLocations?: ReadonlyArray<FileSystemLocation>;
};

export const UpdateStorageProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      storageProfileId: Schema_String.check(schemaPattern_12),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      osFamily: Schema_optionalKey(
        optionalRestJsonMember(StorageProfileOperatingSystemFamily),
      ),
      fileSystemLocationsToAdd: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FileSystemLocation).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
      fileSystemLocationsToRemove: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FileSystemLocation).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
    }),
);

export type UpdateStorageProfileRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly storageProfileId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly osFamily?: StorageProfileOperatingSystemFamily;
  readonly fileSystemLocationsToAdd?: ReadonlyArray<FileSystemLocation>;
  readonly fileSystemLocationsToRemove?: ReadonlyArray<FileSystemLocation>;
};

export const CreateWorkerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    hostProperties: Schema_optionalKey(
      optionalRestJsonMember(HostPropertiesRequest),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateWorkerRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly hostProperties?: HostPropertiesRequest;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const WorkerSearchSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fleetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    workerId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(WorkerStatus)),
    hostProperties: Schema_optionalKey(
      optionalRestJsonMember(HostPropertiesResponse),
    ),
    createdBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "WorkerSearchSummary" }),
);

export type WorkerSearchSummary = {
  readonly fleetId?: typeof Schema_String.Type;
  readonly workerId?: typeof Schema_String.Type;
  readonly status?: WorkerStatus;
  readonly hostProperties?: HostPropertiesResponse;
  readonly createdBy?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const GetSessionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_String.check(schemaPattern_25),
    fleetId: Schema_String.check(schemaPattern_5),
    workerId: Schema_String.check(schemaPattern_8),
    startedAt: Schema_String.annotate({ format: "date-time" }),
    lifecycleStatus: SessionLifecycleStatus,
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    targetLifecycleStatus: Schema_optionalKey(
      optionalRestJsonMember(SessionLifecycleTargetStatus),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    log: LogConfiguration,
    hostProperties: Schema_optionalKey(
      optionalRestJsonMember(HostPropertiesResponse),
    ),
    workerLog: Schema_optionalKey(optionalRestJsonMember(LogConfiguration)),
  }),
);

export type GetSessionResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
  readonly startedAt: typeof Schema_String.Type;
  readonly lifecycleStatus: SessionLifecycleStatus;
  readonly endedAt?: typeof Schema_String.Type;
  readonly targetLifecycleStatus?: SessionLifecycleTargetStatus;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly log: LogConfiguration;
  readonly hostProperties?: HostPropertiesResponse;
  readonly workerLog?: LogConfiguration;
};

export const GetWorkerResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    workerId: Schema_String.check(schemaPattern_8),
    hostProperties: Schema_optionalKey(
      optionalRestJsonMember(HostPropertiesResponse),
    ),
    status: WorkerStatus,
    log: Schema_optionalKey(optionalRestJsonMember(LogConfiguration)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetWorkerResponseContent = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
  readonly hostProperties?: HostPropertiesResponse;
  readonly status: WorkerStatus;
  readonly log?: LogConfiguration;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const UpdateWorkerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      log: Schema_optionalKey(optionalRestJsonMember(LogConfiguration)),
      hostConfiguration: Schema_optionalKey(
        optionalRestJsonMember(HostConfiguration),
      ),
    }),
);

export type UpdateWorkerResponseContent = {
  readonly log?: LogConfiguration;
  readonly hostConfiguration?: HostConfiguration;
};

export const BatchGetSessionItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    sessionId: Schema_String.check(schemaPattern_25),
    fleetId: Schema_String.check(schemaPattern_5),
    workerId: Schema_String.check(schemaPattern_8),
    startedAt: Schema_String.annotate({ format: "date-time" }),
    lifecycleStatus: SessionLifecycleStatus,
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    targetLifecycleStatus: Schema_optionalKey(
      optionalRestJsonMember(SessionLifecycleTargetStatus),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    log: LogConfiguration,
    hostProperties: Schema_optionalKey(
      optionalRestJsonMember(HostPropertiesResponse),
    ),
    workerLog: Schema_optionalKey(optionalRestJsonMember(LogConfiguration)),
  }).annotate({ identifier: "BatchGetSessionItem" }),
);

export type BatchGetSessionItem = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
  readonly startedAt: typeof Schema_String.Type;
  readonly lifecycleStatus: SessionLifecycleStatus;
  readonly endedAt?: typeof Schema_String.Type;
  readonly targetLifecycleStatus?: SessionLifecycleTargetStatus;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly log: LogConfiguration;
  readonly hostProperties?: HostPropertiesResponse;
  readonly workerLog?: LogConfiguration;
};

export const BatchGetWorkerItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    workerId: Schema_String.check(schemaPattern_8),
    hostProperties: Schema_optionalKey(
      optionalRestJsonMember(HostPropertiesResponse),
    ),
    status: WorkerStatus,
    log: Schema_optionalKey(optionalRestJsonMember(LogConfiguration)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BatchGetWorkerItem" }),
);

export type BatchGetWorkerItem = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
  readonly hostProperties?: HostPropertiesResponse;
  readonly status: WorkerStatus;
  readonly log?: LogConfiguration;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const WorkerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    workerId: Schema_String.check(schemaPattern_8),
    hostProperties: Schema_optionalKey(
      optionalRestJsonMember(HostPropertiesResponse),
    ),
    status: WorkerStatus,
    log: Schema_optionalKey(optionalRestJsonMember(LogConfiguration)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "WorkerSummary" }),
);

export type WorkerSummary = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
  readonly hostProperties?: HostPropertiesResponse;
  readonly status: WorkerStatus;
  readonly log?: LogConfiguration;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const GetSessionsStatisticsAggregationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      statistics: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Statistics)),
      ),
      status: SessionsStatisticsAggregationStatus,
      statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type GetSessionsStatisticsAggregationResponseContent = {
  readonly statistics?: ReadonlyArray<Statistics>;
  readonly status: SessionsStatisticsAggregationStatus;
  readonly statusMessage?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetTaskResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String.check(schemaPattern_29),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    runStatus: TaskRunStatus,
    targetRunStatus: Schema_optionalKey(
      optionalRestJsonMember(TaskTargetRunStatus),
    ),
    failureRetryCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    latestSessionActionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(TaskParameters)),
  }),
);

export type GetTaskResponseContent = {
  readonly taskId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly runStatus: TaskRunStatus;
  readonly targetRunStatus?: TaskTargetRunStatus;
  readonly failureRetryCount?: typeof Schema_Number.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly latestSessionActionId?: typeof Schema_String.Type;
  readonly parameters?: TaskParameters;
};

export const BatchGetTaskItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
    taskId: Schema_String.check(schemaPattern_29),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    runStatus: TaskRunStatus,
    targetRunStatus: Schema_optionalKey(
      optionalRestJsonMember(TaskTargetRunStatus),
    ),
    failureRetryCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    latestSessionActionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(TaskParameters)),
  }).annotate({ identifier: "BatchGetTaskItem" }),
);

export type BatchGetTaskItem = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly runStatus: TaskRunStatus;
  readonly targetRunStatus?: TaskTargetRunStatus;
  readonly failureRetryCount?: typeof Schema_Number.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly latestSessionActionId?: typeof Schema_String.Type;
  readonly parameters?: TaskParameters;
};

export const TaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String.check(schemaPattern_29),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    runStatus: TaskRunStatus,
    targetRunStatus: Schema_optionalKey(
      optionalRestJsonMember(TaskTargetRunStatus),
    ),
    failureRetryCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    latestSessionActionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(TaskParameters)),
  }).annotate({ identifier: "TaskSummary" }),
);

export type TaskSummary = {
  readonly taskId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly runStatus: TaskRunStatus;
  readonly targetRunStatus?: TaskTargetRunStatus;
  readonly failureRetryCount?: typeof Schema_Number.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly latestSessionActionId?: typeof Schema_String.Type;
  readonly parameters?: TaskParameters;
};

export const TaskSearchSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_29)),
    ),
    stepId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
    ),
    jobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    queueId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    runStatus: Schema_optionalKey(optionalRestJsonMember(TaskRunStatus)),
    targetRunStatus: Schema_optionalKey(
      optionalRestJsonMember(TaskTargetRunStatus),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(TaskParameters)),
    failureRetryCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    latestSessionActionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
  }).annotate({ identifier: "TaskSearchSummary" }),
);

export type TaskSearchSummary = {
  readonly taskId?: typeof Schema_String.Type;
  readonly stepId?: typeof Schema_String.Type;
  readonly jobId?: typeof Schema_String.Type;
  readonly queueId?: typeof Schema_String.Type;
  readonly runStatus?: TaskRunStatus;
  readonly targetRunStatus?: TaskTargetRunStatus;
  readonly parameters?: TaskParameters;
  readonly failureRetryCount?: typeof Schema_Number.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly latestSessionActionId?: typeof Schema_String.Type;
};

export const TaskRunSessionActionDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      taskId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_29)),
      ),
      stepId: Schema_String.check(schemaPattern_28),
      parameters: TaskParameters,
    }).annotate({ identifier: "TaskRunSessionActionDefinition" }),
);

export type TaskRunSessionActionDefinition = {
  readonly taskId?: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly parameters: TaskParameters;
};

export const TaskRunSessionActionDefinitionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_29)),
      ),
      stepId: Schema_String.check(schemaPattern_28),
      parameters: Schema_optionalKey(optionalRestJsonMember(TaskParameters)),
    }).annotate({ identifier: "TaskRunSessionActionDefinitionSummary" }),
  );

export type TaskRunSessionActionDefinitionSummary = {
  readonly taskId?: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly parameters?: TaskParameters;
};

export const AssignedTaskRunSessionActionDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_29)),
      ),
      stepId: Schema_String.check(schemaPattern_28),
      parameters: TaskParameters,
    }).annotate({ identifier: "AssignedTaskRunSessionActionDefinition" }),
  );

export type AssignedTaskRunSessionActionDefinition = {
  readonly taskId?: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly parameters: TaskParameters;
};

export const ListStepConsumersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      consumers: Schema_Array(StepConsumer),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type ListStepConsumersResponseContent = {
  readonly consumers: ReadonlyArray<StepConsumer>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListStepDependenciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dependencies: Schema_Array(StepDependency),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type ListStepDependenciesResponseContent = {
  readonly dependencies: ReadonlyArray<StepDependency>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateWorkerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    workerId: Schema_String.check(schemaPattern_8),
    status: Schema_optionalKey(optionalRestJsonMember(UpdatedWorkerStatus)),
    capabilities: Schema_optionalKey(
      optionalRestJsonMember(WorkerCapabilities),
    ),
    hostProperties: Schema_optionalKey(
      optionalRestJsonMember(HostPropertiesRequest),
    ),
  }),
);

export type UpdateWorkerRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
  readonly status?: UpdatedWorkerStatus;
  readonly capabilities?: WorkerCapabilities;
  readonly hostProperties?: HostPropertiesRequest;
};

export const GetJobEntityError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        jobDetails: JobDetailsError,
      }).annotate({ title: "jobDetails" }),
      Schema_Struct({
        jobAttachmentDetails: JobAttachmentDetailsError,
      }).annotate({ title: "jobAttachmentDetails" }),
      Schema_Struct({
        stepDetails: StepDetailsError,
      }).annotate({ title: "stepDetails" }),
      Schema_Struct({
        environmentDetails: EnvironmentDetailsError,
      }).annotate({ title: "environmentDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GetJobEntityError" }),
);

export type GetJobEntityError =
  | {
      readonly jobDetails: JobDetailsError;
    }
  | {
      readonly jobAttachmentDetails: JobAttachmentDetailsError;
    }
  | {
      readonly stepDetails: StepDetailsError;
    }
  | {
      readonly environmentDetails: EnvironmentDetailsError;
    };

export const Attachments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    manifests: Schema_Array(ManifestProperties).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    fileSystem: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<JobAttachmentsFileSystem> =>
            JobAttachmentsFileSystem,
        ).annotate({ default: "COPIED" }),
      ),
    ),
  }).annotate({ identifier: "Attachments" }),
);

export type Attachments = {
  readonly manifests: ReadonlyArray<ManifestProperties>;
  readonly fileSystem?: JobAttachmentsFileSystem;
};

export const JobDetailsEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(schemaPattern_7),
    jobAttachmentSettings: Schema_optionalKey(
      optionalRestJsonMember(JobDetailsJobAttachmentSettings),
    ),
    jobRunAsUser: Schema_optionalKey(optionalRestJsonMember(JobRunAsUser)),
    logGroupName: Schema_String,
    queueRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(JobParameters)),
    schemaVersion: Schema_String,
    extensions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_35,
          ),
        ).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(32),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    pathMappingRules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PathMappingRule)),
    ),
  }).annotate({ identifier: "JobDetailsEntity" }),
);

export type JobDetailsEntity = {
  readonly jobId: typeof Schema_String.Type;
  readonly jobAttachmentSettings?: JobDetailsJobAttachmentSettings;
  readonly jobRunAsUser?: JobRunAsUser;
  readonly logGroupName: typeof Schema_String.Type;
  readonly queueRoleArn?: typeof Schema_String.Type;
  readonly parameters?: JobParameters;
  readonly schemaVersion: typeof Schema_String.Type;
  readonly extensions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly pathMappingRules?: ReadonlyArray<PathMappingRule>;
};

export const SearchSortExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        userJobsFirst: UserJobsFirst,
      }).annotate({ title: "userJobsFirst" }),
      Schema_Struct({
        fieldSort: FieldSortExpression,
      }).annotate({ title: "fieldSort" }),
      Schema_Struct({
        parameterSort: ParameterSortExpression,
      }).annotate({ title: "parameterSort" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SearchSortExpression" }),
);

export type SearchSortExpression =
  | {
      readonly userJobsFirst: UserJobsFirst;
    }
  | {
      readonly fieldSort: FieldSortExpression;
    }
  | {
      readonly parameterSort: ParameterSortExpression;
    };

export const UpdatedSessionActions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, UpdatedSessionActionInfo).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern_26)).annotate({
      identifier: "UpdatedSessionActions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type UpdatedSessionActions = Readonly<
  Record<typeof Schema_String.Type, UpdatedSessionActionInfo>
>;

export const CustomerManagedFleetConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      mode: AutoScalingMode,
      autoScalingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(CustomerManagedAutoScalingConfiguration),
      ),
      workerCapabilities: CustomerManagedWorkerCapabilities,
      storageProfileId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      tagPropagationMode: Schema_optionalKey(
        optionalRestJsonMember(TagPropagationMode),
      ),
    }).annotate({ identifier: "CustomerManagedFleetConfiguration" }),
  );

export type CustomerManagedFleetConfiguration = {
  readonly mode: AutoScalingMode;
  readonly autoScalingConfiguration?: CustomerManagedAutoScalingConfiguration;
  readonly workerCapabilities: CustomerManagedWorkerCapabilities;
  readonly storageProfileId?: typeof Schema_String.Type;
  readonly tagPropagationMode?: TagPropagationMode;
};

export const WeightedBalancedSchedulingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      priorityWeight: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 100 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      errorWeight: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: -10 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(-10000).annotate({
              expected: "a value greater than or equal to -10000",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      submissionTimeWeight: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 3 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      renderingTaskWeight: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: -100 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(-10000).annotate({
              expected: "a value greater than or equal to -10000",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      renderingTaskBuffer: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 1 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      maxPriorityOverride: Schema_optionalKey(
        optionalRestJsonMember(SchedulingMaxPriorityOverride),
      ),
      minPriorityOverride: Schema_optionalKey(
        optionalRestJsonMember(SchedulingMinPriorityOverride),
      ),
    }).annotate({ identifier: "WeightedBalancedSchedulingConfiguration" }),
  );

export type WeightedBalancedSchedulingConfiguration = {
  readonly priorityWeight?: typeof Schema_Number.Type;
  readonly errorWeight?: typeof Schema_Number.Type;
  readonly submissionTimeWeight?: typeof Schema_Number.Type;
  readonly renderingTaskWeight?: typeof Schema_Number.Type;
  readonly renderingTaskBuffer?: typeof Schema_Number.Type;
  readonly maxPriorityOverride?: SchedulingMaxPriorityOverride;
  readonly minPriorityOverride?: SchedulingMinPriorityOverride;
};

export const StepParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    type: StepParameterType,
    chunks: Schema_optionalKey(optionalRestJsonMember(StepParameterChunks)),
  }).annotate({ identifier: "StepParameter" }),
);

export type StepParameter = {
  readonly name: typeof Schema_String.Type;
  readonly type: StepParameterType;
  readonly chunks?: StepParameterChunks;
};

export const SearchFilterExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        dateTimeFilter: DateTimeFilterExpression,
      }).annotate({ title: "dateTimeFilter" }),
      Schema_Struct({
        parameterFilter: ParameterFilterExpression,
      }).annotate({ title: "parameterFilter" }),
      Schema_Struct({
        searchTermFilter: SearchTermFilterExpression,
      }).annotate({ title: "searchTermFilter" }),
      Schema_Struct({
        stringFilter: StringFilterExpression,
      }).annotate({ title: "stringFilter" }),
      Schema_Struct({
        stringListFilter: StringListFilterExpression,
      }).annotate({ title: "stringListFilter" }),
      Schema_Struct({
        groupFilter: Schema_suspend(
          (): Schema_Codec<SearchGroupedFilterExpressions> =>
            SearchGroupedFilterExpressions,
        ),
      }).annotate({ title: "groupFilter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SearchFilterExpression" }),
);

export type SearchFilterExpression =
  | {
      readonly dateTimeFilter: DateTimeFilterExpression;
    }
  | {
      readonly parameterFilter: ParameterFilterExpression;
    }
  | {
      readonly searchTermFilter: SearchTermFilterExpression;
    }
  | {
      readonly stringFilter: StringFilterExpression;
    }
  | {
      readonly stringListFilter: StringListFilterExpression;
    }
  | {
      readonly groupFilter: SearchGroupedFilterExpressions;
    };

export const AcceleratorCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    selections: Schema_Array(AcceleratorSelection),
    count: Schema_optionalKey(optionalRestJsonMember(AcceleratorCountRange)),
  }).annotate({ identifier: "AcceleratorCapabilities" }),
);

export type AcceleratorCapabilities = {
  readonly selections: ReadonlyArray<AcceleratorSelection>;
  readonly count?: AcceleratorCountRange;
};

export const ListMembershipsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      memberships: Schema_Array(MembershipSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type ListMembershipsResponseContent = {
  readonly memberships: ReadonlyArray<MembershipSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobs: Schema_Array(JobSearchSummary),
    nextItemOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    totalResults: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  }),
);

export type SearchJobsResponseContent = {
  readonly jobs: ReadonlyArray<JobSearchSummary>;
  readonly nextItemOffset?: typeof Schema_Number.Type;
  readonly totalResults: typeof Schema_Number.Type;
};

export const SearchWorkersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workers: Schema_Array(WorkerSearchSummary),
      nextItemOffset: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      totalResults: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    }),
);

export type SearchWorkersResponseContent = {
  readonly workers: ReadonlyArray<WorkerSearchSummary>;
  readonly nextItemOffset?: typeof Schema_Number.Type;
  readonly totalResults: typeof Schema_Number.Type;
};

export const BatchGetSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessions: Schema_Array(BatchGetSessionItem),
      errors: Schema_Array(BatchGetSessionError),
    }),
);

export type BatchGetSessionResponseContent = {
  readonly sessions: ReadonlyArray<BatchGetSessionItem>;
  readonly errors: ReadonlyArray<BatchGetSessionError>;
};

export const BatchGetWorkerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workers: Schema_Array(BatchGetWorkerItem),
      errors: Schema_Array(BatchGetWorkerError),
    }),
);

export type BatchGetWorkerResponseContent = {
  readonly workers: ReadonlyArray<BatchGetWorkerItem>;
  readonly errors: ReadonlyArray<BatchGetWorkerError>;
};

export const ListWorkersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workers: Schema_Array(WorkerSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
  }),
);

export type ListWorkersResponseContent = {
  readonly workers: ReadonlyArray<WorkerSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchGetTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tasks: Schema_Array(BatchGetTaskItem),
      errors: Schema_Array(BatchGetTaskError),
    }),
);

export type BatchGetTaskResponseContent = {
  readonly tasks: ReadonlyArray<BatchGetTaskItem>;
  readonly errors: ReadonlyArray<BatchGetTaskError>;
};

export const ListTasksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tasks: Schema_Array(TaskSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
  }),
);

export type ListTasksResponseContent = {
  readonly tasks: ReadonlyArray<TaskSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchTasksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tasks: Schema_Array(TaskSearchSummary),
    nextItemOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    totalResults: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  }),
);

export type SearchTasksResponseContent = {
  readonly tasks: ReadonlyArray<TaskSearchSummary>;
  readonly nextItemOffset?: typeof Schema_Number.Type;
  readonly totalResults: typeof Schema_Number.Type;
};

export const SessionActionDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        envEnter: EnvironmentEnterSessionActionDefinition,
      }).annotate({ title: "envEnter" }),
      Schema_Struct({
        envExit: EnvironmentExitSessionActionDefinition,
      }).annotate({ title: "envExit" }),
      Schema_Struct({
        taskRun: TaskRunSessionActionDefinition,
      }).annotate({ title: "taskRun" }),
      Schema_Struct({
        syncInputJobAttachments: SyncInputJobAttachmentsSessionActionDefinition,
      }).annotate({ title: "syncInputJobAttachments" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SessionActionDefinition" }),
);

export type SessionActionDefinition =
  | {
      readonly envEnter: EnvironmentEnterSessionActionDefinition;
    }
  | {
      readonly envExit: EnvironmentExitSessionActionDefinition;
    }
  | {
      readonly taskRun: TaskRunSessionActionDefinition;
    }
  | {
      readonly syncInputJobAttachments: SyncInputJobAttachmentsSessionActionDefinition;
    };

export const SessionActionDefinitionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          envEnter: EnvironmentEnterSessionActionDefinitionSummary,
        }).annotate({ title: "envEnter" }),
        Schema_Struct({
          envExit: EnvironmentExitSessionActionDefinitionSummary,
        }).annotate({ title: "envExit" }),
        Schema_Struct({
          taskRun: TaskRunSessionActionDefinitionSummary,
        }).annotate({ title: "taskRun" }),
        Schema_Struct({
          syncInputJobAttachments:
            SyncInputJobAttachmentsSessionActionDefinitionSummary,
        }).annotate({ title: "syncInputJobAttachments" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "SessionActionDefinitionSummary" }),
);

export type SessionActionDefinitionSummary =
  | {
      readonly envEnter: EnvironmentEnterSessionActionDefinitionSummary;
    }
  | {
      readonly envExit: EnvironmentExitSessionActionDefinitionSummary;
    }
  | {
      readonly taskRun: TaskRunSessionActionDefinitionSummary;
    }
  | {
      readonly syncInputJobAttachments: SyncInputJobAttachmentsSessionActionDefinitionSummary;
    };

export const AssignedSessionActionDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          envEnter: AssignedEnvironmentEnterSessionActionDefinition,
        }).annotate({ title: "envEnter" }),
        Schema_Struct({
          envExit: AssignedEnvironmentExitSessionActionDefinition,
        }).annotate({ title: "envExit" }),
        Schema_Struct({
          taskRun: AssignedTaskRunSessionActionDefinition,
        }).annotate({ title: "taskRun" }),
        Schema_Struct({
          syncInputJobAttachments:
            AssignedSyncInputJobAttachmentsSessionActionDefinition,
        }).annotate({ title: "syncInputJobAttachments" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AssignedSessionActionDefinition" }),
);

export type AssignedSessionActionDefinition =
  | {
      readonly envEnter: AssignedEnvironmentEnterSessionActionDefinition;
    }
  | {
      readonly envExit: AssignedEnvironmentExitSessionActionDefinition;
    }
  | {
      readonly taskRun: AssignedTaskRunSessionActionDefinition;
    }
  | {
      readonly syncInputJobAttachments: AssignedSyncInputJobAttachmentsSessionActionDefinition;
    };

export const CreateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    template: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000000),
        ),
      ),
    ),
    templateType: Schema_optionalKey(optionalRestJsonMember(JobTemplateType)),
    priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(JobParameters)),
    attachments: Schema_optionalKey(optionalRestJsonMember(Attachments)),
    storageProfileId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    targetTaskRunStatus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<CreateJobTargetTaskRunStatus> =>
            CreateJobTargetTaskRunStatus,
        ).annotate({ default: "READY" }),
      ),
    ),
    maxFailedTasksCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    maxRetriesPerTask: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 5 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    maxWorkerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    sourceJobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    nameOverride: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    descriptionOverride: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateJobRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly template?: typeof Schema_String.Type;
  readonly templateType?: JobTemplateType;
  readonly priority: typeof Schema_Number.Type;
  readonly parameters?: JobParameters;
  readonly attachments?: Attachments;
  readonly storageProfileId?: typeof Schema_String.Type;
  readonly targetTaskRunStatus?: CreateJobTargetTaskRunStatus;
  readonly maxFailedTasksCount?: typeof Schema_Number.Type;
  readonly maxRetriesPerTask?: typeof Schema_Number.Type;
  readonly maxWorkerCount?: typeof Schema_Number.Type;
  readonly sourceJobId?: typeof Schema_String.Type;
  readonly nameOverride?: typeof Schema_String.Type;
  readonly descriptionOverride?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const GetJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(schemaPattern_7),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    lifecycleStatus: JobLifecycleStatus,
    lifecycleStatusMessage: Schema_String,
    priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    taskRunStatus: Schema_optionalKey(optionalRestJsonMember(TaskRunStatus)),
    targetTaskRunStatus: Schema_optionalKey(
      optionalRestJsonMember(JobTargetTaskRunStatus),
    ),
    taskRunStatusCounts: Schema_optionalKey(
      optionalRestJsonMember(TaskRunStatusCounts),
    ),
    taskFailureRetryCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    storageProfileId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    maxFailedTasksCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    maxRetriesPerTask: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(JobParameters)),
    attachments: Schema_optionalKey(optionalRestJsonMember(Attachments)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    maxWorkerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    sourceJobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
  }),
);

export type GetJobResponseContent = {
  readonly jobId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly lifecycleStatus: JobLifecycleStatus;
  readonly lifecycleStatusMessage: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly taskRunStatus?: TaskRunStatus;
  readonly targetTaskRunStatus?: JobTargetTaskRunStatus;
  readonly taskRunStatusCounts?: TaskRunStatusCounts;
  readonly taskFailureRetryCount?: typeof Schema_Number.Type;
  readonly storageProfileId?: typeof Schema_String.Type;
  readonly maxFailedTasksCount?: typeof Schema_Number.Type;
  readonly maxRetriesPerTask?: typeof Schema_Number.Type;
  readonly parameters?: JobParameters;
  readonly attachments?: Attachments;
  readonly description?: typeof Schema_String.Type;
  readonly maxWorkerCount?: typeof Schema_Number.Type;
  readonly sourceJobId?: typeof Schema_String.Type;
};

export const BatchGetJobItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    lifecycleStatus: JobLifecycleStatus,
    lifecycleStatusMessage: Schema_String,
    priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    taskRunStatus: Schema_optionalKey(optionalRestJsonMember(TaskRunStatus)),
    targetTaskRunStatus: Schema_optionalKey(
      optionalRestJsonMember(JobTargetTaskRunStatus),
    ),
    taskRunStatusCounts: Schema_optionalKey(
      optionalRestJsonMember(TaskRunStatusCounts),
    ),
    taskFailureRetryCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    storageProfileId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    maxFailedTasksCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    maxRetriesPerTask: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(JobParameters)),
    attachments: Schema_optionalKey(optionalRestJsonMember(Attachments)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    maxWorkerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    sourceJobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
  }).annotate({ identifier: "BatchGetJobItem" }),
);

export type BatchGetJobItem = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly lifecycleStatus: JobLifecycleStatus;
  readonly lifecycleStatusMessage: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly taskRunStatus?: TaskRunStatus;
  readonly targetTaskRunStatus?: JobTargetTaskRunStatus;
  readonly taskRunStatusCounts?: TaskRunStatusCounts;
  readonly taskFailureRetryCount?: typeof Schema_Number.Type;
  readonly storageProfileId?: typeof Schema_String.Type;
  readonly maxFailedTasksCount?: typeof Schema_Number.Type;
  readonly maxRetriesPerTask?: typeof Schema_Number.Type;
  readonly parameters?: JobParameters;
  readonly attachments?: Attachments;
  readonly description?: typeof Schema_String.Type;
  readonly maxWorkerCount?: typeof Schema_Number.Type;
  readonly sourceJobId?: typeof Schema_String.Type;
};

export const JobAttachmentDetailsEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(schemaPattern_7),
    attachments: Attachments,
  }).annotate({ identifier: "JobAttachmentDetailsEntity" }),
);

export type JobAttachmentDetailsEntity = {
  readonly jobId: typeof Schema_String.Type;
  readonly attachments: Attachments;
};

export const UpdateWorkerScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      farmId: Schema_String.check(schemaPattern),
      fleetId: Schema_String.check(schemaPattern_5),
      workerId: Schema_String.check(schemaPattern_8),
      updatedSessionActions: Schema_optionalKey(
        optionalRestJsonMember(UpdatedSessionActions),
      ),
    }),
);

export type UpdateWorkerScheduleRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly workerId: typeof Schema_String.Type;
  readonly updatedSessionActions?: UpdatedSessionActions;
};

export const SchedulingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        priorityFifo: PriorityFifoSchedulingConfiguration,
      }).annotate({ title: "priorityFifo" }),
      Schema_Struct({
        priorityBalanced: PriorityBalancedSchedulingConfiguration,
      }).annotate({ title: "priorityBalanced" }),
      Schema_Struct({
        weightedBalanced: WeightedBalancedSchedulingConfiguration,
      }).annotate({ title: "weightedBalanced" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SchedulingConfiguration" }),
);

export type SchedulingConfiguration =
  | {
      readonly priorityFifo: PriorityFifoSchedulingConfiguration;
    }
  | {
      readonly priorityBalanced: PriorityBalancedSchedulingConfiguration;
    }
  | {
      readonly weightedBalanced: WeightedBalancedSchedulingConfiguration;
    };

export const ParameterSpace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    parameters: Schema_Array(StepParameter),
    combination: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1280),
        ),
      ),
    ),
  }).annotate({ identifier: "ParameterSpace" }),
);

export type ParameterSpace = {
  readonly parameters: ReadonlyArray<StepParameter>;
  readonly combination?: typeof Schema_String.Type;
};

export const SearchGroupedFilterExpressions: Schema_Codec<SearchGroupedFilterExpressions> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filters: Schema_Array(SearchFilterExpression).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
      operator: LogicalOperator,
    }).annotate({ identifier: "SearchGroupedFilterExpressions" }),
  );

export type SearchGroupedFilterExpressions = {
  readonly filters: ReadonlyArray<SearchFilterExpression>;
  readonly operator: LogicalOperator;
};

export const ServiceManagedEc2InstanceCapabilities =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      vCpuCount: VCpuCountRange,
      memoryMiB: MemoryMiBRange,
      osFamily: ServiceManagedFleetOperatingSystemFamily,
      cpuArchitectureType: CpuArchitectureType,
      rootEbsVolume: Schema_optionalKey(optionalRestJsonMember(Ec2EbsVolume)),
      acceleratorCapabilities: Schema_optionalKey(
        optionalRestJsonMember(AcceleratorCapabilities),
      ),
      allowedInstanceTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
      excludedInstanceTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
      customAmounts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FleetAmountCapability).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(15),
          ),
        ),
      ),
      customAttributes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FleetAttributeCapability).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(15),
          ),
        ),
      ),
      softwareAddOns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FleetSoftwareAddOn).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ServiceManagedEc2InstanceCapabilities" }),
  );

export type ServiceManagedEc2InstanceCapabilities = {
  readonly vCpuCount: VCpuCountRange;
  readonly memoryMiB: MemoryMiBRange;
  readonly osFamily: ServiceManagedFleetOperatingSystemFamily;
  readonly cpuArchitectureType: CpuArchitectureType;
  readonly rootEbsVolume?: Ec2EbsVolume;
  readonly acceleratorCapabilities?: AcceleratorCapabilities;
  readonly allowedInstanceTypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly excludedInstanceTypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly customAmounts?: ReadonlyArray<FleetAmountCapability>;
  readonly customAttributes?: ReadonlyArray<FleetAttributeCapability>;
  readonly softwareAddOns?: ReadonlyArray<FleetSoftwareAddOn>;
};

export const GetSessionActionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessionActionId: Schema_String.check(schemaPattern_26),
      status: SessionActionStatus,
      startedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      workerUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      progressPercent: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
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
      manifests: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TaskRunManifestPropertiesResponse)),
      ),
      sessionId: Schema_String.check(schemaPattern_25),
      processExitCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(-2147483648).annotate({
              expected: "a value greater than or equal to -2147483648",
            }),
            Schema_isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      progressMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      acquiredLimits: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AcquiredLimit).check(
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      definition: SessionActionDefinition,
    }),
);

export type GetSessionActionResponseContent = {
  readonly sessionActionId: typeof Schema_String.Type;
  readonly status: SessionActionStatus;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly workerUpdatedAt?: typeof Schema_String.Type;
  readonly progressPercent?: typeof Schema_Number.Type;
  readonly manifests?: ReadonlyArray<TaskRunManifestPropertiesResponse>;
  readonly sessionId: typeof Schema_String.Type;
  readonly processExitCode?: typeof Schema_Number.Type;
  readonly progressMessage?: typeof Schema_String.Type;
  readonly acquiredLimits?: ReadonlyArray<AcquiredLimit>;
  readonly definition: SessionActionDefinition;
};

export const BatchGetSessionActionItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    sessionActionId: Schema_String.check(schemaPattern_26),
    status: SessionActionStatus,
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    workerUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    progressPercent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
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
    manifests: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TaskRunManifestPropertiesResponse)),
    ),
    sessionId: Schema_String.check(schemaPattern_25),
    processExitCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    progressMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    acquiredLimits: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AcquiredLimit).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    definition: SessionActionDefinition,
  }).annotate({ identifier: "BatchGetSessionActionItem" }),
);

export type BatchGetSessionActionItem = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly sessionActionId: typeof Schema_String.Type;
  readonly status: SessionActionStatus;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly workerUpdatedAt?: typeof Schema_String.Type;
  readonly progressPercent?: typeof Schema_Number.Type;
  readonly manifests?: ReadonlyArray<TaskRunManifestPropertiesResponse>;
  readonly sessionId: typeof Schema_String.Type;
  readonly processExitCode?: typeof Schema_Number.Type;
  readonly progressMessage?: typeof Schema_String.Type;
  readonly acquiredLimits?: ReadonlyArray<AcquiredLimit>;
  readonly definition: SessionActionDefinition;
};

export const SessionActionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionActionId: Schema_String.check(schemaPattern_26),
    status: SessionActionStatus,
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    workerUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    progressPercent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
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
    manifests: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TaskRunManifestPropertiesResponse)),
    ),
    definition: SessionActionDefinitionSummary,
  }).annotate({ identifier: "SessionActionSummary" }),
);

export type SessionActionSummary = {
  readonly sessionActionId: typeof Schema_String.Type;
  readonly status: SessionActionStatus;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly workerUpdatedAt?: typeof Schema_String.Type;
  readonly progressPercent?: typeof Schema_Number.Type;
  readonly manifests?: ReadonlyArray<TaskRunManifestPropertiesResponse>;
  readonly definition: SessionActionDefinitionSummary;
};

export const AssignedSessionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionActionId: Schema_String.check(schemaPattern_26),
    definition: AssignedSessionActionDefinition,
  }).annotate({ identifier: "AssignedSessionAction" }),
);

export type AssignedSessionAction = {
  readonly sessionActionId: typeof Schema_String.Type;
  readonly definition: AssignedSessionActionDefinition;
};

export const BatchGetJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobs: Schema_Array(BatchGetJobItem),
    errors: Schema_Array(BatchGetJobError),
  }),
);

export type BatchGetJobResponseContent = {
  readonly jobs: ReadonlyArray<BatchGetJobItem>;
  readonly errors: ReadonlyArray<BatchGetJobError>;
};

export const JobEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        jobDetails: JobDetailsEntity,
      }).annotate({ title: "jobDetails" }),
      Schema_Struct({
        jobAttachmentDetails: JobAttachmentDetailsEntity,
      }).annotate({ title: "jobAttachmentDetails" }),
      Schema_Struct({
        stepDetails: StepDetailsEntity,
      }).annotate({ title: "stepDetails" }),
      Schema_Struct({
        environmentDetails: EnvironmentDetailsEntity,
      }).annotate({ title: "environmentDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "JobEntity" }),
);

export type JobEntity =
  | {
      readonly jobDetails: JobDetailsEntity;
    }
  | {
      readonly jobAttachmentDetails: JobAttachmentDetailsEntity;
    }
  | {
      readonly stepDetails: StepDetailsEntity;
    }
  | {
      readonly environmentDetails: EnvironmentDetailsEntity;
    };

export const CreateQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password", default: "" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    defaultBudgetAction: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<DefaultQueueBudgetAction> =>
            DefaultQueueBudgetAction,
        ).annotate({ default: "NONE" }),
      ),
    ),
    jobAttachmentSettings: Schema_optionalKey(
      optionalRestJsonMember(JobAttachmentSettings),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    jobRunAsUser: Schema_optionalKey(optionalRestJsonMember(JobRunAsUser)),
    requiredFileSystemLocationNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_21,
          ),
        ).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    allowedStorageProfileIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_12)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    schedulingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SchedulingConfiguration),
    ),
  }),
);

export type CreateQueueRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly defaultBudgetAction?: DefaultQueueBudgetAction;
  readonly jobAttachmentSettings?: JobAttachmentSettings;
  readonly roleArn?: typeof Schema_String.Type;
  readonly jobRunAsUser?: JobRunAsUser;
  readonly requiredFileSystemLocationNames?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly allowedStorageProfileIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: Tags;
  readonly schedulingConfiguration?: SchedulingConfiguration;
};

export const GetQueueResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    status: QueueStatus,
    defaultBudgetAction: DefaultQueueBudgetAction,
    blockedReason: Schema_optionalKey(
      optionalRestJsonMember(QueueBlockedReason),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    jobAttachmentSettings: Schema_optionalKey(
      optionalRestJsonMember(JobAttachmentSettings),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    requiredFileSystemLocationNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_21,
          ),
        ).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    allowedStorageProfileIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_12)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    jobRunAsUser: Schema_optionalKey(optionalRestJsonMember(JobRunAsUser)),
    schedulingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SchedulingConfiguration),
    ),
  }),
);

export type GetQueueResponseContent = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly status: QueueStatus;
  readonly defaultBudgetAction: DefaultQueueBudgetAction;
  readonly blockedReason?: QueueBlockedReason;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly jobAttachmentSettings?: JobAttachmentSettings;
  readonly roleArn?: typeof Schema_String.Type;
  readonly requiredFileSystemLocationNames?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly allowedStorageProfileIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly jobRunAsUser?: JobRunAsUser;
  readonly schedulingConfiguration?: SchedulingConfiguration;
};

export const UpdateQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    defaultBudgetAction: Schema_optionalKey(
      optionalRestJsonMember(DefaultQueueBudgetAction),
    ),
    jobAttachmentSettings: Schema_optionalKey(
      optionalRestJsonMember(JobAttachmentSettings),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    jobRunAsUser: Schema_optionalKey(optionalRestJsonMember(JobRunAsUser)),
    requiredFileSystemLocationNamesToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_21,
          ),
        ).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    requiredFileSystemLocationNamesToRemove: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_21,
          ),
        ).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    allowedStorageProfileIdsToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_12)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    allowedStorageProfileIdsToRemove: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_12)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    schedulingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SchedulingConfiguration),
    ),
  }),
);

export type UpdateQueueRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly defaultBudgetAction?: DefaultQueueBudgetAction;
  readonly jobAttachmentSettings?: JobAttachmentSettings;
  readonly roleArn?: typeof Schema_String.Type;
  readonly jobRunAsUser?: JobRunAsUser;
  readonly requiredFileSystemLocationNamesToAdd?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly requiredFileSystemLocationNamesToRemove?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly allowedStorageProfileIdsToAdd?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly allowedStorageProfileIdsToRemove?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly schedulingConfiguration?: SchedulingConfiguration;
};

export const GetStepResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stepId: Schema_String.check(schemaPattern_28),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    lifecycleStatus: StepLifecycleStatus,
    lifecycleStatusMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    taskRunStatus: TaskRunStatus,
    taskRunStatusCounts: TaskRunStatusCounts,
    taskFailureRetryCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    targetTaskRunStatus: Schema_optionalKey(
      optionalRestJsonMember(StepTargetTaskRunStatus),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    dependencyCounts: Schema_optionalKey(
      optionalRestJsonMember(DependencyCounts),
    ),
    requiredCapabilities: Schema_optionalKey(
      optionalRestJsonMember(StepRequiredCapabilities),
    ),
    parameterSpace: Schema_optionalKey(optionalRestJsonMember(ParameterSpace)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type GetStepResponseContent = {
  readonly stepId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly lifecycleStatus: StepLifecycleStatus;
  readonly lifecycleStatusMessage?: typeof Schema_String.Type;
  readonly taskRunStatus: TaskRunStatus;
  readonly taskRunStatusCounts: TaskRunStatusCounts;
  readonly taskFailureRetryCount?: typeof Schema_Number.Type;
  readonly targetTaskRunStatus?: StepTargetTaskRunStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly dependencyCounts?: DependencyCounts;
  readonly requiredCapabilities?: StepRequiredCapabilities;
  readonly parameterSpace?: ParameterSpace;
  readonly description?: typeof Schema_String.Type;
};

export const BatchGetStepItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    stepId: Schema_String.check(schemaPattern_28),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    lifecycleStatus: StepLifecycleStatus,
    lifecycleStatusMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    taskRunStatus: TaskRunStatus,
    taskRunStatusCounts: TaskRunStatusCounts,
    taskFailureRetryCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    targetTaskRunStatus: Schema_optionalKey(
      optionalRestJsonMember(StepTargetTaskRunStatus),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    dependencyCounts: Schema_optionalKey(
      optionalRestJsonMember(DependencyCounts),
    ),
    requiredCapabilities: Schema_optionalKey(
      optionalRestJsonMember(StepRequiredCapabilities),
    ),
    parameterSpace: Schema_optionalKey(optionalRestJsonMember(ParameterSpace)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "BatchGetStepItem" }),
);

export type BatchGetStepItem = {
  readonly farmId: typeof Schema_String.Type;
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly stepId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly lifecycleStatus: StepLifecycleStatus;
  readonly lifecycleStatusMessage?: typeof Schema_String.Type;
  readonly taskRunStatus: TaskRunStatus;
  readonly taskRunStatusCounts: TaskRunStatusCounts;
  readonly taskFailureRetryCount?: typeof Schema_Number.Type;
  readonly targetTaskRunStatus?: StepTargetTaskRunStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly dependencyCounts?: DependencyCounts;
  readonly requiredCapabilities?: StepRequiredCapabilities;
  readonly parameterSpace?: ParameterSpace;
  readonly description?: typeof Schema_String.Type;
};

export const StepSearchSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stepId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
    ),
    jobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    queueId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    lifecycleStatus: Schema_optionalKey(
      optionalRestJsonMember(StepLifecycleStatus),
    ),
    lifecycleStatusMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    taskRunStatus: Schema_optionalKey(optionalRestJsonMember(TaskRunStatus)),
    targetTaskRunStatus: Schema_optionalKey(
      optionalRestJsonMember(StepTargetTaskRunStatus),
    ),
    taskRunStatusCounts: Schema_optionalKey(
      optionalRestJsonMember(TaskRunStatusCounts),
    ),
    taskFailureRetryCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    parameterSpace: Schema_optionalKey(optionalRestJsonMember(ParameterSpace)),
  }).annotate({ identifier: "StepSearchSummary" }),
);

export type StepSearchSummary = {
  readonly stepId?: typeof Schema_String.Type;
  readonly jobId?: typeof Schema_String.Type;
  readonly queueId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly lifecycleStatus?: StepLifecycleStatus;
  readonly lifecycleStatusMessage?: typeof Schema_String.Type;
  readonly taskRunStatus?: TaskRunStatus;
  readonly targetTaskRunStatus?: StepTargetTaskRunStatus;
  readonly taskRunStatusCounts?: TaskRunStatusCounts;
  readonly taskFailureRetryCount?: typeof Schema_Number.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly parameterSpace?: ParameterSpace;
};

export const SearchJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    filterExpressions: Schema_optionalKey(
      optionalRestJsonMember(SearchGroupedFilterExpressions),
    ),
    sortExpressions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchSortExpression).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    itemOffset: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    pageSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    queueIds: Schema_Array(Schema_String.check(schemaPattern_6)).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type SearchJobsRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly filterExpressions?: SearchGroupedFilterExpressions;
  readonly sortExpressions?: ReadonlyArray<SearchSortExpression>;
  readonly itemOffset: typeof Schema_Number.Type;
  readonly pageSize?: typeof Schema_Number.Type;
  readonly queueIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const SearchStepsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    filterExpressions: Schema_optionalKey(
      optionalRestJsonMember(SearchGroupedFilterExpressions),
    ),
    sortExpressions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchSortExpression).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    itemOffset: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    pageSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    queueIds: Schema_Array(Schema_String.check(schemaPattern_6)).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    jobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
  }),
);

export type SearchStepsRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly filterExpressions?: SearchGroupedFilterExpressions;
  readonly sortExpressions?: ReadonlyArray<SearchSortExpression>;
  readonly itemOffset: typeof Schema_Number.Type;
  readonly pageSize?: typeof Schema_Number.Type;
  readonly queueIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly jobId?: typeof Schema_String.Type;
};

export const SearchTasksRequest = SearchStepsRequest;

export type SearchTasksRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly filterExpressions?: SearchGroupedFilterExpressions;
  readonly sortExpressions?: ReadonlyArray<SearchSortExpression>;
  readonly itemOffset: typeof Schema_Number.Type;
  readonly pageSize?: typeof Schema_Number.Type;
  readonly queueIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly jobId?: typeof Schema_String.Type;
};

export const SearchWorkersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    filterExpressions: Schema_optionalKey(
      optionalRestJsonMember(SearchGroupedFilterExpressions),
    ),
    sortExpressions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchSortExpression).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    itemOffset: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    pageSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    fleetIds: Schema_Array(Schema_String.check(schemaPattern_5)).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type SearchWorkersRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly filterExpressions?: SearchGroupedFilterExpressions;
  readonly sortExpressions?: ReadonlyArray<SearchSortExpression>;
  readonly itemOffset: typeof Schema_Number.Type;
  readonly pageSize?: typeof Schema_Number.Type;
  readonly fleetIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const ServiceManagedEc2FleetConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceCapabilities: ServiceManagedEc2InstanceCapabilities,
      instanceMarketOptions: ServiceManagedEc2InstanceMarketOptions,
      vpcConfiguration: Schema_optionalKey(
        optionalRestJsonMember(VpcConfiguration),
      ),
      storageProfileId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      persistentVolumeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PersistentVolumeConfiguration),
      ),
      autoScalingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ServiceManagedEc2AutoScalingConfiguration),
      ),
    }).annotate({ identifier: "ServiceManagedEc2FleetConfiguration" }),
  );

export type ServiceManagedEc2FleetConfiguration = {
  readonly instanceCapabilities: ServiceManagedEc2InstanceCapabilities;
  readonly instanceMarketOptions: ServiceManagedEc2InstanceMarketOptions;
  readonly vpcConfiguration?: VpcConfiguration;
  readonly storageProfileId?: typeof Schema_String.Type;
  readonly persistentVolumeConfiguration?: PersistentVolumeConfiguration;
  readonly autoScalingConfiguration?: ServiceManagedEc2AutoScalingConfiguration;
};

export const BatchGetSessionActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionActions: Schema_Array(BatchGetSessionActionItem),
      errors: Schema_Array(BatchGetSessionActionError),
    }),
  );

export type BatchGetSessionActionResponseContent = {
  readonly sessionActions: ReadonlyArray<BatchGetSessionActionItem>;
  readonly errors: ReadonlyArray<BatchGetSessionActionError>;
};

export const ListSessionActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionActions: Schema_Array(SessionActionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type ListSessionActionsResponseContent = {
  readonly sessionActions: ReadonlyArray<SessionActionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AssignedSession = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queueId: Schema_String.check(schemaPattern_6),
    jobId: Schema_String.check(schemaPattern_7),
    sessionActions: Schema_Array(AssignedSessionAction),
    logConfiguration: LogConfiguration,
    metadata: Schema_optionalKey(optionalRestJsonMember(SessionMetadata)),
  }).annotate({ identifier: "AssignedSession" }),
);

export type AssignedSession = {
  readonly queueId: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
  readonly sessionActions: ReadonlyArray<AssignedSessionAction>;
  readonly logConfiguration: LogConfiguration;
  readonly metadata?: SessionMetadata;
};

export const BatchGetJobEntityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entities: Schema_Array(JobEntity).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(25),
      ),
      errors: Schema_Array(GetJobEntityError),
    }),
  );

export type BatchGetJobEntityResponseContent = {
  readonly entities: ReadonlyArray<JobEntity>;
  readonly errors: ReadonlyArray<GetJobEntityError>;
};

export const BatchGetStepResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      steps: Schema_Array(BatchGetStepItem),
      errors: Schema_Array(BatchGetStepError),
    }),
);

export type BatchGetStepResponseContent = {
  readonly steps: ReadonlyArray<BatchGetStepItem>;
  readonly errors: ReadonlyArray<BatchGetStepError>;
};

export const SearchStepsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    steps: Schema_Array(StepSearchSummary),
    nextItemOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    totalResults: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  }),
);

export type SearchStepsResponseContent = {
  readonly steps: ReadonlyArray<StepSearchSummary>;
  readonly nextItemOffset?: typeof Schema_Number.Type;
  readonly totalResults: typeof Schema_Number.Type;
};

export const FleetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        customerManaged: CustomerManagedFleetConfiguration,
      }).annotate({ title: "customerManaged" }),
      Schema_Struct({
        serviceManagedEc2: ServiceManagedEc2FleetConfiguration,
      }).annotate({ title: "serviceManagedEc2" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FleetConfiguration" }),
);

export type FleetConfiguration =
  | {
      readonly customerManaged: CustomerManagedFleetConfiguration;
    }
  | {
      readonly serviceManagedEc2: ServiceManagedEc2FleetConfiguration;
    };

export const AssignedSessions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AssignedSession).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern_25)).annotate({
      identifier: "AssignedSessions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AssignedSessions = Readonly<
  Record<typeof Schema_String.Type, AssignedSession>
>;

export const CreateFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password", default: "" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    roleArn: Schema_String.check(schemaPattern_11),
    minWorkerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    maxWorkerCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    configuration: FleetConfiguration,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    hostConfiguration: Schema_optionalKey(
      optionalRestJsonMember(HostConfiguration),
    ),
  }),
);

export type CreateFleetRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly minWorkerCount?: typeof Schema_Number.Type;
  readonly maxWorkerCount: typeof Schema_Number.Type;
  readonly configuration: FleetConfiguration;
  readonly tags?: Tags;
  readonly hostConfiguration?: HostConfiguration;
};

export const GetFleetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fleetId: Schema_String.check(schemaPattern_5),
    farmId: Schema_String.check(schemaPattern),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    status: FleetStatus,
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    autoScalingStatus: Schema_optionalKey(
      optionalRestJsonMember(AutoScalingStatus),
    ),
    targetWorkerCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    workerCount: Schema_Number.check(Schema_isFinite()),
    minWorkerCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    maxWorkerCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    configuration: FleetConfiguration,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    hostConfiguration: Schema_optionalKey(
      optionalRestJsonMember(HostConfiguration),
    ),
    capabilities: Schema_optionalKey(optionalRestJsonMember(FleetCapabilities)),
    roleArn: Schema_String.check(schemaPattern_11),
  }),
);

export type GetFleetResponseContent = {
  readonly fleetId: typeof Schema_String.Type;
  readonly farmId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly status: FleetStatus;
  readonly statusMessage?: typeof Schema_String.Type;
  readonly autoScalingStatus?: AutoScalingStatus;
  readonly targetWorkerCount?: typeof Schema_Number.Type;
  readonly workerCount: typeof Schema_Number.Type;
  readonly minWorkerCount: typeof Schema_Number.Type;
  readonly maxWorkerCount: typeof Schema_Number.Type;
  readonly configuration: FleetConfiguration;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly hostConfiguration?: HostConfiguration;
  readonly capabilities?: FleetCapabilities;
  readonly roleArn: typeof Schema_String.Type;
};

export const UpdateFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    farmId: Schema_String.check(schemaPattern),
    fleetId: Schema_String.check(schemaPattern_5),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    minWorkerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    maxWorkerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(FleetConfiguration),
    ),
    hostConfiguration: Schema_optionalKey(
      optionalRestJsonMember(HostConfiguration),
    ),
  }),
);

export type UpdateFleetRequest = {
  readonly farmId: typeof Schema_String.Type;
  readonly fleetId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly minWorkerCount?: typeof Schema_Number.Type;
  readonly maxWorkerCount?: typeof Schema_Number.Type;
  readonly configuration?: FleetConfiguration;
  readonly hostConfiguration?: HostConfiguration;
};

export const FleetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fleetId: Schema_String.check(schemaPattern_5),
    farmId: Schema_String.check(schemaPattern),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    status: FleetStatus,
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    autoScalingStatus: Schema_optionalKey(
      optionalRestJsonMember(AutoScalingStatus),
    ),
    targetWorkerCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    workerCount: Schema_Number.check(Schema_isFinite()),
    minWorkerCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    maxWorkerCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    configuration: FleetConfiguration,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FleetSummary" }),
);

export type FleetSummary = {
  readonly fleetId: typeof Schema_String.Type;
  readonly farmId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly status: FleetStatus;
  readonly statusMessage?: typeof Schema_String.Type;
  readonly autoScalingStatus?: AutoScalingStatus;
  readonly targetWorkerCount?: typeof Schema_Number.Type;
  readonly workerCount: typeof Schema_Number.Type;
  readonly minWorkerCount: typeof Schema_Number.Type;
  readonly maxWorkerCount: typeof Schema_Number.Type;
  readonly configuration: FleetConfiguration;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const UpdateWorkerScheduleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assignedSessions: AssignedSessions,
      cancelSessionActions: CancelSessionActions,
      desiredWorkerStatus: Schema_optionalKey(
        optionalRestJsonMember(DesiredWorkerStatus),
      ),
      updateIntervalSeconds: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }),
  );

export type UpdateWorkerScheduleResponseContent = {
  readonly assignedSessions: AssignedSessions;
  readonly cancelSessionActions: CancelSessionActions;
  readonly desiredWorkerStatus?: DesiredWorkerStatus;
  readonly updateIntervalSeconds: typeof Schema_Number.Type;
};

export const ListFleetsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fleets: Schema_Array(FleetSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
  }),
);

export type ListFleetsResponseContent = {
  readonly fleets: ReadonlyArray<FleetSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

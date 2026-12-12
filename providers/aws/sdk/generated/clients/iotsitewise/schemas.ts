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
  Json as Schema_Json,
  Never as Schema_Never,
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
      "^(?!00000000-0000-0000-0000-000000000000)[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$|^externalId:[a-zA-Z0-9_][a-zA-Z_\\-0-9.:]*[a-zA-Z0-9_]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{36,64}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\u0000-\\u001F\\u007F]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!00000000-0000-0000-0000-000000000000)[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(0|([1-9]{1}\\d*))$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-cn|-us-gov)?:[a-zA-Z0-9-:\\/_\\.]+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9](?:[A-Za-z0-9 ._()\\-]*[A-Za-z0-9._()\\-])?$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]{36}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9]([a-z0-9-]*[a-z0-9])?$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_][a-zA-Z_\\-0-9.:]*[a-zA-Z0-9_]+$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w-]{43}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\*$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\p{L}\\p{N}\\p{Zs}._:/-]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _\\-#$*!@.]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _\\-#$*!@]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_\\-\\.\\+]+@[a-zA-Z0-9_\\-\\.\\+]+\\.[a-zA-Z]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn|-us-gov)?:[a-zA-Z0-9-:\\/_\\.\\+=,@]+$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(http|https):\\/\\/\\S+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]*$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(LATEST|ACTIVE)$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(LATEST|ACTIVE|[1-9]{1}\\d{0,9})$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]+(-[a-zA-Z0-9]+)*$", "u"),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^1m|15m|1h|1d$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z][a-z0-9_]*$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?![Aa][Ww][Ss]_)[a-zA-Z_][a-zA-Z0-9_]*$", "u"),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\$\\{[a-z][a-z0-9_]*\\}$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_-]+$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((\\d{12}\\.dkr\\.ecr\\.[a-z0-9-]+\\.[a-z.]+)|public\\.ecr\\.aws\\/[a-z][a-z0-9]+([._-][a-z0-9]+)*)\\/[a-z0-9]+((\\.||__|_|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.||__|_|-+)[a-z0-9]+)*)*(:[a-zA-Z0-9._-]+|@sha256:[a-f0-9]{64})?$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn|-us-gov)?:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((?!.*(^|\\/)\\.\\.?(\\/|$))(?!.*\\/\\/)[a-zA-Z0-9._-][a-zA-Z0-9._/-]*[a-zA-Z0-9._-]|[a-zA-Z0-9_-])$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn|-us-gov)?:s3:[a-z0-9-]*:\\d{12}:accesspoint[/:][a-zA-Z0-9._-]+$",
      "u",
    ),
  ),
);

export const AssociateAssetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
    hierarchyId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
    childAssetId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type AssociateAssetsRequest = {
  readonly assetId: typeof Schema_String.Type;
  readonly hierarchyId: typeof Schema_String.Type;
  readonly childAssetId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ResourceAlreadyExistsException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_String,
      resourceArn: Schema_String,
    }),
);

export type ResourceAlreadyExistsException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceArn: typeof Schema_String.Type;
};

export const AssociateTimeSeriesToAssetPropertyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      alias: Schema_String.check(Schema_isMinLength(1), schemaPattern_3),
      assetId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      propertyId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type AssociateTimeSeriesToAssetPropertyRequest = {
  readonly alias: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly propertyId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const BatchAssociateProjectAssetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      projectId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type BatchAssociateProjectAssetsRequest = {
  readonly projectId: typeof Schema_String.Type;
  readonly assetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const BatchDisassociateProjectAssetsRequest =
  BatchAssociateProjectAssetsRequest;

export type BatchDisassociateProjectAssetsRequest = {
  readonly projectId: typeof Schema_String.Type;
  readonly assetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ServiceUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
    }),
);

export type ServiceUnavailableException = {
  readonly message: typeof Schema_String.Type;
};

export const CancelEnrichmentJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    jobId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }),
);

export type CancelEnrichmentJobRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
};

export const CancelPipelineExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      pipelineName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      pipelineExecutionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      reason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
);

export type CancelPipelineExecutionRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly pipelineName: typeof Schema_String.Type;
  readonly pipelineExecutionId: typeof Schema_String.Type;
  readonly reason?: typeof Schema_String.Type;
};

export const CancelQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    queryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_8,
    ),
  }),
);

export type CancelQueryRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly queryId: typeof Schema_String.Type;
};

export const CreateAccessPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accessPolicyId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      accessPolicyArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
    }),
  );

export type CreateAccessPolicyResponseContent = {
  readonly accessPolicyId: typeof Schema_String.Type;
  readonly accessPolicyArn: typeof Schema_String.Type;
};

export const PreconditionFailedException = ResourceAlreadyExistsException;

export type PreconditionFailedException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceArn: typeof Schema_String.Type;
};

export const CreateDashboardResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dashboardId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      dashboardArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
    }),
);

export type CreateDashboardResponseContent = {
  readonly dashboardId: typeof Schema_String.Type;
  readonly dashboardArn: typeof Schema_String.Type;
};

export const CreateDatasetExportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_21,
      ),
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
    }),
  );

export type CreateDatasetExportJobResponseContent = {
  readonly jobId: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
};

export const CreateGatewayResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      gatewayArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
    }),
);

export type CreateGatewayResponseContent = {
  readonly gatewayId: typeof Schema_String.Type;
  readonly gatewayArn: typeof Schema_String.Type;
};

export const CreateProjectResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      projectId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      projectArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
    }),
);

export type CreateProjectResponseContent = {
  readonly projectId: typeof Schema_String.Type;
  readonly projectArn: typeof Schema_String.Type;
};

export const DeleteAccessPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessPolicyId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteAccessPolicyRequest = {
  readonly accessPolicyId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_11,
    ),
  }),
);

export type DeleteApplicationRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const DeleteAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteAssetRequest = {
  readonly assetId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteAssetModelInterfaceRelationshipRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      interfaceAssetModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DeleteAssetModelInterfaceRelationshipRequest = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly interfaceAssetModelId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteComputationModelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      computationModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeleteComputationModelRequest = {
  readonly computationModelId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dashboardId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteDashboardRequest = {
  readonly dashboardId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    workspaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteDatasetRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly workspaceName?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }),
);

export type DeleteGatewayRequest = {
  readonly gatewayId: typeof Schema_String.Type;
};

export const DeletePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    pipelineName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
  }),
);

export type DeletePipelineRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly pipelineName: typeof Schema_String.Type;
};

export const DeletePortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeletePortalRequest = {
  readonly portalId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    projectId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteProjectRequest = {
  readonly projectId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    taskName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
  }),
);

export type DeleteTaskRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly taskName: typeof Schema_String.Type;
};

export const DeleteTimeSeriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_3),
      ),
    ),
    assetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(13),
          Schema_isMaxCodePoints(139),
          schemaPattern,
        ),
      ),
    ),
    propertyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(13),
          Schema_isMaxCodePoints(139),
          schemaPattern,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    workspaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type DeleteTimeSeriesRequest = {
  readonly alias?: typeof Schema_String.Type;
  readonly assetId?: typeof Schema_String.Type;
  readonly propertyId?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly workspaceName?: typeof Schema_String.Type;
};

export const DeleteWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteWorkspaceRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DescribeAccessPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accessPolicyId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
    }),
);

export type DescribeAccessPolicyRequest = {
  readonly accessPolicyId: typeof Schema_String.Type;
};

export const DescribeActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }),
);

export type DescribeActionRequest = {
  readonly actionId: typeof Schema_String.Type;
};

export const DescribeApplicationRequest = DeleteApplicationRequest;

export type DescribeApplicationRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const DescribeAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
    excludeProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DescribeAssetRequest = {
  readonly assetId: typeof Schema_String.Type;
  readonly excludeProperties?: typeof Schema_Boolean.Type;
};

export const DescribeAssetCompositeModelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      assetCompositeModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
    }),
  );

export type DescribeAssetCompositeModelRequest = {
  readonly assetId: typeof Schema_String.Type;
  readonly assetCompositeModelId: typeof Schema_String.Type;
};

export const DescribeAssetModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetModelId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
    excludeProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    assetModelVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
  }),
);

export type DescribeAssetModelRequest = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly excludeProperties?: typeof Schema_Boolean.Type;
  readonly assetModelVersion?: typeof Schema_String.Type;
};

export const DescribeAssetModelCompositeModelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      assetModelCompositeModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      assetModelVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
      ),
    }),
  );

export type DescribeAssetModelCompositeModelRequest = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly assetModelCompositeModelId: typeof Schema_String.Type;
  readonly assetModelVersion?: typeof Schema_String.Type;
};

export const DescribeAssetModelInterfaceRelationshipRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      interfaceAssetModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
    }),
  );

export type DescribeAssetModelInterfaceRelationshipRequest = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly interfaceAssetModelId: typeof Schema_String.Type;
};

export const DescribeAssetPropertyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assetId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      propertyId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
    }),
);

export type DescribeAssetPropertyRequest = {
  readonly assetId: typeof Schema_String.Type;
  readonly propertyId: typeof Schema_String.Type;
};

export const DescribeBulkImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      workspaceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type DescribeBulkImportJobRequest = {
  readonly jobId: typeof Schema_String.Type;
  readonly workspaceName?: typeof Schema_String.Type;
};

export const DescribeComputationModelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      computationModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      computationModelVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
      ),
    }),
);

export type DescribeComputationModelRequest = {
  readonly computationModelId: typeof Schema_String.Type;
  readonly computationModelVersion?: typeof Schema_String.Type;
};

export const DescribeDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dashboardId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }),
);

export type DescribeDashboardRequest = {
  readonly dashboardId: typeof Schema_String.Type;
};

export const DescribeDashboardResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dashboardId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      dashboardArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      dashboardName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      projectId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      dashboardDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      dashboardDefinition: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(204800),
        schemaPattern_19,
      ),
      dashboardCreationDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      dashboardLastUpdateDate: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
    }),
  );

export type DescribeDashboardResponseContent = {
  readonly dashboardId: typeof Schema_String.Type;
  readonly dashboardArn: typeof Schema_String.Type;
  readonly dashboardName: typeof Schema_String.Type;
  readonly projectId: typeof Schema_String.Type;
  readonly dashboardDescription?: typeof Schema_String.Type;
  readonly dashboardDefinition: typeof Schema_String.Type;
  readonly dashboardCreationDate: typeof Schema_Number.Type;
  readonly dashboardLastUpdateDate: typeof Schema_Number.Type;
};

export const DescribeDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    workspaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    datasetVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type DescribeDatasetRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly workspaceName?: typeof Schema_String.Type;
  readonly datasetVersion?: typeof Schema_String.Type;
};

export const DescribeDatasetExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      jobId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_21,
      ),
    }),
);

export type DescribeDatasetExportJobRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
};

export const DescribeDefaultEncryptionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type DescribeDefaultEncryptionConfigurationRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const DescribeEnrichmentJobRequest = CancelEnrichmentJobRequest;

export type DescribeEnrichmentJobRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly jobId: typeof Schema_String.Type;
};

export const DescribeExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }),
);

export type DescribeExecutionRequest = {
  readonly executionId: typeof Schema_String.Type;
};

export const DescribeGatewayRequest = DeleteGatewayRequest;

export type DescribeGatewayRequest = {
  readonly gatewayId: typeof Schema_String.Type;
};

export const DescribeGatewayCapabilityConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      capabilityNamespace: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_29,
      ),
    }),
  );

export type DescribeGatewayCapabilityConfigurationRequest = {
  readonly gatewayId: typeof Schema_String.Type;
  readonly capabilityNamespace: typeof Schema_String.Type;
};

export const DescribeLoggingOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type DescribeLoggingOptionsRequest = {
  readonly workspaceName?: typeof Schema_String.Type;
};

export const DescribePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    pipelineName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    pipelineVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type DescribePipelineRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly pipelineName: typeof Schema_String.Type;
  readonly pipelineVersion?: typeof Schema_String.Type;
};

export const DescribePipelineExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      pipelineName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      pipelineExecutionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 50 }).check(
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

export type DescribePipelineExecutionRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly pipelineName: typeof Schema_String.Type;
  readonly pipelineExecutionId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const DescribePortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }),
);

export type DescribePortalRequest = {
  readonly portalId: typeof Schema_String.Type;
};

export const DescribeProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    projectId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }),
);

export type DescribeProjectRequest = {
  readonly projectId: typeof Schema_String.Type;
};

export const DescribeProjectResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      projectId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      projectArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      projectName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      portalId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      projectDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      projectCreationDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      projectLastUpdateDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type DescribeProjectResponseContent = {
  readonly projectId: typeof Schema_String.Type;
  readonly projectArn: typeof Schema_String.Type;
  readonly projectName: typeof Schema_String.Type;
  readonly portalId: typeof Schema_String.Type;
  readonly projectDescription?: typeof Schema_String.Type;
  readonly projectCreationDate: typeof Schema_Number.Type;
  readonly projectLastUpdateDate: typeof Schema_Number.Type;
};

export const DescribeQueryRequest = CancelQueryRequest;

export type DescribeQueryRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly queryId: typeof Schema_String.Type;
};

export const DescribeSearchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    searchId: Schema_String.check(
      Schema_isMinCodePoints(23),
      Schema_isMaxCodePoints(36),
      schemaPattern_30,
    ),
  }),
);

export type DescribeSearchRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly searchId: typeof Schema_String.Type;
};

export const DescribeStorageConfigurationRequest =
  DescribeDefaultEncryptionConfigurationRequest;

export type DescribeStorageConfigurationRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const DescribeTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    taskName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    taskVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type DescribeTaskRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly taskName: typeof Schema_String.Type;
  readonly taskVersion?: typeof Schema_String.Type;
};

export const DescribeTimeSeriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_3),
      ),
    ),
    assetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(13),
          Schema_isMaxCodePoints(139),
          schemaPattern,
        ),
      ),
    ),
    propertyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(13),
          Schema_isMaxCodePoints(139),
          schemaPattern,
        ),
      ),
    ),
    workspaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type DescribeTimeSeriesRequest = {
  readonly alias?: typeof Schema_String.Type;
  readonly assetId?: typeof Schema_String.Type;
  readonly propertyId?: typeof Schema_String.Type;
  readonly workspaceName?: typeof Schema_String.Type;
};

export const DescribeWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
  }),
);

export type DescribeWorkspaceRequest = {
  readonly workspaceName: typeof Schema_String.Type;
};

export const DisassociateAssetsRequest = AssociateAssetsRequest;

export type DisassociateAssetsRequest = {
  readonly assetId: typeof Schema_String.Type;
  readonly hierarchyId: typeof Schema_String.Type;
  readonly childAssetId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DisassociateTimeSeriesFromAssetPropertyRequest =
  AssociateTimeSeriesToAssetPropertyRequest;

export type DisassociateTimeSeriesFromAssetPropertyRequest = {
  readonly alias: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly propertyId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ExecuteActionResponseContent = DescribeActionRequest;

export type ExecuteActionResponseContent = {
  readonly actionId: typeof Schema_String.Type;
};

export const ExecuteQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queryStatement: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10000),
      schemaPattern_32,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ExecuteQueryRequest = {
  readonly queryStatement: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const QueryTimeoutException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type QueryTimeoutException = {
  readonly message?: typeof Schema_String.Type;
};

export const ValidationException = QueryTimeoutException;

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
};

export const GetAssetPropertyValueRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type GetAssetPropertyValueRequest = {
  readonly assetId?: typeof Schema_String.Type;
  readonly propertyId?: typeof Schema_String.Type;
  readonly propertyAlias?: typeof Schema_String.Type;
};

export const GetQueryResultsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    queryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_8,
    ),
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }),
);

export type GetQueryResultsRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly queryId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetSearchResultsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    searchId: Schema_String.check(
      Schema_isMinCodePoints(23),
      Schema_isMaxCodePoints(36),
      schemaPattern_30,
    ),
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type GetSearchResultsRequest = {
  readonly searchId: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const InvokeAssistantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    conversationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_21,
        ),
      ),
    ),
    message: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10000),
    ),
    enableTrace: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type InvokeAssistantRequest = {
  readonly conversationId?: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
  readonly enableTrace?: typeof Schema_Boolean.Type;
};

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type ListApplicationsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAssetModelCompositeModelsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      assetModelVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
      ),
    }),
  );

export type ListAssetModelCompositeModelsRequest = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly assetModelVersion?: typeof Schema_String.Type;
};

export const ListCompositionRelationshipsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
  );

export type ListCompositionRelationshipsRequest = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListComputationModelResolveToResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      computationModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
  );

export type ListComputationModelResolveToResourcesRequest = {
  readonly computationModelId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDashboardsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    projectId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListDashboardsRequest = {
  readonly projectId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDatasetDataSegmentRelationshipsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListDatasetDataSegmentRelationshipsRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetDataSegmentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      datasetVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10),
            schemaPattern_6,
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListDatasetDataSegmentsRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly datasetVersion?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListGatewaysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListGatewaysRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListInterfaceRelationshipsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      interfaceAssetModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
  );

export type ListInterfaceRelationshipsRequest = {
  readonly interfaceAssetModelId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPipelinesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 50 }).check(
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

export type ListPipelinesRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPortalsRequest = ListGatewaysRequest;

export type ListPortalsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListProjectAssetsRequest = ListDashboardsRequest;

export type ListProjectAssetsRequest = {
  readonly projectId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListProjectAssetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListProjectAssetsResponseContent = {
  readonly assetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListProjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListProjectsRequest = {
  readonly portalId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListQueriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    filter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }),
);

export type ListQueriesRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly filter?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const UnauthorizedException = ServiceUnavailableException;

export type UnauthorizedException = {
  readonly message: typeof Schema_String.Type;
};

export const ListTasksRequest = ListPipelinesRequest;

export type ListTasksRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListWorkspacesRequest = ListGatewaysRequest;

export type ListWorkspacesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const StartPipelineExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pipelineExecutionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
    }),
  );

export type StartPipelineExecutionResponseContent = {
  readonly pipelineExecutionId: typeof Schema_String.Type;
};

export const StartQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    queryStatement: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10240),
    ),
  }),
);

export type StartQueryRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly queryStatement: typeof Schema_String.Type;
};

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
        ),
      ),
    ),
  }),
);

export type TooManyTagsException = {
  readonly message?: typeof Schema_String.Type;
  readonly resourceName?: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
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

export const UpdateAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
    assetExternalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    assetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    assetDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type UpdateAssetRequest = {
  readonly assetId: typeof Schema_String.Type;
  readonly assetExternalId?: typeof Schema_String.Type;
  readonly assetName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly assetDescription?: typeof Schema_String.Type;
};

export const UpdateDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dashboardId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    dashboardName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    dashboardDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    dashboardDefinition: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(204800),
      schemaPattern_19,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateDashboardRequest = {
  readonly dashboardId: typeof Schema_String.Type;
  readonly dashboardName: typeof Schema_String.Type;
  readonly dashboardDescription?: typeof Schema_String.Type;
  readonly dashboardDefinition: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    gatewayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
  }),
);

export type UpdateGatewayRequest = {
  readonly gatewayId: typeof Schema_String.Type;
  readonly gatewayName: typeof Schema_String.Type;
};

export const UpdateGatewayCapabilityConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      capabilityNamespace: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_29,
      ),
      capabilityConfiguration: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10000000),
      ),
    }),
  );

export type UpdateGatewayCapabilityConfigurationRequest = {
  readonly gatewayId: typeof Schema_String.Type;
  readonly capabilityNamespace: typeof Schema_String.Type;
  readonly capabilityConfiguration: typeof Schema_String.Type;
};

export const UpdateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    projectId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    projectName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    projectDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateProjectRequest = {
  readonly projectId: typeof Schema_String.Type;
  readonly projectName: typeof Schema_String.Type;
  readonly projectDescription?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ConflictingOperationException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_String,
      resourceArn: Schema_String,
    }).annotate({ identifier: "ConflictingOperationException" }),
);

export type ConflictingOperationException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceArn: typeof Schema_String.Type;
};

export const InternalFailureException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "InternalFailureException" }),
);

export type InternalFailureException = {
  readonly message: typeof Schema_String.Type;
};

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "InvalidRequestException" }),
);

export type InvalidRequestException = {
  readonly message: typeof Schema_String.Type;
};

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "LimitExceededException" }),
);

export type LimitExceededException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "ResourceNotFoundException" }),
);

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "ThrottlingException" }),
);

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
};

export const BatchGetAssetPropertyValueEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      assetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "BatchGetAssetPropertyValueEntry" }),
);

export type BatchGetAssetPropertyValueEntry = {
  readonly entryId: typeof Schema_String.Type;
  readonly assetId?: typeof Schema_String.Type;
  readonly propertyId?: typeof Schema_String.Type;
  readonly propertyAlias?: typeof Schema_String.Type;
};

export const EnrichmentJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnrichmentJobStatus" }),
);

export type EnrichmentJobStatus = typeof Schema_String.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AccessDeniedException" }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const PipelineExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PipelineExecutionState" }),
);

export type PipelineExecutionState = typeof Schema_String.Type;

export const QueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryStatus" }),
);

export type QueryStatus = typeof Schema_String.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Permission" }),
);

export type Permission = typeof Schema_String.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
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

export const ApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationStatus" }),
);

export type ApplicationStatus = typeof Schema_String.Type;

export const AssetModelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssetModelType" }),
);

export type AssetModelType = typeof Schema_String.Type;

export const AssetModelHierarchyDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      externalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(128),
            schemaPattern_13,
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      childAssetModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
    }).annotate({ identifier: "AssetModelHierarchyDefinition" }),
);

export type AssetModelHierarchyDefinition = {
  readonly id?: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly childAssetModelId: typeof Schema_String.Type;
};

export const AssetModelVersionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssetModelVersionType" }),
);

export type AssetModelVersionType = typeof Schema_String.Type;

export const AssetModelCompositeModelPathSegment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "AssetModelCompositeModelPathSegment" }),
  );

export type AssetModelCompositeModelPathSegment = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const ErrorReportLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
    ),
    prefix: Schema_String,
  }).annotate({ identifier: "ErrorReportLocation" }),
);

export type ErrorReportLocation = {
  readonly bucket: typeof Schema_String.Type;
  readonly prefix: typeof Schema_String.Type;
};

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof Schema_String.Type;

export const DatasetTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasetTypeEnum" }),
);

export type DatasetTypeEnum = typeof Schema_String.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "Metadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Metadata = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ExportErrorReportLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_20,
    ),
  }).annotate({ identifier: "ExportErrorReportLocation" }),
);

export type ExportErrorReportLocation = {
  readonly s3Uri: typeof Schema_String.Type;
};

export const EnvironmentVariablesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(20).annotate({
        expected: "a value with at most 20 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_36,
        ),
      ).annotate({
        identifier: "EnvironmentVariablesMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type EnvironmentVariablesMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AuthMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthMode" }),
);

export type AuthMode = typeof Schema_String.Type;

export const Alarms = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alarmRoleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_24,
    ),
    notificationLambdaArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "Alarms" }),
);

export type Alarms = {
  readonly alarmRoleArn: typeof Schema_String.Type;
  readonly notificationLambdaArn?: typeof Schema_String.Type;
};

export const PortalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PortalType" }),
);

export type PortalType = typeof Schema_String.Type;

export const TargetResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    computationModelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "TargetResource" }),
);

export type TargetResource = {
  readonly assetId?: typeof Schema_String.Type;
  readonly computationModelId?: typeof Schema_String.Type;
};

export const ActionPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stringValue: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "ActionPayload" }),
);

export type ActionPayload = {
  readonly stringValue: typeof Schema_String.Type;
};

export const ResolveTo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "ResolveTo" }),
);

export type ResolveTo = {
  readonly assetId: typeof Schema_String.Type;
};

export const AssetHierarchy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "AssetHierarchy" }),
);

export type AssetHierarchy = {
  readonly id?: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const AssetCompositeModelPathSegment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "AssetCompositeModelPathSegment" }),
);

export type AssetCompositeModelPathSegment = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const ActionDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionDefinitionId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    actionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    actionType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "ActionDefinition" }),
);

export type ActionDefinition = {
  readonly actionDefinitionId: typeof Schema_String.Type;
  readonly actionName: typeof Schema_String.Type;
  readonly actionType: typeof Schema_String.Type;
};

export const AssetModelHierarchy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(13),
          Schema_isMaxCodePoints(139),
          schemaPattern,
        ),
      ),
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    childAssetModelId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
  }).annotate({ identifier: "AssetModelHierarchy" }),
);

export type AssetModelHierarchy = {
  readonly id?: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly childAssetModelId: typeof Schema_String.Type;
};

export const InterfaceRelationship = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "InterfaceRelationship" }),
);

export type InterfaceRelationship = {
  readonly id: typeof Schema_String.Type;
};

export const PropertyMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetModelPropertyId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
    interfaceAssetModelPropertyId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
  }).annotate({ identifier: "PropertyMapping" }),
);

export type PropertyMapping = {
  readonly assetModelPropertyId: typeof Schema_String.Type;
  readonly interfaceAssetModelPropertyId: typeof Schema_String.Type;
};

export const HierarchyMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetModelHierarchyId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    interfaceAssetModelHierarchyId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "HierarchyMapping" }),
);

export type HierarchyMapping = {
  readonly assetModelHierarchyId: typeof Schema_String.Type;
  readonly interfaceAssetModelHierarchyId: typeof Schema_String.Type;
};

export const ResolveToResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResolveToResourceType" }),
);

export type ResolveToResourceType = typeof Schema_String.Type;

export const ComputationModelExecutionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String.check(schemaPattern_18)).check(
      Schema_isPropertyNames(Schema_String.check(schemaPattern_18)).annotate({
        identifier: "ComputationModelExecutionSummary",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type ComputationModelExecutionSummary = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const DatasetExportJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasetExportJobStatus" }),
);

export type DatasetExportJobStatus = typeof Schema_String.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof Schema_String.Type;

export const JobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobType" }),
);

export type JobType = typeof Schema_String.Type;

export const ExecutionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(schemaPattern_18)).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern_18)).annotate({
      identifier: "ExecutionResult",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExecutionResult = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ExecutionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(schemaPattern_18)).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern_18)).annotate({
      identifier: "ExecutionDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExecutionDetails = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const CapabilitySyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapabilitySyncStatus" }),
);

export type CapabilitySyncStatus = typeof Schema_String.Type;

export const ImageLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    url: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_25,
    ),
  }).annotate({ identifier: "ImageLocation" }),
);

export type ImageLocation = {
  readonly id: typeof Schema_String.Type;
  readonly url: typeof Schema_String.Type;
};

export const QueryStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rowCount: Schema_Number.check(Schema_isFinite()),
    bytesScanned: Schema_Number.check(Schema_isFinite()),
    executionTimeInMillis: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "QueryStatistics" }),
);

export type QueryStatistics = {
  readonly rowCount: typeof Schema_Number.Type;
  readonly bytesScanned: typeof Schema_Number.Type;
  readonly executionTimeInMillis: typeof Schema_Number.Type;
};

export const SearchStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchStatus" }),
);

export type SearchStatus = typeof Schema_String.Type;

export const SearchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchType" }),
);

export type SearchType = typeof Schema_String.Type;

export const StorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StorageType" }),
);

export type StorageType = typeof Schema_String.Type;

export const DisassociatedDataStorageState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DisassociatedDataStorageState" }),
);

export type DisassociatedDataStorageState = typeof Schema_String.Type;

export const RetentionPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    numberOfDays: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    unlimited: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "RetentionPeriod" }),
);

export type RetentionPeriod = {
  readonly numberOfDays?: typeof Schema_Number.Type;
  readonly unlimited?: typeof Schema_Boolean.Type;
};

export const WarmTierState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WarmTierState" }),
);

export type WarmTierState = typeof Schema_String.Type;

export const WarmTierRetentionPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    numberOfDays: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    unlimited: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "WarmTierRetentionPeriod" }),
);

export type WarmTierRetentionPeriod = {
  readonly numberOfDays?: typeof Schema_Number.Type;
  readonly unlimited?: typeof Schema_Boolean.Type;
};

export const PropertyDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PropertyDataType" }),
);

export type PropertyDataType = typeof Schema_String.Type;

export const AggregateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregateType" }),
);

export type AggregateType = typeof Schema_String.Type;

export const Quality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Quality" }),
);

export type Quality = typeof Schema_String.Type;

export const TimeOrdering = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimeOrdering" }),
);

export type TimeOrdering = typeof Schema_String.Type;

export const TimeInNanos = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeInSeconds: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(9223372036854774).annotate({
        expected: "a value less than or equal to 9223372036854774",
      }),
    ),
    offsetInNanos: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TimeInNanos" }),
);

export type TimeInNanos = {
  readonly timeInSeconds: typeof Schema_Number.Type;
  readonly offsetInNanos?: typeof Schema_Number.Type;
};

export const FormatSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    framesPerSecond: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    widthInPixels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    heightInPixels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "FormatSettings" }),
);

export type FormatSettings = {
  readonly framesPerSecond?: typeof Schema_Number.Type;
  readonly widthInPixels?: typeof Schema_Number.Type;
  readonly heightInPixels?: typeof Schema_Number.Type;
};

export const VideoDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoDataType" }),
);

export type VideoDataType = typeof Schema_String.Type;

export const ColumnInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    type: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }).annotate({ identifier: "ColumnInformation" }),
);

export type ColumnInformation = {
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
};

export const IdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentityType" }),
);

export type IdentityType = typeof Schema_String.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof Schema_String.Type;

export const TargetResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetResourceType" }),
);

export type TargetResourceType = typeof Schema_String.Type;

export const ListAssetModelPropertiesFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ListAssetModelPropertiesFilter" }),
);

export type ListAssetModelPropertiesFilter = typeof Schema_String.Type;

export const ListAssetPropertiesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListAssetPropertiesFilter" }),
);

export type ListAssetPropertiesFilter = typeof Schema_String.Type;

export const TraversalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TraversalType" }),
);

export type TraversalType = typeof Schema_String.Type;

export const ListAssetsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListAssetsFilter" }),
);

export type ListAssetsFilter = typeof Schema_String.Type;

export const TraversalDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TraversalDirection" }),
);

export type TraversalDirection = typeof Schema_String.Type;

export const ListBulkImportJobsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListBulkImportJobsFilter" }),
);

export type ListBulkImportJobsFilter = typeof Schema_String.Type;

export const CompositionRelationshipSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetModelCompositeModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetModelCompositeModelType: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
    }).annotate({ identifier: "CompositionRelationshipSummary" }),
);

export type CompositionRelationshipSummary = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly assetModelCompositeModelId: typeof Schema_String.Type;
  readonly assetModelCompositeModelType: typeof Schema_String.Type;
};

export const ComputationModelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComputationModelType" }),
);

export type ComputationModelType = typeof Schema_String.Type;

export const DashboardSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdateDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DashboardSummary" }),
);

export type DashboardSummary = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly creationDate?: typeof Schema_Number.Type;
  readonly lastUpdateDate?: typeof Schema_Number.Type;
};

export const DatasetExportJobFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasetExportJobFilter" }),
);

export type DatasetExportJobFilter = typeof Schema_String.Type;

export const DatasetSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasetSourceType" }),
);

export type DatasetSourceType = typeof Schema_String.Type;

export const InterfaceRelationshipSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "InterfaceRelationshipSummary" }),
);

export type InterfaceRelationshipSummary = {
  readonly id: typeof Schema_String.Type;
};

export const ProjectSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdateDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ProjectSummary" }),
);

export type ProjectSummary = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly creationDate?: typeof Schema_Number.Type;
  readonly lastUpdateDate?: typeof Schema_Number.Type;
};

export const ListTimeSeriesType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListTimeSeriesType" }),
);

export type ListTimeSeriesType = typeof Schema_String.Type;

export const PropertyNotificationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PropertyNotificationState" }),
);

export type PropertyNotificationState = typeof Schema_String.Type;

export const Trace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Trace" }),
);

export type Trace = {
  readonly text?: typeof Schema_String.Type;
};

export const DataSegmentErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSegmentErrorCode" }),
);

export type DataSegmentErrorCode = typeof Schema_String.Type;

export const AssetErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssetErrorCode" }),
);

export type AssetErrorCode = typeof Schema_String.Type;

export const BatchGetAssetPropertyAggregatesErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "BatchGetAssetPropertyAggregatesErrorCode",
    }),
  );

export type BatchGetAssetPropertyAggregatesErrorCode =
  typeof Schema_String.Type;

export const BatchEntryCompletionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchEntryCompletionStatus" }),
);

export type BatchEntryCompletionStatus = typeof Schema_String.Type;

export const BatchGetAssetPropertyValueErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "BatchGetAssetPropertyValueErrorCode",
    }),
  );

export type BatchGetAssetPropertyValueErrorCode = typeof Schema_String.Type;

export const BatchGetAssetPropertyValueHistoryErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "BatchGetAssetPropertyValueHistoryErrorCode",
    }),
  );

export type BatchGetAssetPropertyValueHistoryErrorCode =
  typeof Schema_String.Type;

export const UserIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_34,
    ),
  }).annotate({ identifier: "UserIdentity" }),
);

export type UserIdentity = {
  readonly id: typeof Schema_String.Type;
};

export const GroupIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_34,
    ),
  }).annotate({ identifier: "GroupIdentity" }),
);

export type GroupIdentity = {
  readonly id: typeof Schema_String.Type;
};

export const IAMUserIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_24,
    ),
  }).annotate({ identifier: "IAMUserIdentity" }),
);

export type IAMUserIdentity = {
  readonly arn: typeof Schema_String.Type;
};

export const IAMRoleIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_24,
    ),
  }).annotate({ identifier: "IAMRoleIdentity" }),
);

export type IAMRoleIdentity = {
  readonly arn: typeof Schema_String.Type;
};

export const PortalResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "PortalResource" }),
);

export type PortalResource = {
  readonly id: typeof Schema_String.Type;
};

export const ProjectResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "ProjectResource" }),
);

export type ProjectResource = {
  readonly id: typeof Schema_String.Type;
};

export const AssetState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssetState" }),
);

export type AssetState = typeof Schema_String.Type;

export const AssetModelState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssetModelState" }),
);

export type AssetModelState = typeof Schema_String.Type;

export const ComputationModelAnomalyDetectionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      inputProperties: Schema_String.check(
        Schema_isMinCodePoints(4),
        Schema_isMaxCodePoints(67),
        schemaPattern_37,
      ),
      resultProperty: Schema_String.check(
        Schema_isMinCodePoints(4),
        Schema_isMaxCodePoints(67),
        schemaPattern_37,
      ),
    }).annotate({
      identifier: "ComputationModelAnomalyDetectionConfiguration",
    }),
  );

export type ComputationModelAnomalyDetectionConfiguration = {
  readonly inputProperties: typeof Schema_String.Type;
  readonly resultProperty: typeof Schema_String.Type;
};

export const ComputationModelState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComputationModelState" }),
);

export type ComputationModelState = typeof Schema_String.Type;

export const DatasetSourceFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasetSourceFormat" }),
);

export type DatasetSourceFormat = typeof Schema_String.Type;

export const DatasetState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasetState" }),
);

export type DatasetState = typeof Schema_String.Type;

export const Greengrass = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groupArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "Greengrass" }),
);

export type Greengrass = {
  readonly groupArn: typeof Schema_String.Type;
};

export const SiemensIE = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    iotCoreThingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_38,
    ),
  }).annotate({ identifier: "SiemensIE" }),
);

export type SiemensIE = {
  readonly iotCoreThingName: typeof Schema_String.Type;
};

export const ResourceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceState" }),
);

export type ResourceState = typeof Schema_String.Type;

export const ImageFileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageFileType" }),
);

export type ImageFileType = typeof Schema_String.Type;

export const PortalTypeEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalTools: Schema_optionalKey(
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
  }).annotate({ identifier: "PortalTypeEntry" }),
);

export type PortalTypeEntry = {
  readonly portalTools?: ReadonlyArray<typeof Schema_String.Type>;
};

export const PortalState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PortalState" }),
);

export type PortalState = typeof Schema_String.Type;

export const WorkspaceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkspaceState" }),
);

export type WorkspaceState = typeof Schema_String.Type;

export const AssetPropertyPathSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "AssetPropertyPathSegment" }),
);

export type AssetPropertyPathSegment = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const AssetModelPropertyPathSegment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "AssetModelPropertyPathSegment" }),
);

export type AssetModelPropertyPathSegment = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const CompositionRelationshipItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
    }).annotate({ identifier: "CompositionRelationshipItem" }),
);

export type CompositionRelationshipItem = {
  readonly id?: typeof Schema_String.Type;
};

export const ConfigurationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurationState" }),
);

export type ConfigurationState = typeof Schema_String.Type;

export const ExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionState" }),
);

export type ExecutionState = typeof Schema_String.Type;

export const LoggingLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LoggingLevel" }),
);

export type LoggingLevel = typeof Schema_String.Type;

export const ExecutionEnvironmentVariablesMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
    )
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
            Schema_isMaxCodePoints(255),
          ),
        ).annotate({
          identifier: "ExecutionEnvironmentVariablesMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ExecutionEnvironmentVariablesMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const CustomerManagedS3Storage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "CustomerManagedS3Storage" }),
);

export type CustomerManagedS3Storage = {
  readonly s3ResourceArn: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
};

export const Datum: Schema_Codec<Datum> = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scalarValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    arrayValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_suspend((): Schema_Codec<Datum> => Datum)),
      ),
    ),
    rowValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_suspend((): Schema_Codec<Row> => Row)),
    ),
    nullValue: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Datum" }),
);

export type Datum = {
  readonly scalarValue?: typeof Schema_String.Type;
  readonly arrayValue?: ReadonlyArray<Datum>;
  readonly rowValue?: Row;
  readonly nullValue?: typeof Schema_Boolean.Type;
};

export const Aggregates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    average: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    count: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    maximum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    minimum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    sum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    standardDeviation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Aggregates" }),
);

export type Aggregates = {
  readonly average?: typeof Schema_Number.Type;
  readonly count?: typeof Schema_Number.Type;
  readonly maximum?: typeof Schema_Number.Type;
  readonly minimum?: typeof Schema_Number.Type;
  readonly sum?: typeof Schema_Number.Type;
  readonly standardDeviation?: typeof Schema_Number.Type;
};

export const InterfaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    interfaceAssetModelId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    interfaceAssetModelPropertyId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "InterfaceSummary" }),
);

export type InterfaceSummary = {
  readonly interfaceAssetModelId: typeof Schema_String.Type;
  readonly interfaceAssetModelPropertyId: typeof Schema_String.Type;
};

export const AssetHierarchyInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    parentAssetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    childAssetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "AssetHierarchyInfo" }),
);

export type AssetHierarchyInfo = {
  readonly parentAssetId?: typeof Schema_String.Type;
  readonly childAssetId?: typeof Schema_String.Type;
};

export const AssetRelationshipType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssetRelationshipType" }),
);

export type AssetRelationshipType = typeof Schema_String.Type;

export const AssetBindingValueFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "AssetBindingValueFilter" }),
);

export type AssetBindingValueFilter = {
  readonly assetId: typeof Schema_String.Type;
};

export const AssetModelBindingValueFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "AssetModelBindingValueFilter" }),
);

export type AssetModelBindingValueFilter = {
  readonly assetModelId: typeof Schema_String.Type;
};

export const AssetPropertyBindingValueFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      propertyId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "AssetPropertyBindingValueFilter" }),
);

export type AssetPropertyBindingValueFilter = {
  readonly assetId: typeof Schema_String.Type;
  readonly propertyId: typeof Schema_String.Type;
};

export const AssetModelPropertyBindingValueFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      propertyId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "AssetModelPropertyBindingValueFilter" }),
  );

export type AssetModelPropertyBindingValueFilter = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly propertyId: typeof Schema_String.Type;
};

export const BatchPutAssetPropertyValueErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "BatchPutAssetPropertyValueErrorCode",
    }),
  );

export type BatchPutAssetPropertyValueErrorCode = typeof Schema_String.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof Schema_String.Type;

export const Attribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    defaultValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "Attribute" }),
);

export type Attribute = {
  readonly defaultValue?: typeof Schema_String.Type;
};

export const Parquet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Parquet" }),
);

export type Parquet = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const Mp4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Mp4" }),
);

export type Mp4 = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const Annotation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Annotation" }),
);

export type Annotation = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const AssetModelPropertyBindingValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      propertyId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "AssetModelPropertyBindingValue" }),
);

export type AssetModelPropertyBindingValue = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly propertyId: typeof Schema_String.Type;
};

export const AssetPropertyBindingValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    propertyId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "AssetPropertyBindingValue" }),
);

export type AssetPropertyBindingValue = {
  readonly assetId: typeof Schema_String.Type;
  readonly propertyId: typeof Schema_String.Type;
};

export const KendraSourceDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "KendraSourceDetail" }),
);

export type KendraSourceDetail = {
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
};

export const ExportDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportDataType" }),
);

export type ExportDataType = typeof Schema_String.Type;

export const CoreDeviceOperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoreDeviceOperatingSystem" }),
);

export type CoreDeviceOperatingSystem = typeof Schema_String.Type;

export const ResourceErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceErrorCode" }),
);

export type ResourceErrorCode = typeof Schema_String.Type;

export const MonitorErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MonitorErrorCode" }),
);

export type MonitorErrorCode = typeof Schema_String.Type;

export const ProcessingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProcessingType" }),
);

export type ProcessingType = typeof Schema_String.Type;

export const ProcessingUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProcessingUnit" }),
);

export type ProcessingUnit = typeof Schema_String.Type;

export const DatasetEnrichmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasetEnrichmentStatus" }),
);

export type DatasetEnrichmentStatus = typeof Schema_String.Type;

export const PipelineErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PipelineErrorCode" }),
);

export type PipelineErrorCode = typeof Schema_String.Type;

export const ComputeNodeExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComputeNodeExecutionState" }),
);

export type ComputeNodeExecutionState = typeof Schema_String.Type;

export const MountStorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MountStorageType" }),
);

export type MountStorageType = typeof Schema_String.Type;

export const ScalarType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScalarType" }),
);

export type ScalarType = typeof Schema_String.Type;

export const EnrichmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnrichmentStatus" }),
);

export type EnrichmentStatus = typeof Schema_String.Type;

export const Content = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Content" }),
);

export type Content = {
  readonly text?: typeof Schema_String.Type;
};

export const DetailedErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DetailedErrorCode" }),
);

export type DetailedErrorCode = typeof Schema_String.Type;

export const ColumnName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColumnName" }),
);

export type ColumnName = typeof Schema_String.Type;

export const StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StorageClass" }),
);

export type StorageClass = typeof Schema_String.Type;

export const DetailedPipelineErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DetailedPipelineErrorCode" }),
);

export type DetailedPipelineErrorCode = typeof Schema_String.Type;

export const ComputeNodeErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComputeNodeErrorCode" }),
);

export type ComputeNodeErrorCode = typeof Schema_String.Type;

export const S3AccessPointSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessPointArn: Schema_String.check(
      Schema_isMinCodePoints(4),
      Schema_isMaxCodePoints(128),
      schemaPattern_42,
    ),
    prefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "S3AccessPointSource" }),
);

export type S3AccessPointSource = {
  readonly accessPointArn: typeof Schema_String.Type;
  readonly prefix?: typeof Schema_String.Type;
};

export const RawValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RawValueType" }),
);

export type RawValueType = typeof Schema_String.Type;

export const ComputeLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComputeLocation" }),
);

export type ComputeLocation = typeof Schema_String.Type;

export const TumblingWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    interval: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(23),
    ),
    offset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(25),
        ),
      ),
    ),
  }).annotate({ identifier: "TumblingWindow" }),
);

export type TumblingWindow = {
  readonly interval: typeof Schema_String.Type;
  readonly offset?: typeof Schema_String.Type;
};

export const ForwardingConfigState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ForwardingConfigState" }),
);

export type ForwardingConfigState = typeof Schema_String.Type;

export const Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Location" }),
);

export type Location = {
  readonly uri?: typeof Schema_String.Type;
};

export const BatchGetAssetPropertyValueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entries: Schema_Array(BatchGetAssetPropertyValueEntry),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type BatchGetAssetPropertyValueRequest = {
  readonly entries: ReadonlyArray<BatchGetAssetPropertyValueEntry>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CancelEnrichmentJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      status: EnrichmentJobStatus,
    }),
  );

export type CancelEnrichmentJobResponseContent = {
  readonly jobId: typeof Schema_String.Type;
  readonly status: EnrichmentJobStatus;
};

export const CreateEnrichmentJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      status: EnrichmentJobStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateEnrichmentJobResponseContent = {
  readonly jobId: typeof Schema_String.Type;
  readonly status: EnrichmentJobStatus;
  readonly createdAt: typeof Schema_Number.Type;
};

export const CancelPipelineExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      state: PipelineExecutionState,
    }),
  );

export type CancelPipelineExecutionResponseContent = {
  readonly state: PipelineExecutionState;
};

export const ListPipelineExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      pipelineName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 50 }).check(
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
      state: Schema_optionalKey(optionalRestJsonMember(PipelineExecutionState)),
      startTimeAfter: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      startTimeBefore: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endTimeAfter: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endTimeBefore: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type ListPipelineExecutionsRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly pipelineName: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly state?: PipelineExecutionState;
  readonly startTimeAfter?: typeof Schema_Number.Type;
  readonly startTimeBefore?: typeof Schema_Number.Type;
  readonly endTimeAfter?: typeof Schema_Number.Type;
  readonly endTimeBefore?: typeof Schema_Number.Type;
};

export const CancelQueryResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_8,
    ),
    status: QueryStatus,
  }),
);

export type CancelQueryResponseContent = {
  readonly queryId: typeof Schema_String.Type;
  readonly status: QueryStatus;
};

export const StartQueryResponseContent = CancelQueryResponseContent;

export type StartQueryResponseContent = {
  readonly queryId: typeof Schema_String.Type;
  readonly status: QueryStatus;
};

export const QuerySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_8,
    ),
    status: QueryStatus,
    submittedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    completedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "QuerySummary" }),
);

export type QuerySummary = {
  readonly queryId: typeof Schema_String.Type;
  readonly status: QueryStatus;
  readonly submittedAt: typeof Schema_Number.Type;
  readonly completedAt?: typeof Schema_Number.Type;
};

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    idcInstanceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_10,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateApplicationRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly idcInstanceArn: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreateAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    assetModelId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
    assetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    assetExternalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    assetDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateAssetRequest = {
  readonly assetName: typeof Schema_String.Type;
  readonly assetModelId: typeof Schema_String.Type;
  readonly assetId?: typeof Schema_String.Type;
  readonly assetExternalId?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly assetDescription?: typeof Schema_String.Type;
};

export const CreateDashboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    projectId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    dashboardName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    dashboardDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    dashboardDefinition: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(204800),
      schemaPattern_19,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateDashboardRequest = {
  readonly projectId: typeof Schema_String.Type;
  readonly dashboardName: typeof Schema_String.Type;
  readonly dashboardDescription?: typeof Schema_String.Type;
  readonly dashboardDefinition: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    projectName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    projectDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateProjectRequest = {
  readonly portalId: typeof Schema_String.Type;
  readonly projectName: typeof Schema_String.Type;
  readonly projectDescription?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_11,
      ),
      dnsSubdomain: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_12,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_10,
      ),
      status: ApplicationStatus,
    }),
  );

export type CreateApplicationResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly dnsSubdomain: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: ApplicationStatus;
};

export const DescribeApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      dnsSubdomain: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_12,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_11,
      ),
      idcApplicationArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_10,
      ),
      status: ApplicationStatus,
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
    }),
  );

export type DescribeApplicationResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly dnsSubdomain: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly idcApplicationArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: ApplicationStatus;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly workspaceName: typeof Schema_String.Type;
};

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_11,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_10,
    ),
    status: ApplicationStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: ApplicationStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly workspaceName: typeof Schema_String.Type;
};

export const ListAssetModelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetModelTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetModelType)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    assetModelVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
  }),
);

export type ListAssetModelsRequest = {
  readonly assetModelTypes?: ReadonlyArray<AssetModelType>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly assetModelVersion?: typeof Schema_String.Type;
};

export const DeleteAssetModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetModelId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    ifMatch: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
    ),
    ifNoneMatch: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    matchForVersionType: Schema_optionalKey(
      optionalRestJsonMember(AssetModelVersionType),
    ),
  }),
);

export type DeleteAssetModelRequest = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly ifMatch?: typeof Schema_String.Type;
  readonly ifNoneMatch?: typeof Schema_String.Type;
  readonly matchForVersionType?: AssetModelVersionType;
};

export const DeleteAssetModelCompositeModelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      assetModelCompositeModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      ifMatch: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      ifNoneMatch: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
      ),
      matchForVersionType: Schema_optionalKey(
        optionalRestJsonMember(AssetModelVersionType),
      ),
    }),
  );

export type DeleteAssetModelCompositeModelRequest = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly assetModelCompositeModelId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly ifMatch?: typeof Schema_String.Type;
  readonly ifNoneMatch?: typeof Schema_String.Type;
  readonly matchForVersionType?: AssetModelVersionType;
};

export const AssetModelCompositeModelSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      externalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(128),
            schemaPattern_13,
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      type: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      path: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AssetModelCompositeModelPathSegment),
        ),
      ),
    }).annotate({ identifier: "AssetModelCompositeModelSummary" }),
);

export type AssetModelCompositeModelSummary = {
  readonly id: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly path?: ReadonlyArray<AssetModelCompositeModelPathSegment>;
};

export const CreateBulkImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      jobName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_16,
      ),
      jobStatus: JobStatus,
    }),
  );

export type CreateBulkImportJobResponseContent = {
  readonly jobId: typeof Schema_String.Type;
  readonly jobName: typeof Schema_String.Type;
  readonly jobStatus: JobStatus;
};

export const JobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    status: JobStatus,
  }).annotate({ identifier: "JobSummary" }),
);

export type JobSummary = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: JobStatus;
};

export const ComputeNode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    computeNodeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    taskName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    dependsOn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "ComputeNode" }),
);

export type ComputeNode = {
  readonly computeNodeName: typeof Schema_String.Type;
  readonly taskName: typeof Schema_String.Type;
  readonly environmentVariables?: EnvironmentVariablesMap;
  readonly dependsOn?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ComputeNodeEnvironmentVariablesMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, EnvironmentVariablesMap).check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ).annotate({
        identifier: "ComputeNodeEnvironmentVariablesMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type ComputeNodeEnvironmentVariablesMap = Readonly<
  Record<typeof Schema_String.Type, EnvironmentVariablesMap>
>;

export const DescribeActionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      actionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      targetResource: TargetResource,
      actionDefinitionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      actionPayload: ActionPayload,
      executionTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      resolveTo: Schema_optionalKey(optionalRestJsonMember(ResolveTo)),
    }),
);

export type DescribeActionResponseContent = {
  readonly actionId: typeof Schema_String.Type;
  readonly targetResource: TargetResource;
  readonly actionDefinitionId: typeof Schema_String.Type;
  readonly actionPayload: ActionPayload;
  readonly executionTime: typeof Schema_Number.Type;
  readonly resolveTo?: ResolveTo;
};

export const ExecuteActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetResource: TargetResource,
    actionDefinitionId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    actionPayload: ActionPayload,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    resolveTo: Schema_optionalKey(optionalRestJsonMember(ResolveTo)),
  }),
);

export type ExecuteActionRequest = {
  readonly targetResource: TargetResource;
  readonly actionDefinitionId: typeof Schema_String.Type;
  readonly actionPayload: ActionPayload;
  readonly clientToken?: typeof Schema_String.Type;
  readonly resolveTo?: ResolveTo;
};

export const ActionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    actionDefinitionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    targetResource: Schema_optionalKey(optionalRestJsonMember(TargetResource)),
    resolveTo: Schema_optionalKey(optionalRestJsonMember(ResolveTo)),
  }).annotate({ identifier: "ActionSummary" }),
);

export type ActionSummary = {
  readonly actionId?: typeof Schema_String.Type;
  readonly actionDefinitionId?: typeof Schema_String.Type;
  readonly targetResource?: TargetResource;
  readonly resolveTo?: ResolveTo;
};

export const ComputationModelResolveToResourceSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resolveTo: Schema_optionalKey(optionalRestJsonMember(ResolveTo)),
    }).annotate({ identifier: "ComputationModelResolveToResourceSummary" }),
  );

export type ComputationModelResolveToResourceSummary = {
  readonly resolveTo?: ResolveTo;
};

export const AssetCompositeModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    type: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    description: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    path: Schema_Array(AssetCompositeModelPathSegment),
  }).annotate({ identifier: "AssetCompositeModelSummary" }),
);

export type AssetCompositeModelSummary = {
  readonly id: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly path: ReadonlyArray<AssetCompositeModelPathSegment>;
};

export const PropertyMappingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      matchByPropertyName: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      createMissingProperty: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      overrides: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PropertyMapping)),
      ),
    }).annotate({ identifier: "PropertyMappingConfiguration" }),
);

export type PropertyMappingConfiguration = {
  readonly matchByPropertyName?: typeof Schema_Boolean.Type;
  readonly createMissingProperty?: typeof Schema_Boolean.Type;
  readonly overrides?: ReadonlyArray<PropertyMapping>;
};

export const DescribeAssetModelInterfaceRelationshipResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      interfaceAssetModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      propertyMappings: Schema_Array(PropertyMapping),
      hierarchyMappings: Schema_Array(HierarchyMapping),
    }),
  );

export type DescribeAssetModelInterfaceRelationshipResponseContent = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly interfaceAssetModelId: typeof Schema_String.Type;
  readonly propertyMappings: ReadonlyArray<PropertyMapping>;
  readonly hierarchyMappings: ReadonlyArray<HierarchyMapping>;
};

export const DescribeComputationModelExecutionSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      computationModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      resolveToResourceType: Schema_optionalKey(
        optionalRestJsonMember(ResolveToResourceType),
      ),
      resolveToResourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type DescribeComputationModelExecutionSummaryRequest = {
  readonly computationModelId: typeof Schema_String.Type;
  readonly resolveToResourceType?: ResolveToResourceType;
  readonly resolveToResourceId?: typeof Schema_String.Type;
};

export const DescribeComputationModelExecutionSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      computationModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      resolveTo: Schema_optionalKey(optionalRestJsonMember(ResolveTo)),
      computationModelExecutionSummary: ComputationModelExecutionSummary,
    }),
  );

export type DescribeComputationModelExecutionSummaryResponseContent = {
  readonly computationModelId: typeof Schema_String.Type;
  readonly resolveTo?: ResolveTo;
  readonly computationModelExecutionSummary: ComputationModelExecutionSummary;
};

export const ExportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_21,
    ),
    status: DatasetExportJobStatus,
    startedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    completedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    destinationS3Uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_20,
    ),
  }).annotate({ identifier: "ExportJobSummary" }),
);

export type ExportJobSummary = {
  readonly jobId: typeof Schema_String.Type;
  readonly status: DatasetExportJobStatus;
  readonly startedAt: typeof Schema_Number.Type;
  readonly completedAt?: typeof Schema_Number.Type;
  readonly destinationS3Uri: typeof Schema_String.Type;
};

export const PutDefaultEncryptionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      encryptionType: EncryptionType,
      kmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type PutDefaultEncryptionConfigurationRequest = {
  readonly encryptionType: EncryptionType;
  readonly kmsKeyId?: typeof Schema_String.Type;
};

export const WorkspaceEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      encryptionType: EncryptionType,
      kmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }).annotate({ identifier: "WorkspaceEncryptionConfiguration" }),
  );

export type WorkspaceEncryptionConfiguration = {
  readonly encryptionType: EncryptionType;
  readonly kmsKeyId?: typeof Schema_String.Type;
};

export const WorkspaceEncryptionConfigurationInfo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      encryptionType: EncryptionType,
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "WorkspaceEncryptionConfigurationInfo" }),
  );

export type WorkspaceEncryptionConfigurationInfo = {
  readonly encryptionType: EncryptionType;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const ListEnrichmentJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    datasetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    propertyAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    timeSeriesId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(73),
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(EnrichmentJobStatus)),
    jobType: Schema_optionalKey(optionalRestJsonMember(JobType)),
    startDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type ListEnrichmentJobsRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly datasetId?: typeof Schema_String.Type;
  readonly propertyAlias?: typeof Schema_String.Type;
  readonly timeSeriesId?: typeof Schema_String.Type;
  readonly status?: EnrichmentJobStatus;
  readonly jobType?: JobType;
  readonly startDate?: typeof Schema_Number.Type;
  readonly endDate?: typeof Schema_Number.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const EnrichmentJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    status: EnrichmentJobStatus,
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    jobType: JobType,
    datasetId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    propertyAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    timeSeriesId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(73),
        ),
      ),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "EnrichmentJobSummary" }),
);

export type EnrichmentJobSummary = {
  readonly jobId: typeof Schema_String.Type;
  readonly status: EnrichmentJobStatus;
  readonly workspaceName: typeof Schema_String.Type;
  readonly jobType: JobType;
  readonly datasetId: typeof Schema_String.Type;
  readonly propertyAlias?: typeof Schema_String.Type;
  readonly timeSeriesId?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const DescribeGatewayCapabilityConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      capabilityNamespace: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_29,
      ),
      capabilityConfiguration: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10000000),
      ),
      capabilitySyncStatus: CapabilitySyncStatus,
    }),
  );

export type DescribeGatewayCapabilityConfigurationResponseContent = {
  readonly gatewayId: typeof Schema_String.Type;
  readonly capabilityNamespace: typeof Schema_String.Type;
  readonly capabilityConfiguration: typeof Schema_String.Type;
  readonly capabilitySyncStatus: CapabilitySyncStatus;
};

export const UpdateGatewayCapabilityConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      capabilityNamespace: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_29,
      ),
      capabilitySyncStatus: CapabilitySyncStatus,
    }),
  );

export type UpdateGatewayCapabilityConfigurationResponseContent = {
  readonly capabilityNamespace: typeof Schema_String.Type;
  readonly capabilitySyncStatus: CapabilitySyncStatus;
};

export const GatewayCapabilitySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capabilityNamespace: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_29,
    ),
    capabilitySyncStatus: CapabilitySyncStatus,
  }).annotate({ identifier: "GatewayCapabilitySummary" }),
);

export type GatewayCapabilitySummary = {
  readonly capabilityNamespace: typeof Schema_String.Type;
  readonly capabilitySyncStatus: CapabilitySyncStatus;
};

export const DescribeQueryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      queryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_8,
      ),
      status: QueryStatus,
      submittedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      completedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      statistics: Schema_optionalKey(optionalRestJsonMember(QueryStatistics)),
      errorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
);

export type DescribeQueryResponseContent = {
  readonly queryId: typeof Schema_String.Type;
  readonly status: QueryStatus;
  readonly submittedAt: typeof Schema_Number.Type;
  readonly completedAt?: typeof Schema_Number.Type;
  readonly statistics?: QueryStatistics;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const StartSearchResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    searchId: Schema_String.check(
      Schema_isMinCodePoints(23),
      Schema_isMaxCodePoints(36),
      schemaPattern_30,
    ),
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    status: SearchStatus,
    groupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(36),
          schemaPattern_31,
        ),
      ),
    ),
  }),
);

export type StartSearchResponseContent = {
  readonly searchId: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly status: SearchStatus;
  readonly groupId?: typeof Schema_String.Type;
};

export const DescribeSearchResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      searchId: Schema_String.check(
        Schema_isMinCodePoints(23),
        Schema_isMaxCodePoints(36),
        schemaPattern_30,
      ),
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      status: SearchStatus,
      queryStatement: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5000),
      ),
      searchType: SearchType,
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      startedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      groupId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(36),
            schemaPattern_31,
          ),
        ),
      ),
    }),
);

export type DescribeSearchResponseContent = {
  readonly searchId: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly status: SearchStatus;
  readonly queryStatement: typeof Schema_String.Type;
  readonly searchType: SearchType;
  readonly statusReason?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_Number.Type;
  readonly groupId?: typeof Schema_String.Type;
};

export const ListSearchesFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statusFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(4),
        ),
      ),
    ),
    startedAfter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startedBefore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    groupIdFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(36),
            schemaPattern_31,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
    searchTypeFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
  }).annotate({ identifier: "ListSearchesFilters" }),
);

export type ListSearchesFilters = {
  readonly statusFilter?: ReadonlyArray<SearchStatus>;
  readonly startedAfter?: typeof Schema_Number.Type;
  readonly startedBefore?: typeof Schema_Number.Type;
  readonly groupIdFilter?: ReadonlyArray<typeof Schema_String.Type>;
  readonly searchTypeFilter?: ReadonlyArray<SearchType>;
};

export const SearchSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    searchId: Schema_String.check(
      Schema_isMinCodePoints(23),
      Schema_isMaxCodePoints(36),
      schemaPattern_30,
    ),
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    status: SearchStatus,
    queryStatement: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5000),
    ),
    searchType: SearchType,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    groupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(36),
          schemaPattern_31,
        ),
      ),
    ),
  }).annotate({ identifier: "SearchSummary" }),
);

export type SearchSummary = {
  readonly searchId: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly status: SearchStatus;
  readonly queryStatement: typeof Schema_String.Type;
  readonly searchType: SearchType;
  readonly statusReason?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_Number.Type;
  readonly groupId?: typeof Schema_String.Type;
};

export const DescribeTimeSeriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      alias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_3),
        ),
      ),
      timeSeriesId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(73),
      ),
      dataType: PropertyDataType,
      dataTypeSpec: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      timeSeriesCreationDate: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
      timeSeriesLastUpdateDate: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
      timeSeriesArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      workspaceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type DescribeTimeSeriesResponseContent = {
  readonly assetId?: typeof Schema_String.Type;
  readonly propertyId?: typeof Schema_String.Type;
  readonly alias?: typeof Schema_String.Type;
  readonly timeSeriesId: typeof Schema_String.Type;
  readonly dataType: PropertyDataType;
  readonly dataTypeSpec?: typeof Schema_String.Type;
  readonly timeSeriesCreationDate: typeof Schema_Number.Type;
  readonly timeSeriesLastUpdateDate: typeof Schema_Number.Type;
  readonly timeSeriesArn: typeof Schema_String.Type;
  readonly workspaceName?: typeof Schema_String.Type;
};

export const TimeSeriesSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    propertyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_3),
      ),
    ),
    timeSeriesId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(73),
    ),
    dataType: PropertyDataType,
    dataTypeSpec: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    timeSeriesCreationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    timeSeriesLastUpdateDate: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    timeSeriesArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "TimeSeriesSummary" }),
);

export type TimeSeriesSummary = {
  readonly assetId?: typeof Schema_String.Type;
  readonly propertyId?: typeof Schema_String.Type;
  readonly alias?: typeof Schema_String.Type;
  readonly timeSeriesId: typeof Schema_String.Type;
  readonly dataType: PropertyDataType;
  readonly dataTypeSpec?: typeof Schema_String.Type;
  readonly timeSeriesCreationDate: typeof Schema_Number.Type;
  readonly timeSeriesLastUpdateDate: typeof Schema_Number.Type;
  readonly timeSeriesArn: typeof Schema_String.Type;
};

export const GetInterpolatedAssetPropertyValuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      startTimeInSeconds: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(9223372036854774).annotate({
          expected: "a value less than or equal to 9223372036854774",
        }),
      ),
      startTimeOffsetInNanos: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(999999999).annotate({
              expected: "a value less than or equal to 999999999",
            }),
          ),
        ),
      ),
      endTimeInSeconds: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(9223372036854774).annotate({
          expected: "a value less than or equal to 9223372036854774",
        }),
      ),
      endTimeOffsetInNanos: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(999999999).annotate({
              expected: "a value less than or equal to 999999999",
            }),
          ),
        ),
      ),
      quality: Quality,
      intervalInSeconds: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(320000000).annotate({
          expected: "a value less than or equal to 320000000",
        }),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
          ),
        ),
      ),
      type: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      intervalWindowInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(320000000).annotate({
              expected: "a value less than or equal to 320000000",
            }),
          ),
        ),
      ),
    }),
  );

export type GetInterpolatedAssetPropertyValuesRequest = {
  readonly assetId?: typeof Schema_String.Type;
  readonly propertyId?: typeof Schema_String.Type;
  readonly propertyAlias?: typeof Schema_String.Type;
  readonly startTimeInSeconds: typeof Schema_Number.Type;
  readonly startTimeOffsetInNanos?: typeof Schema_Number.Type;
  readonly endTimeInSeconds: typeof Schema_Number.Type;
  readonly endTimeOffsetInNanos?: typeof Schema_Number.Type;
  readonly quality: Quality;
  readonly intervalInSeconds: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly type: typeof Schema_String.Type;
  readonly intervalWindowInSeconds?: typeof Schema_Number.Type;
};

export const GetAssetPropertyAggregatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      aggregateTypes: Schema_Array(AggregateType).check(Schema_isMinLength(1)),
      resolution: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(3),
        schemaPattern_33,
      ),
      qualities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Quality).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      startDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      timeOrdering: Schema_optionalKey(optionalRestJsonMember(TimeOrdering)),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
          ),
        ),
      ),
    }),
  );

export type GetAssetPropertyAggregatesRequest = {
  readonly assetId?: typeof Schema_String.Type;
  readonly propertyId?: typeof Schema_String.Type;
  readonly propertyAlias?: typeof Schema_String.Type;
  readonly aggregateTypes: ReadonlyArray<AggregateType>;
  readonly resolution: typeof Schema_String.Type;
  readonly qualities?: ReadonlyArray<Quality>;
  readonly startDate: typeof Schema_Number.Type;
  readonly endDate: typeof Schema_Number.Type;
  readonly timeOrdering?: TimeOrdering;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const GetAssetPropertyValueHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      startDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      qualities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Quality).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      timeOrdering: Schema_optionalKey(optionalRestJsonMember(TimeOrdering)),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
          ),
        ),
      ),
    }),
  );

export type GetAssetPropertyValueHistoryRequest = {
  readonly assetId?: typeof Schema_String.Type;
  readonly propertyId?: typeof Schema_String.Type;
  readonly propertyAlias?: typeof Schema_String.Type;
  readonly startDate?: typeof Schema_Number.Type;
  readonly endDate?: typeof Schema_Number.Type;
  readonly qualities?: ReadonlyArray<Quality>;
  readonly timeOrdering?: TimeOrdering;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const BatchGetAssetPropertyAggregatesEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      assetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      aggregateTypes: Schema_Array(AggregateType).check(Schema_isMinLength(1)),
      resolution: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(3),
        schemaPattern_33,
      ),
      startDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      qualities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Quality).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      timeOrdering: Schema_optionalKey(optionalRestJsonMember(TimeOrdering)),
    }).annotate({ identifier: "BatchGetAssetPropertyAggregatesEntry" }),
  );

export type BatchGetAssetPropertyAggregatesEntry = {
  readonly entryId: typeof Schema_String.Type;
  readonly assetId?: typeof Schema_String.Type;
  readonly propertyId?: typeof Schema_String.Type;
  readonly propertyAlias?: typeof Schema_String.Type;
  readonly aggregateTypes: ReadonlyArray<AggregateType>;
  readonly resolution: typeof Schema_String.Type;
  readonly startDate: typeof Schema_Number.Type;
  readonly endDate: typeof Schema_Number.Type;
  readonly qualities?: ReadonlyArray<Quality>;
  readonly timeOrdering?: TimeOrdering;
};

export const BatchGetAssetPropertyValueHistoryEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      assetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      propertyAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      startDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      qualities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Quality).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      timeOrdering: Schema_optionalKey(optionalRestJsonMember(TimeOrdering)),
    }).annotate({ identifier: "BatchGetAssetPropertyValueHistoryEntry" }),
  );

export type BatchGetAssetPropertyValueHistoryEntry = {
  readonly entryId: typeof Schema_String.Type;
  readonly assetId?: typeof Schema_String.Type;
  readonly propertyId?: typeof Schema_String.Type;
  readonly propertyAlias?: typeof Schema_String.Type;
  readonly startDate?: typeof Schema_Number.Type;
  readonly endDate?: typeof Schema_Number.Type;
  readonly qualities?: ReadonlyArray<Quality>;
  readonly timeOrdering?: TimeOrdering;
};

export const AssociateDataSegmentEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceDatasetId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    timeSeriesId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(73),
    ),
    startTimestamp: TimeInNanos,
    endTimestamp: TimeInNanos,
  }).annotate({ identifier: "AssociateDataSegmentEntry" }),
);

export type AssociateDataSegmentEntry = {
  readonly sourceDatasetId: typeof Schema_String.Type;
  readonly timeSeriesId: typeof Schema_String.Type;
  readonly startTimestamp: TimeInNanos;
  readonly endTimestamp: TimeInNanos;
};

export const DeleteDataSegmentEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeSeriesId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    startTimestamp: TimeInNanos,
    endTimestamp: TimeInNanos,
  }).annotate({ identifier: "DeleteDataSegmentEntry" }),
);

export type DeleteDataSegmentEntry = {
  readonly timeSeriesId: typeof Schema_String.Type;
  readonly startTimestamp: TimeInNanos;
  readonly endTimestamp: TimeInNanos;
};

export const DisassociateDataSegmentEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceDatasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      timeSeriesId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(73),
      ),
      startTimestamp: TimeInNanos,
      endTimestamp: TimeInNanos,
    }).annotate({ identifier: "DisassociateDataSegmentEntry" }),
);

export type DisassociateDataSegmentEntry = {
  readonly sourceDatasetId: typeof Schema_String.Type;
  readonly timeSeriesId: typeof Schema_String.Type;
  readonly startTimestamp: TimeInNanos;
  readonly endTimestamp: TimeInNanos;
};

export const SearchResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    searchId: Schema_String.check(
      Schema_isMinCodePoints(23),
      Schema_isMaxCodePoints(36),
      schemaPattern_30,
    ),
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    datasetId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_21,
    ),
    timeSeriesId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(73),
    ),
    startTimestamp: TimeInNanos,
    endTimestamp: TimeInNanos,
    topTimestamp: TimeInNanos,
    score: Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
  }).annotate({ identifier: "SearchResult" }),
);

export type SearchResult = {
  readonly searchId: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly timeSeriesId: typeof Schema_String.Type;
  readonly startTimestamp: TimeInNanos;
  readonly endTimestamp: TimeInNanos;
  readonly topTimestamp: TimeInNanos;
  readonly score: typeof Schema_Number.Type;
};

export const DataSegmentRelationshipSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      targetDatasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      sourceDatasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      timeSeriesId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(73),
      ),
      startTimestamp: TimeInNanos,
      endTimestamp: TimeInNanos,
    }).annotate({ identifier: "DataSegmentRelationshipSummary" }),
);

export type DataSegmentRelationshipSummary = {
  readonly targetDatasetId: typeof Schema_String.Type;
  readonly sourceDatasetId: typeof Schema_String.Type;
  readonly timeSeriesId: typeof Schema_String.Type;
  readonly startTimestamp: TimeInNanos;
  readonly endTimestamp: TimeInNanos;
};

export const SessionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionStartTimestamp: TimeInNanos,
    sessionEndTimestamp: TimeInNanos,
  }).annotate({ identifier: "SessionConfig" }),
);

export type SessionConfig = {
  readonly sessionStartTimestamp: TimeInNanos;
  readonly sessionEndTimestamp: TimeInNanos;
};

export const TimeInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: TimeInNanos,
    endTime: TimeInNanos,
  }).annotate({ identifier: "TimeInterval" }),
);

export type TimeInterval = {
  readonly startTime: TimeInNanos;
  readonly endTime: TimeInNanos;
};

export const TrimSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: TimeInNanos,
    endTime: TimeInNanos,
  }).annotate({ identifier: "TrimSettings" }),
);

export type TrimSettings = {
  readonly startTime: TimeInNanos;
  readonly endTime: TimeInNanos;
};

export const EnrichmentTrimSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: TimeInNanos,
    endTime: TimeInNanos,
  }).annotate({ identifier: "EnrichmentTrimSettings" }),
);

export type EnrichmentTrimSettings = {
  readonly startTime: TimeInNanos;
  readonly endTime: TimeInNanos;
};

export const GetCaptureDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    startTime: TimeInNanos,
    endTime: TimeInNanos,
    timeSeriesId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(73),
        ),
      ),
    ),
    propertyAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    formatSettings: Schema_optionalKey(optionalRestJsonMember(FormatSettings)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }),
);

export type GetCaptureDataRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly startTime: TimeInNanos;
  readonly endTime: TimeInNanos;
  readonly timeSeriesId?: typeof Schema_String.Type;
  readonly propertyAlias?: typeof Schema_String.Type;
  readonly formatSettings?: FormatSettings;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetCaptureDataResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      data: Schema_String,
      startTime: TimeInNanos,
      endTime: TimeInNanos,
      dataType: VideoDataType,
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type GetCaptureDataResponseContent = {
  readonly data: typeof Schema_String.Type;
  readonly startTime: TimeInNanos;
  readonly endTime: TimeInNanos;
  readonly dataType: VideoDataType;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetQueryResultsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      columnInfo: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ColumnInformation)),
      ),
      rows: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Array(
              Schema_String.check(
                Schema_isMinCodePoints(0),
                Schema_isMaxCodePoints(1048576),
              ),
            ),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type GetQueryResultsResponseContent = {
  readonly columnInfo?: ReadonlyArray<ColumnInformation>;
  readonly rows?: ReadonlyArray<ReadonlyArray<typeof Schema_String.Type>>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAccessPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identityType: Schema_optionalKey(optionalRestJsonMember(IdentityType)),
    identityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_34,
        ),
      ),
    ),
    resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    resourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    iamArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_24,
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListAccessPoliciesRequest = {
  readonly identityType?: IdentityType;
  readonly identityId?: typeof Schema_String.Type;
  readonly resourceType?: ResourceType;
  readonly resourceId?: typeof Schema_String.Type;
  readonly iamArn?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListActionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetResourceType: TargetResourceType,
    targetResourceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    resolveToResourceType: Schema_optionalKey(
      optionalRestJsonMember(ResolveToResourceType),
    ),
    resolveToResourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListActionsRequest = {
  readonly targetResourceType: TargetResourceType;
  readonly targetResourceId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly resolveToResourceType?: ResolveToResourceType;
  readonly resolveToResourceId?: typeof Schema_String.Type;
};

export const ListExecutionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetResourceType: TargetResourceType,
    targetResourceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    resolveToResourceType: Schema_optionalKey(
      optionalRestJsonMember(ResolveToResourceType),
    ),
    resolveToResourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    actionType: Schema_optionalKey(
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

export type ListExecutionsRequest = {
  readonly targetResourceType: TargetResourceType;
  readonly targetResourceId: typeof Schema_String.Type;
  readonly resolveToResourceType?: ResolveToResourceType;
  readonly resolveToResourceId?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly actionType?: typeof Schema_String.Type;
};

export const ListAssetModelPropertiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      filter: Schema_optionalKey(
        optionalRestJsonMember(ListAssetModelPropertiesFilter),
      ),
      assetModelVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
      ),
    }),
);

export type ListAssetModelPropertiesRequest = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filter?: ListAssetModelPropertiesFilter;
  readonly assetModelVersion?: typeof Schema_String.Type;
};

export const ListAssetPropertiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    filter: Schema_optionalKey(
      optionalRestJsonMember(ListAssetPropertiesFilter),
    ),
  }),
);

export type ListAssetPropertiesRequest = {
  readonly assetId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filter?: ListAssetPropertiesFilter;
};

export const ListAssetRelationshipsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assetId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      traversalType: TraversalType,
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
);

export type ListAssetRelationshipsRequest = {
  readonly assetId: typeof Schema_String.Type;
  readonly traversalType: TraversalType;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListAssetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    assetModelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(13),
          Schema_isMaxCodePoints(139),
          schemaPattern,
        ),
      ),
    ),
    filter: Schema_optionalKey(optionalRestJsonMember(ListAssetsFilter)),
  }),
);

export type ListAssetsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly assetModelId?: typeof Schema_String.Type;
  readonly filter?: ListAssetsFilter;
};

export const ListAssociatedAssetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assetId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      hierarchyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(13),
            Schema_isMaxCodePoints(139),
            schemaPattern,
          ),
        ),
      ),
      traversalDirection: Schema_optionalKey(
        optionalRestJsonMember(TraversalDirection),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
);

export type ListAssociatedAssetsRequest = {
  readonly assetId: typeof Schema_String.Type;
  readonly hierarchyId?: typeof Schema_String.Type;
  readonly traversalDirection?: TraversalDirection;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListBulkImportJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    filter: Schema_optionalKey(
      optionalRestJsonMember(ListBulkImportJobsFilter),
    ),
    workspaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type ListBulkImportJobsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filter?: ListBulkImportJobsFilter;
  readonly workspaceName?: typeof Schema_String.Type;
};

export const ListCompositionRelationshipsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      compositionRelationshipSummaries: Schema_Array(
        CompositionRelationshipSummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListCompositionRelationshipsResponseContent = {
  readonly compositionRelationshipSummaries: ReadonlyArray<CompositionRelationshipSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListComputationModelsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      computationModelType: Schema_optionalKey(
        optionalRestJsonMember(ComputationModelType),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
);

export type ListComputationModelsRequest = {
  readonly computationModelType?: ComputationModelType;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDashboardsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dashboardSummaries: Schema_Array(DashboardSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListDashboardsResponseContent = {
  readonly dashboardSummaries: ReadonlyArray<DashboardSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetExportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      filter: Schema_optionalKey(
        optionalRestJsonMember(DatasetExportJobFilter),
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type ListDatasetExportJobsRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly filter?: DatasetExportJobFilter;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceType: DatasetSourceType,
    workspaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    datasetType: Schema_optionalKey(optionalRestJsonMember(DatasetTypeEnum)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListDatasetsRequest = {
  readonly sourceType: DatasetSourceType;
  readonly workspaceName?: typeof Schema_String.Type;
  readonly datasetType?: DatasetTypeEnum;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListInterfaceRelationshipsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      interfaceRelationshipSummaries: Schema_Array(
        InterfaceRelationshipSummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListInterfaceRelationshipsResponseContent = {
  readonly interfaceRelationshipSummaries: ReadonlyArray<InterfaceRelationshipSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListProjectsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      projectSummaries: Schema_Array(ProjectSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListProjectsResponseContent = {
  readonly projectSummaries: ReadonlyArray<ProjectSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTimeSeriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    assetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(13),
          Schema_isMaxCodePoints(139),
          schemaPattern,
        ),
      ),
    ),
    aliasPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_3),
      ),
    ),
    timeSeriesType: Schema_optionalKey(
      optionalRestJsonMember(ListTimeSeriesType),
    ),
    workspaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type ListTimeSeriesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly assetId?: typeof Schema_String.Type;
  readonly aliasPrefix?: typeof Schema_String.Type;
  readonly timeSeriesType?: ListTimeSeriesType;
  readonly workspaceName?: typeof Schema_String.Type;
};

export const UpdateAssetPropertyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
    propertyId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
    propertyAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_3),
      ),
    ),
    propertyNotificationState: Schema_optionalKey(
      optionalRestJsonMember(PropertyNotificationState),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    propertyUnit: Schema_optionalKey(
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

export type UpdateAssetPropertyRequest = {
  readonly assetId: typeof Schema_String.Type;
  readonly propertyId: typeof Schema_String.Type;
  readonly propertyAlias?: typeof Schema_String.Type;
  readonly propertyNotificationState?: PropertyNotificationState;
  readonly clientToken?: typeof Schema_String.Type;
  readonly propertyUnit?: typeof Schema_String.Type;
};

export const PropertyNotification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topic: Schema_String,
    state: PropertyNotificationState,
  }).annotate({ identifier: "PropertyNotification" }),
);

export type PropertyNotification = {
  readonly topic: typeof Schema_String.Type;
  readonly state: PropertyNotificationState;
};

export const FailedDataSegmentAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceDatasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      timeSeriesId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(73),
      ),
      startTimestamp: TimeInNanos,
      endTimestamp: TimeInNanos,
      errorCode: DataSegmentErrorCode,
      errorMessage: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
    }).annotate({ identifier: "FailedDataSegmentAssociation" }),
);

export type FailedDataSegmentAssociation = {
  readonly sourceDatasetId: typeof Schema_String.Type;
  readonly timeSeriesId: typeof Schema_String.Type;
  readonly startTimestamp: TimeInNanos;
  readonly endTimestamp: TimeInNanos;
  readonly errorCode: DataSegmentErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
};

export const FailedDataSegmentDeletion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeSeriesId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    startTimestamp: TimeInNanos,
    endTimestamp: TimeInNanos,
    errorCode: DataSegmentErrorCode,
    errorMessage: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "FailedDataSegmentDeletion" }),
);

export type FailedDataSegmentDeletion = {
  readonly timeSeriesId: typeof Schema_String.Type;
  readonly startTimestamp: TimeInNanos;
  readonly endTimestamp: TimeInNanos;
  readonly errorCode: DataSegmentErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
};

export const FailedDataSegmentDisassociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceDatasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      timeSeriesId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(73),
      ),
      startTimestamp: TimeInNanos,
      endTimestamp: TimeInNanos,
      errorCode: DataSegmentErrorCode,
      errorMessage: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
    }).annotate({ identifier: "FailedDataSegmentDisassociation" }),
);

export type FailedDataSegmentDisassociation = {
  readonly sourceDatasetId: typeof Schema_String.Type;
  readonly timeSeriesId: typeof Schema_String.Type;
  readonly startTimestamp: TimeInNanos;
  readonly endTimestamp: TimeInNanos;
  readonly errorCode: DataSegmentErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
};

export const AssetErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    code: AssetErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "AssetErrorDetails" }),
);

export type AssetErrorDetails = {
  readonly assetId: typeof Schema_String.Type;
  readonly code: AssetErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const BatchGetAssetPropertyAggregatesErrorEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errorCode: BatchGetAssetPropertyAggregatesErrorCode,
      errorMessage: Schema_String,
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
    }).annotate({ identifier: "BatchGetAssetPropertyAggregatesErrorEntry" }),
  );

export type BatchGetAssetPropertyAggregatesErrorEntry = {
  readonly errorCode: BatchGetAssetPropertyAggregatesErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
  readonly entryId: typeof Schema_String.Type;
};

export const BatchGetAssetPropertyAggregatesErrorInfo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errorCode: BatchGetAssetPropertyAggregatesErrorCode,
      errorTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "BatchGetAssetPropertyAggregatesErrorInfo" }),
  );

export type BatchGetAssetPropertyAggregatesErrorInfo = {
  readonly errorCode: BatchGetAssetPropertyAggregatesErrorCode;
  readonly errorTimestamp: typeof Schema_Number.Type;
};

export const BatchGetAssetPropertyValueErrorEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errorCode: BatchGetAssetPropertyValueErrorCode,
      errorMessage: Schema_String,
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
    }).annotate({ identifier: "BatchGetAssetPropertyValueErrorEntry" }),
  );

export type BatchGetAssetPropertyValueErrorEntry = {
  readonly errorCode: BatchGetAssetPropertyValueErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
  readonly entryId: typeof Schema_String.Type;
};

export const BatchGetAssetPropertyValueErrorInfo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errorCode: BatchGetAssetPropertyValueErrorCode,
      errorTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "BatchGetAssetPropertyValueErrorInfo" }),
  );

export type BatchGetAssetPropertyValueErrorInfo = {
  readonly errorCode: BatchGetAssetPropertyValueErrorCode;
  readonly errorTimestamp: typeof Schema_Number.Type;
};

export const BatchGetAssetPropertyValueHistoryErrorEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errorCode: BatchGetAssetPropertyValueHistoryErrorCode,
      errorMessage: Schema_String,
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
    }).annotate({ identifier: "BatchGetAssetPropertyValueHistoryErrorEntry" }),
  );

export type BatchGetAssetPropertyValueHistoryErrorEntry = {
  readonly errorCode: BatchGetAssetPropertyValueHistoryErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
  readonly entryId: typeof Schema_String.Type;
};

export const BatchGetAssetPropertyValueHistoryErrorInfo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errorCode: BatchGetAssetPropertyValueHistoryErrorCode,
      errorTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "BatchGetAssetPropertyValueHistoryErrorInfo" }),
  );

export type BatchGetAssetPropertyValueHistoryErrorInfo = {
  readonly errorCode: BatchGetAssetPropertyValueHistoryErrorCode;
  readonly errorTimestamp: typeof Schema_Number.Type;
};

export const Identity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    user: Schema_optionalKey(optionalRestJsonMember(UserIdentity)),
    group: Schema_optionalKey(optionalRestJsonMember(GroupIdentity)),
    iamUser: Schema_optionalKey(optionalRestJsonMember(IAMUserIdentity)),
    iamRole: Schema_optionalKey(optionalRestJsonMember(IAMRoleIdentity)),
  }).annotate({ identifier: "Identity" }),
);

export type Identity = {
  readonly user?: UserIdentity;
  readonly group?: GroupIdentity;
  readonly iamUser?: IAMUserIdentity;
  readonly iamRole?: IAMRoleIdentity;
};

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portal: Schema_optionalKey(optionalRestJsonMember(PortalResource)),
    project: Schema_optionalKey(optionalRestJsonMember(ProjectResource)),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = {
  readonly portal?: PortalResource;
  readonly project?: ProjectResource;
};

export const ComputationModelConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      anomalyDetection: Schema_optionalKey(
        optionalRestJsonMember(ComputationModelAnomalyDetectionConfiguration),
      ),
    }).annotate({ identifier: "ComputationModelConfiguration" }),
);

export type ComputationModelConfiguration = {
  readonly anomalyDetection?: ComputationModelAnomalyDetectionConfiguration;
};

export const ImageFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    data: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1500000),
    ),
    type: ImageFileType,
  }).annotate({ identifier: "ImageFile" }),
);

export type ImageFile = {
  readonly data: typeof Schema_String.Type;
  readonly type: ImageFileType;
};

export const PortalTypeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PortalTypeEntry).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "PortalTypeConfiguration",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PortalTypeConfiguration = Readonly<
  Record<typeof Schema_String.Type, PortalTypeEntry>
>;

export const VariableValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    propertyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    hierarchyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    propertyPath: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetModelPropertyPathSegment)),
    ),
  }).annotate({ identifier: "VariableValue" }),
);

export type VariableValue = {
  readonly propertyId?: typeof Schema_String.Type;
  readonly hierarchyId?: typeof Schema_String.Type;
  readonly propertyPath?: ReadonlyArray<AssetModelPropertyPathSegment>;
};

export const CompositionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    compositionRelationship: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CompositionRelationshipItem)),
    ),
  }).annotate({ identifier: "CompositionDetails" }),
);

export type CompositionDetails = {
  readonly compositionRelationship?: ReadonlyArray<CompositionRelationshipItem>;
};

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: ExecutionState,
  }).annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = {
  readonly state: ExecutionState;
};

export const LoggingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    level: LoggingLevel,
  }).annotate({ identifier: "LoggingOptions" }),
);

export type LoggingOptions = {
  readonly level: LoggingLevel;
};

export const MultiLayerStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customerManagedS3Storage: CustomerManagedS3Storage,
  }).annotate({ identifier: "MultiLayerStorage" }),
);

export type MultiLayerStorage = {
  readonly customerManagedS3Storage: CustomerManagedS3Storage;
};

export const Row: Schema_Codec<Row> = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    data: Schema_Array(Datum),
  }).annotate({ identifier: "Row" }),
);

export type Row = {
  readonly data: ReadonlyArray<Datum>;
};

export const AggregatedValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    quality: Schema_optionalKey(optionalRestJsonMember(Quality)),
    value: Aggregates,
  }).annotate({ identifier: "AggregatedValue" }),
);

export type AggregatedValue = {
  readonly timestamp: typeof Schema_Number.Type;
  readonly quality?: Quality;
  readonly value: Aggregates;
};

export const AssetRelationshipSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hierarchyInfo: Schema_optionalKey(
      optionalRestJsonMember(AssetHierarchyInfo),
    ),
    relationshipType: AssetRelationshipType,
  }).annotate({ identifier: "AssetRelationshipSummary" }),
);

export type AssetRelationshipSummary = {
  readonly hierarchyInfo?: AssetHierarchyInfo;
  readonly relationshipType: AssetRelationshipType;
};

export const DataBindingValueFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    asset: Schema_optionalKey(optionalRestJsonMember(AssetBindingValueFilter)),
    assetModel: Schema_optionalKey(
      optionalRestJsonMember(AssetModelBindingValueFilter),
    ),
    assetProperty: Schema_optionalKey(
      optionalRestJsonMember(AssetPropertyBindingValueFilter),
    ),
    assetModelProperty: Schema_optionalKey(
      optionalRestJsonMember(AssetModelPropertyBindingValueFilter),
    ),
  }).annotate({ identifier: "DataBindingValueFilter" }),
);

export type DataBindingValueFilter = {
  readonly asset?: AssetBindingValueFilter;
  readonly assetModel?: AssetModelBindingValueFilter;
  readonly assetProperty?: AssetPropertyBindingValueFilter;
  readonly assetModelProperty?: AssetModelPropertyBindingValueFilter;
};

export const BatchPutAssetPropertyError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: BatchPutAssetPropertyValueErrorCode,
    errorMessage: Schema_String,
    timestamps: Schema_Array(TimeInNanos),
  }).annotate({ identifier: "BatchPutAssetPropertyError" }),
);

export type BatchPutAssetPropertyError = {
  readonly errorCode: BatchPutAssetPropertyValueErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
  readonly timestamps: ReadonlyArray<TimeInNanos>;
};

export const WorkspaceErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: ErrorCode,
    message: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "WorkspaceErrorDetails" }),
);

export type WorkspaceErrorDetails = {
  readonly code: ErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const ConfigurationErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: ErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "ConfigurationErrorDetails" }),
);

export type ConfigurationErrorDetails = {
  readonly code: ErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const ComputationModelDataBindingValue: Schema_Codec<ComputationModelDataBindingValue> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelProperty: Schema_optionalKey(
        optionalRestJsonMember(AssetModelPropertyBindingValue),
      ),
      assetProperty: Schema_optionalKey(
        optionalRestJsonMember(AssetPropertyBindingValue),
      ),
      list: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_suspend(
              (): Schema_Codec<ComputationModelDataBindingValue> =>
                ComputationModelDataBindingValue,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "ComputationModelDataBindingValue" }),
  );

export type ComputationModelDataBindingValue = {
  readonly assetModelProperty?: AssetModelPropertyBindingValue;
  readonly assetProperty?: AssetPropertyBindingValue;
  readonly list?: ReadonlyArray<ComputationModelDataBindingValue>;
};

export const DataBindingValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetModelProperty: Schema_optionalKey(
      optionalRestJsonMember(AssetModelPropertyBindingValue),
    ),
    assetProperty: Schema_optionalKey(
      optionalRestJsonMember(AssetPropertyBindingValue),
    ),
  }).annotate({ identifier: "DataBindingValue" }),
);

export type DataBindingValue = {
  readonly assetModelProperty?: AssetModelPropertyBindingValue;
  readonly assetProperty?: AssetPropertyBindingValue;
};

export const SourceDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kendra: Schema_optionalKey(optionalRestJsonMember(KendraSourceDetail)),
  }).annotate({ identifier: "SourceDetail" }),
);

export type SourceDetail = {
  readonly kendra?: KendraSourceDetail;
};

export const GreengrassV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    coreDeviceThingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_38,
    ),
    coreDeviceOperatingSystem: Schema_optionalKey(
      optionalRestJsonMember(CoreDeviceOperatingSystem),
    ),
  }).annotate({ identifier: "GreengrassV2" }),
);

export type GreengrassV2 = {
  readonly coreDeviceThingName: typeof Schema_String.Type;
  readonly coreDeviceOperatingSystem?: CoreDeviceOperatingSystem;
};

export const ResourceError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(optionalRestJsonMember(ResourceErrorCode)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ResourceError" }),
);

export type ResourceError = {
  readonly code?: ResourceErrorCode;
  readonly message?: typeof Schema_String.Type;
};

export const MonitorErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(optionalRestJsonMember(MonitorErrorCode)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MonitorErrorDetails" }),
);

export type MonitorErrorDetails = {
  readonly code?: MonitorErrorCode;
  readonly message?: typeof Schema_String.Type;
};

export const DatasetEnrichmentEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: DatasetEnrichmentStatus,
    lastEnrichedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DatasetEnrichmentEntry" }),
);

export type DatasetEnrichmentEntry = {
  readonly status: DatasetEnrichmentStatus;
  readonly lastEnrichedAt?: typeof Schema_Number.Type;
};

export const ColumnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scalarType: Schema_optionalKey(optionalRestJsonMember(ScalarType)),
  }).annotate({ identifier: "ColumnType" }),
);

export type ColumnType = {
  readonly scalarType?: ScalarType;
};

export const DataSegmentEnrichment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: EnrichmentStatus,
    lastEnrichedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DataSegmentEnrichment" }),
);

export type DataSegmentEnrichment = {
  readonly status: EnrichmentStatus;
  readonly lastEnrichedAt?: typeof Schema_Number.Type;
};

export const DetailedError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: DetailedErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "DetailedError" }),
);

export type DetailedError = {
  readonly code: DetailedErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const Csv = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    columnNames: Schema_Array(ColumnName),
  }).annotate({ identifier: "Csv" }),
);

export type Csv = {
  readonly columnNames: ReadonlyArray<ColumnName>;
};

export const EphemeralStorageConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      storageClass: StorageClass,
      storageSizeInGiB: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(16384).annotate({
          expected: "a value less than or equal to 16384",
        }),
      ),
    }).annotate({ identifier: "EphemeralStorageConfiguration" }),
);

export type EphemeralStorageConfiguration = {
  readonly storageClass: StorageClass;
  readonly storageSizeInGiB: typeof Schema_Number.Type;
};

export const DetailedPipelineError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: DetailedPipelineErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "DetailedPipelineError" }),
);

export type DetailedPipelineError = {
  readonly code: DetailedPipelineErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const MountSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3AccessPoint: S3AccessPointSource,
      }).annotate({ title: "s3AccessPoint" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MountSource" }),
);

export type MountSource = {
  readonly s3AccessPoint: S3AccessPointSource;
};

export const PropertyValueNullValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    valueType: RawValueType,
  }).annotate({ identifier: "PropertyValueNullValue" }),
);

export type PropertyValueNullValue = {
  readonly valueType: RawValueType;
};

export const MetricProcessingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    computeLocation: ComputeLocation,
  }).annotate({ identifier: "MetricProcessingConfig" }),
);

export type MetricProcessingConfig = {
  readonly computeLocation: ComputeLocation;
};

export const MetricWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tumbling: Schema_optionalKey(optionalRestJsonMember(TumblingWindow)),
  }).annotate({ identifier: "MetricWindow" }),
);

export type MetricWindow = {
  readonly tumbling?: TumblingWindow;
};

export const ForwardingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: ForwardingConfigState,
  }).annotate({ identifier: "ForwardingConfig" }),
);

export type ForwardingConfig = {
  readonly state: ForwardingConfigState;
};

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    location: Schema_optionalKey(optionalRestJsonMember(Location)),
  }).annotate({ identifier: "Source" }),
);

export type Source = {
  readonly arn?: typeof Schema_String.Type;
  readonly location?: Location;
};

export const ListQueriesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queries: Schema_Array(QuerySummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }),
);

export type ListQueriesResponseContent = {
  readonly queries: ReadonlyArray<QuerySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
      applications: Schema_Array(ApplicationSummary),
    }),
);

export type ListApplicationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly applications: ReadonlyArray<ApplicationSummary>;
};

export const ListAssetModelCompositeModelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelCompositeModelSummaries: Schema_Array(
        AssetModelCompositeModelSummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListAssetModelCompositeModelsResponseContent = {
  readonly assetModelCompositeModelSummaries: ReadonlyArray<AssetModelCompositeModelSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBulkImportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobSummaries: Schema_Array(JobSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListBulkImportJobsResponseContent = {
  readonly jobSummaries: ReadonlyArray<JobSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreatePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    pipelineName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    computations: Schema_Array(ComputeNode).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreatePipelineRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly pipelineName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly environmentVariables?: EnvironmentVariablesMap;
  readonly computations: ReadonlyArray<ComputeNode>;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdatePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    pipelineName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    computations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ComputeNode).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
  }),
);

export type UpdatePipelineRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly pipelineName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly environmentVariables?: EnvironmentVariablesMap;
  readonly computations?: ReadonlyArray<ComputeNode>;
};

export const ExecutionEnvironmentVariables = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      global: Schema_optionalKey(
        optionalRestJsonMember(EnvironmentVariablesMap),
      ),
      computeNodes: Schema_optionalKey(
        optionalRestJsonMember(ComputeNodeEnvironmentVariablesMap),
      ),
    }).annotate({
      identifier: "ExecutionEnvironmentVariables",
      format: "password",
    }),
);

export type ExecutionEnvironmentVariables = {
  readonly global?: EnvironmentVariablesMap;
  readonly computeNodes?: ComputeNodeEnvironmentVariablesMap;
};

export const ListActionsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionSummaries: Schema_Array(ActionSummary),
    nextToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_7,
    ),
  }),
);

export type ListActionsResponseContent = {
  readonly actionSummaries: ReadonlyArray<ActionSummary>;
  readonly nextToken: typeof Schema_String.Type;
};

export const ListComputationModelResolveToResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      computationModelResolveToResourceSummaries: Schema_Array(
        ComputationModelResolveToResourceSummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListComputationModelResolveToResourcesResponseContent = {
  readonly computationModelResolveToResourceSummaries: ReadonlyArray<ComputationModelResolveToResourceSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const PutAssetModelInterfaceRelationshipRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      interfaceAssetModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      propertyMappingConfiguration: PropertyMappingConfiguration,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type PutAssetModelInterfaceRelationshipRequest = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly interfaceAssetModelId: typeof Schema_String.Type;
  readonly propertyMappingConfiguration: PropertyMappingConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ListDatasetExportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobs: Schema_Array(ExportJobSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type ListDatasetExportJobsResponseContent = {
  readonly jobs: ReadonlyArray<ExportJobSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    workspaceDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    encryptionConfiguration: WorkspaceEncryptionConfiguration,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateWorkspaceRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly workspaceDescription?: typeof Schema_String.Type;
  readonly encryptionConfiguration: WorkspaceEncryptionConfiguration;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    workspaceDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    encryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WorkspaceEncryptionConfiguration),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateWorkspaceRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly workspaceDescription?: typeof Schema_String.Type;
  readonly encryptionConfiguration?: WorkspaceEncryptionConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ListEnrichmentJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobs: Schema_Array(EnrichmentJobSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListEnrichmentJobsResponseContent = {
  readonly jobs: ReadonlyArray<EnrichmentJobSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSearchesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
    listSearchesFilters: Schema_optionalKey(
      optionalRestJsonMember(ListSearchesFilters),
    ),
  }),
);

export type ListSearchesRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly listSearchesFilters?: ListSearchesFilters;
};

export const ListSearchesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      searchSummaries: Schema_Array(SearchSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListSearchesResponseContent = {
  readonly searchSummaries: ReadonlyArray<SearchSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTimeSeriesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TimeSeriesSummaries: Schema_Array(TimeSeriesSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
      workspaceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type ListTimeSeriesResponseContent = {
  readonly TimeSeriesSummaries: ReadonlyArray<TimeSeriesSummary>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly workspaceName?: typeof Schema_String.Type;
};

export const BatchGetAssetPropertyAggregatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entries: Schema_Array(BatchGetAssetPropertyAggregatesEntry),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
          ),
        ),
      ),
    }),
  );

export type BatchGetAssetPropertyAggregatesRequest = {
  readonly entries: ReadonlyArray<BatchGetAssetPropertyAggregatesEntry>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const BatchGetAssetPropertyValueHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entries: Schema_Array(BatchGetAssetPropertyValueHistoryEntry),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
          ),
        ),
      ),
    }),
  );

export type BatchGetAssetPropertyValueHistoryRequest = {
  readonly entries: ReadonlyArray<BatchGetAssetPropertyValueHistoryEntry>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const BatchAssociateDataSegmentsToDatasetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      associateDataSegmentEntries: Schema_Array(AssociateDataSegmentEntry),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type BatchAssociateDataSegmentsToDatasetRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly associateDataSegmentEntries: ReadonlyArray<AssociateDataSegmentEntry>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const BatchDeleteDatasetDataSegmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      deleteDataSegmentEntries: Schema_Array(DeleteDataSegmentEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type BatchDeleteDatasetDataSegmentsRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly deleteDataSegmentEntries: ReadonlyArray<DeleteDataSegmentEntry>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const BatchDisassociateDataSegmentsFromDatasetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      disassociateDataSegmentEntries: Schema_Array(
        DisassociateDataSegmentEntry,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type BatchDisassociateDataSegmentsFromDatasetRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly disassociateDataSegmentEntries: ReadonlyArray<DisassociateDataSegmentEntry>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const GetSearchResultsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      searchResults: Schema_Array(SearchResult),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type GetSearchResultsResponseContent = {
  readonly searchResults: ReadonlyArray<SearchResult>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetDataSegmentRelationshipsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataSegmentRelationshipSummaries: Schema_Array(
        DataSegmentRelationshipSummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListDatasetDataSegmentRelationshipsResponseContent = {
  readonly dataSegmentRelationshipSummaries: ReadonlyArray<DataSegmentRelationshipSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const DatasetConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    session: Schema_optionalKey(optionalRestJsonMember(SessionConfig)),
  }).annotate({ identifier: "DatasetConfig" }),
);

export type DatasetConfig = {
  readonly session?: SessionConfig;
};

export const SearchFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeSeriesIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(73),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
    datasetIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_21,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
    timeIntervals: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TimeInterval).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "SearchFilters" }),
);

export type SearchFilters = {
  readonly timeSeriesIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly datasetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly timeIntervals?: ReadonlyArray<TimeInterval>;
};

export const TimeseriesItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeSeriesId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(73),
        ),
      ),
    ),
    propertyAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    trimSettings: Schema_optionalKey(optionalRestJsonMember(TrimSettings)),
    formatSettings: Schema_optionalKey(optionalRestJsonMember(FormatSettings)),
  }).annotate({ identifier: "TimeseriesItem" }),
);

export type TimeseriesItem = {
  readonly timeSeriesId?: typeof Schema_String.Type;
  readonly propertyAlias?: typeof Schema_String.Type;
  readonly trimSettings?: TrimSettings;
  readonly formatSettings?: FormatSettings;
};

export const DatasetItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_21,
    ),
    trimSettings: Schema_optionalKey(optionalRestJsonMember(TrimSettings)),
    exportDataTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ExportDataType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      ),
    ),
  }).annotate({ identifier: "DatasetItem" }),
);

export type DatasetItem = {
  readonly datasetId: typeof Schema_String.Type;
  readonly trimSettings?: TrimSettings;
  readonly exportDataTypes?: ReadonlyArray<ExportDataType>;
};

export const EventDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    timeSeriesId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(73),
        ),
      ),
    ),
    propertyAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    trimSettings: EnrichmentTrimSettings,
  }).annotate({ identifier: "EventDetection" }),
);

export type EventDetection = {
  readonly datasetId: typeof Schema_String.Type;
  readonly timeSeriesId?: typeof Schema_String.Type;
  readonly propertyAlias?: typeof Schema_String.Type;
  readonly trimSettings: EnrichmentTrimSettings;
};

export const AssetProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_3),
      ),
    ),
    notification: Schema_optionalKey(
      optionalRestJsonMember(PropertyNotification),
    ),
    dataType: PropertyDataType,
    dataTypeSpec: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    unit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    path: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetPropertyPathSegment)),
    ),
  }).annotate({ identifier: "AssetProperty" }),
);

export type AssetProperty = {
  readonly id: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly alias?: typeof Schema_String.Type;
  readonly notification?: PropertyNotification;
  readonly dataType: PropertyDataType;
  readonly dataTypeSpec?: typeof Schema_String.Type;
  readonly unit?: typeof Schema_String.Type;
  readonly path?: ReadonlyArray<AssetPropertyPathSegment>;
};

export const AssetPropertySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_3),
      ),
    ),
    unit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    notification: Schema_optionalKey(
      optionalRestJsonMember(PropertyNotification),
    ),
    assetCompositeModelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    path: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetPropertyPathSegment)),
    ),
  }).annotate({ identifier: "AssetPropertySummary" }),
);

export type AssetPropertySummary = {
  readonly id: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly alias?: typeof Schema_String.Type;
  readonly unit?: typeof Schema_String.Type;
  readonly notification?: PropertyNotification;
  readonly assetCompositeModelId?: typeof Schema_String.Type;
  readonly path?: ReadonlyArray<AssetPropertyPathSegment>;
};

export const BatchAssociateDataSegmentsToDatasetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      datasetVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      failedAssociations: Schema_Array(FailedDataSegmentAssociation),
    }),
  );

export type BatchAssociateDataSegmentsToDatasetResponseContent = {
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetVersion: typeof Schema_String.Type;
  readonly failedAssociations: ReadonlyArray<FailedDataSegmentAssociation>;
};

export const BatchDeleteDatasetDataSegmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      datasetVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      errors: Schema_Array(FailedDataSegmentDeletion),
    }),
  );

export type BatchDeleteDatasetDataSegmentsResponseContent = {
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetVersion: typeof Schema_String.Type;
  readonly errors: ReadonlyArray<FailedDataSegmentDeletion>;
};

export const BatchDisassociateDataSegmentsFromDatasetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      datasetVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      failedDisassociations: Schema_Array(FailedDataSegmentDisassociation),
    }),
  );

export type BatchDisassociateDataSegmentsFromDatasetResponseContent = {
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetVersion: typeof Schema_String.Type;
  readonly failedDisassociations: ReadonlyArray<FailedDataSegmentDisassociation>;
};

export const BatchAssociateProjectAssetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetErrorDetails)),
      ),
    }),
  );

export type BatchAssociateProjectAssetsResponseContent = {
  readonly errors?: ReadonlyArray<AssetErrorDetails>;
};

export const BatchDisassociateProjectAssetsResponseContent =
  BatchAssociateProjectAssetsResponseContent;

export type BatchDisassociateProjectAssetsResponseContent = {
  readonly errors?: ReadonlyArray<AssetErrorDetails>;
};

export const BatchGetAssetPropertyAggregatesSkippedEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      completionStatus: BatchEntryCompletionStatus,
      errorInfo: Schema_optionalKey(
        optionalRestJsonMember(BatchGetAssetPropertyAggregatesErrorInfo),
      ),
    }).annotate({ identifier: "BatchGetAssetPropertyAggregatesSkippedEntry" }),
  );

export type BatchGetAssetPropertyAggregatesSkippedEntry = {
  readonly entryId: typeof Schema_String.Type;
  readonly completionStatus: BatchEntryCompletionStatus;
  readonly errorInfo?: BatchGetAssetPropertyAggregatesErrorInfo;
};

export const BatchGetAssetPropertyValueSkippedEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      completionStatus: BatchEntryCompletionStatus,
      errorInfo: Schema_optionalKey(
        optionalRestJsonMember(BatchGetAssetPropertyValueErrorInfo),
      ),
    }).annotate({ identifier: "BatchGetAssetPropertyValueSkippedEntry" }),
  );

export type BatchGetAssetPropertyValueSkippedEntry = {
  readonly entryId: typeof Schema_String.Type;
  readonly completionStatus: BatchEntryCompletionStatus;
  readonly errorInfo?: BatchGetAssetPropertyValueErrorInfo;
};

export const BatchGetAssetPropertyValueHistorySkippedEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      completionStatus: BatchEntryCompletionStatus,
      errorInfo: Schema_optionalKey(
        optionalRestJsonMember(BatchGetAssetPropertyValueHistoryErrorInfo),
      ),
    }).annotate({
      identifier: "BatchGetAssetPropertyValueHistorySkippedEntry",
    }),
  );

export type BatchGetAssetPropertyValueHistorySkippedEntry = {
  readonly entryId: typeof Schema_String.Type;
  readonly completionStatus: BatchEntryCompletionStatus;
  readonly errorInfo?: BatchGetAssetPropertyValueHistoryErrorInfo;
};

export const CreateAccessPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessPolicyIdentity: Identity,
    accessPolicyResource: Resource,
    accessPolicyPermission: Permission,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateAccessPolicyRequest = {
  readonly accessPolicyIdentity: Identity;
  readonly accessPolicyResource: Resource;
  readonly accessPolicyPermission: Permission;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const DescribeAccessPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accessPolicyId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      accessPolicyArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      accessPolicyIdentity: Identity,
      accessPolicyResource: Resource,
      accessPolicyPermission: Permission,
      accessPolicyCreationDate: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
      accessPolicyLastUpdateDate: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
    }),
  );

export type DescribeAccessPolicyResponseContent = {
  readonly accessPolicyId: typeof Schema_String.Type;
  readonly accessPolicyArn: typeof Schema_String.Type;
  readonly accessPolicyIdentity: Identity;
  readonly accessPolicyResource: Resource;
  readonly accessPolicyPermission: Permission;
  readonly accessPolicyCreationDate: typeof Schema_Number.Type;
  readonly accessPolicyLastUpdateDate: typeof Schema_Number.Type;
};

export const UpdateAccessPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessPolicyId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    accessPolicyIdentity: Identity,
    accessPolicyResource: Resource,
    accessPolicyPermission: Permission,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateAccessPolicyRequest = {
  readonly accessPolicyId: typeof Schema_String.Type;
  readonly accessPolicyIdentity: Identity;
  readonly accessPolicyResource: Resource;
  readonly accessPolicyPermission: Permission;
  readonly clientToken?: typeof Schema_String.Type;
};

export const AccessPolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    identity: Identity,
    resource: Resource,
    permission: Permission,
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdateDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AccessPolicySummary" }),
);

export type AccessPolicySummary = {
  readonly id: typeof Schema_String.Type;
  readonly identity: Identity;
  readonly resource: Resource;
  readonly permission: Permission;
  readonly creationDate?: typeof Schema_Number.Type;
  readonly lastUpdateDate?: typeof Schema_Number.Type;
};

export const Image = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    file: Schema_optionalKey(optionalRestJsonMember(ImageFile)),
  }).annotate({ identifier: "Image" }),
);

export type Image = {
  readonly id?: typeof Schema_String.Type;
  readonly file?: ImageFile;
};

export const CreatePortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    portalDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    portalContactEmail: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_23,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    portalLogoImageFile: Schema_optionalKey(optionalRestJsonMember(ImageFile)),
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_24,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    portalAuthMode: Schema_optionalKey(optionalRestJsonMember(AuthMode)),
    notificationSenderEmail: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_23,
        ),
      ),
    ),
    alarms: Schema_optionalKey(optionalRestJsonMember(Alarms)),
    portalType: Schema_optionalKey(optionalRestJsonMember(PortalType)),
    portalTypeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PortalTypeConfiguration),
    ),
  }),
);

export type CreatePortalRequest = {
  readonly portalName: typeof Schema_String.Type;
  readonly portalDescription?: typeof Schema_String.Type;
  readonly portalContactEmail: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly portalLogoImageFile?: ImageFile;
  readonly roleArn: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly portalAuthMode?: AuthMode;
  readonly notificationSenderEmail?: typeof Schema_String.Type;
  readonly alarms?: Alarms;
  readonly portalType?: PortalType;
  readonly portalTypeConfiguration?: PortalTypeConfiguration;
};

export const ExpressionVariable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_35,
    ),
    value: VariableValue,
  }).annotate({ identifier: "ExpressionVariable" }),
);

export type ExpressionVariable = {
  readonly name: typeof Schema_String.Type;
  readonly value: VariableValue;
};

export const DescribeExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      executionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      actionType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      targetResource: TargetResource,
      targetResourceVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      resolveTo: Schema_optionalKey(optionalRestJsonMember(ResolveTo)),
      executionStartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      executionEndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      executionStatus: ExecutionStatus,
      executionResult: Schema_optionalKey(
        optionalRestJsonMember(ExecutionResult),
      ),
      executionDetails: Schema_optionalKey(
        optionalRestJsonMember(ExecutionDetails),
      ),
      executionEntityVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type DescribeExecutionResponseContent = {
  readonly executionId: typeof Schema_String.Type;
  readonly actionType?: typeof Schema_String.Type;
  readonly targetResource: TargetResource;
  readonly targetResourceVersion: typeof Schema_String.Type;
  readonly resolveTo?: ResolveTo;
  readonly executionStartTime: typeof Schema_Number.Type;
  readonly executionEndTime?: typeof Schema_Number.Type;
  readonly executionStatus: ExecutionStatus;
  readonly executionResult?: ExecutionResult;
  readonly executionDetails?: ExecutionDetails;
  readonly executionEntityVersion?: typeof Schema_String.Type;
};

export const ExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    actionType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    targetResource: TargetResource,
    targetResourceVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_6,
    ),
    resolveTo: Schema_optionalKey(optionalRestJsonMember(ResolveTo)),
    executionStartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    executionEndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    executionStatus: ExecutionStatus,
    executionEntityVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "ExecutionSummary" }),
);

export type ExecutionSummary = {
  readonly executionId: typeof Schema_String.Type;
  readonly actionType?: typeof Schema_String.Type;
  readonly targetResource: TargetResource;
  readonly targetResourceVersion: typeof Schema_String.Type;
  readonly resolveTo?: ResolveTo;
  readonly executionStartTime: typeof Schema_Number.Type;
  readonly executionEndTime?: typeof Schema_Number.Type;
  readonly executionStatus: ExecutionStatus;
  readonly executionEntityVersion?: typeof Schema_String.Type;
};

export const DescribeLoggingOptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      loggingOptions: LoggingOptions,
    }),
  );

export type DescribeLoggingOptionsResponseContent = {
  readonly loggingOptions: LoggingOptions;
};

export const PutLoggingOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    loggingOptions: LoggingOptions,
    workspaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type PutLoggingOptionsRequest = {
  readonly loggingOptions: LoggingOptions;
  readonly workspaceName?: typeof Schema_String.Type;
};

export const PutStorageConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      storageType: StorageType,
      multiLayerStorage: Schema_optionalKey(
        optionalRestJsonMember(MultiLayerStorage),
      ),
      disassociatedDataStorage: Schema_optionalKey(
        optionalRestJsonMember(DisassociatedDataStorageState),
      ),
      retentionPeriod: Schema_optionalKey(
        optionalRestJsonMember(RetentionPeriod),
      ),
      warmTier: Schema_optionalKey(optionalRestJsonMember(WarmTierState)),
      warmTierRetentionPeriod: Schema_optionalKey(
        optionalRestJsonMember(WarmTierRetentionPeriod),
      ),
      disallowIngestNullNaN: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type PutStorageConfigurationRequest = {
  readonly storageType: StorageType;
  readonly multiLayerStorage?: MultiLayerStorage;
  readonly disassociatedDataStorage?: DisassociatedDataStorageState;
  readonly retentionPeriod?: RetentionPeriod;
  readonly warmTier?: WarmTierState;
  readonly warmTierRetentionPeriod?: WarmTierRetentionPeriod;
  readonly disallowIngestNullNaN?: typeof Schema_Boolean.Type;
};

export const GetAssetPropertyAggregatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      aggregatedValues: Schema_Array(AggregatedValue),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type GetAssetPropertyAggregatesResponseContent = {
  readonly aggregatedValues: ReadonlyArray<AggregatedValue>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchGetAssetPropertyAggregatesSuccessEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      aggregatedValues: Schema_Array(AggregatedValue),
    }).annotate({ identifier: "BatchGetAssetPropertyAggregatesSuccessEntry" }),
  );

export type BatchGetAssetPropertyAggregatesSuccessEntry = {
  readonly entryId: typeof Schema_String.Type;
  readonly aggregatedValues: ReadonlyArray<AggregatedValue>;
};

export const ListAssetRelationshipsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetRelationshipSummaries: Schema_Array(AssetRelationshipSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListAssetRelationshipsResponseContent = {
  readonly assetRelationshipSummaries: ReadonlyArray<AssetRelationshipSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListComputationModelDataBindingUsagesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataBindingValueFilter: DataBindingValueFilter,
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
  );

export type ListComputationModelDataBindingUsagesRequest = {
  readonly dataBindingValueFilter: DataBindingValueFilter;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const BatchPutAssetPropertyErrorEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      errors: Schema_Array(BatchPutAssetPropertyError),
    }).annotate({ identifier: "BatchPutAssetPropertyErrorEntry" }),
);

export type BatchPutAssetPropertyErrorEntry = {
  readonly entryId: typeof Schema_String.Type;
  readonly errors: ReadonlyArray<BatchPutAssetPropertyError>;
};

export const WorkspaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: WorkspaceState,
    error: Schema_optionalKey(optionalRestJsonMember(WorkspaceErrorDetails)),
  }).annotate({ identifier: "WorkspaceStatus" }),
);

export type WorkspaceStatus = {
  readonly state: WorkspaceState;
  readonly error?: WorkspaceErrorDetails;
};

export const ConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: ConfigurationState,
    error: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationErrorDetails),
    ),
  }).annotate({ identifier: "ConfigurationStatus" }),
);

export type ConfigurationStatus = {
  readonly state: ConfigurationState;
  readonly error?: ConfigurationErrorDetails;
};

export const ComputationModelDataBinding = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, ComputationModelDataBindingValue).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_35,
        ),
      ).annotate({
        identifier: "ComputationModelDataBinding",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ComputationModelDataBinding = Readonly<
  Record<typeof Schema_String.Type, ComputationModelDataBindingValue>
>;

export const MatchedDataBinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: DataBindingValue,
  }).annotate({ identifier: "MatchedDataBinding" }),
);

export type MatchedDataBinding = {
  readonly value: DataBindingValue;
};

export const DatasetSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceType: DatasetSourceType,
    sourceFormat: DatasetSourceFormat,
    sourceDetail: Schema_optionalKey(optionalRestJsonMember(SourceDetail)),
  }).annotate({ identifier: "DatasetSource" }),
);

export type DatasetSource = {
  readonly sourceType: DatasetSourceType;
  readonly sourceFormat: DatasetSourceFormat;
  readonly sourceDetail?: SourceDetail;
};

export const GatewayPlatform = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    greengrass: Schema_optionalKey(optionalRestJsonMember(Greengrass)),
    greengrassV2: Schema_optionalKey(optionalRestJsonMember(GreengrassV2)),
    siemensIE: Schema_optionalKey(optionalRestJsonMember(SiemensIE)),
  }).annotate({ identifier: "GatewayPlatform" }),
);

export type GatewayPlatform = {
  readonly greengrass?: Greengrass;
  readonly greengrassV2?: GreengrassV2;
  readonly siemensIE?: SiemensIE;
};

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    error: Schema_optionalKey(optionalRestJsonMember(ResourceError)),
    state: Schema_optionalKey(optionalRestJsonMember(ResourceState)),
  }).annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = {
  readonly error?: ResourceError;
  readonly state?: ResourceState;
};

export const PortalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: PortalState,
    error: Schema_optionalKey(optionalRestJsonMember(MonitorErrorDetails)),
  }).annotate({ identifier: "PortalStatus" }),
);

export type PortalStatus = {
  readonly state: PortalState;
  readonly error?: MonitorErrorDetails;
};

export const DatasetEnrichment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    video: Schema_optionalKey(optionalRestJsonMember(DatasetEnrichmentEntry)),
  }).annotate({ identifier: "DatasetEnrichment" }),
);

export type DatasetEnrichment = {
  readonly video?: DatasetEnrichmentEntry;
};

export const ColumnInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(ColumnType)),
  }).annotate({ identifier: "ColumnInfo" }),
);

export type ColumnInfo = {
  readonly name?: typeof Schema_String.Type;
  readonly type?: ColumnType;
};

export const DataSegmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceDatasetId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    timeSeriesId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(73),
    ),
    startTimestamp: TimeInNanos,
    endTimestamp: TimeInNanos,
    alias: Schema_String.check(Schema_isMinLength(1), schemaPattern_3),
    dataType: PropertyDataType,
    enrichment: Schema_optionalKey(
      optionalRestJsonMember(DataSegmentEnrichment),
    ),
  }).annotate({ identifier: "DataSegmentSummary" }),
);

export type DataSegmentSummary = {
  readonly sourceDatasetId: typeof Schema_String.Type;
  readonly timeSeriesId: typeof Schema_String.Type;
  readonly startTimestamp: TimeInNanos;
  readonly endTimestamp: TimeInNanos;
  readonly alias: typeof Schema_String.Type;
  readonly dataType: PropertyDataType;
  readonly enrichment?: DataSegmentEnrichment;
};

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: ErrorCode,
    message: Schema_String,
    details: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DetailedError)),
    ),
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = {
  readonly code: ErrorCode;
  readonly message: typeof Schema_String.Type;
  readonly details?: ReadonlyArray<DetailedError>;
};

export const FileFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    csv: Schema_optionalKey(optionalRestJsonMember(Csv)),
    parquet: Schema_optionalKey(optionalRestJsonMember(Parquet)),
    mp4: Schema_optionalKey(optionalRestJsonMember(Mp4)),
    annotation: Schema_optionalKey(optionalRestJsonMember(Annotation)),
  }).annotate({ identifier: "FileFormat" }),
);

export type FileFormat = {
  readonly csv?: Csv;
  readonly parquet?: Parquet;
  readonly mp4?: Mp4;
  readonly annotation?: Annotation;
};

export const PipelineExecutionStateDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      code: Schema_optionalKey(optionalRestJsonMember(PipelineErrorCode)),
      message: Schema_String,
      details: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DetailedPipelineError)),
      ),
    }).annotate({ identifier: "PipelineExecutionStateDetails" }),
);

export type PipelineExecutionStateDetails = {
  readonly code?: PipelineErrorCode;
  readonly message: typeof Schema_String.Type;
  readonly details?: ReadonlyArray<DetailedPipelineError>;
};

export const ComputeNodeExecutionStateDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      code: ComputeNodeErrorCode,
      message: Schema_String,
      details: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DetailedPipelineError)),
      ),
    }).annotate({ identifier: "ComputeNodeExecutionStateDetails" }),
  );

export type ComputeNodeExecutionStateDetails = {
  readonly code: ComputeNodeErrorCode;
  readonly message: typeof Schema_String.Type;
  readonly details?: ReadonlyArray<DetailedPipelineError>;
};

export const Mount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    relativePath: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_41,
    ),
    source: MountSource,
    storageType: MountStorageType,
  }).annotate({ identifier: "Mount" }),
);

export type Mount = {
  readonly name: typeof Schema_String.Type;
  readonly relativePath: typeof Schema_String.Type;
  readonly source: MountSource;
  readonly storageType: MountStorageType;
};

export const Variant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stringValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    integerValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    doubleValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    booleanValue: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    nullValue: Schema_optionalKey(
      optionalRestJsonMember(PropertyValueNullValue),
    ),
  }).annotate({ identifier: "Variant" }),
);

export type Variant = {
  readonly stringValue?: typeof Schema_String.Type;
  readonly integerValue?: typeof Schema_Number.Type;
  readonly doubleValue?: typeof Schema_Number.Type;
  readonly booleanValue?: typeof Schema_Boolean.Type;
  readonly nullValue?: PropertyValueNullValue;
};

export const MeasurementProcessingConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      forwardingConfig: ForwardingConfig,
    }).annotate({ identifier: "MeasurementProcessingConfig" }),
);

export type MeasurementProcessingConfig = {
  readonly forwardingConfig: ForwardingConfig;
};

export const TransformProcessingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    computeLocation: ComputeLocation,
    forwardingConfig: Schema_optionalKey(
      optionalRestJsonMember(ForwardingConfig),
    ),
  }).annotate({ identifier: "TransformProcessingConfig" }),
);

export type TransformProcessingConfig = {
  readonly computeLocation: ComputeLocation;
  readonly forwardingConfig?: ForwardingConfig;
};

export const DataSetReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    source: Schema_optionalKey(optionalRestJsonMember(Source)),
  }).annotate({ identifier: "DataSetReference" }),
);

export type DataSetReference = {
  readonly datasetArn?: typeof Schema_String.Type;
  readonly source?: Source;
};

export const StartSearchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    queryStatement: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5000),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    searchType: Schema_optionalKey(optionalRestJsonMember(SearchType)),
    searchFilters: Schema_optionalKey(optionalRestJsonMember(SearchFilters)),
    groupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(36),
          schemaPattern_31,
        ),
      ),
    ),
  }),
);

export type StartSearchRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly queryStatement: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly searchType?: SearchType;
  readonly searchFilters?: SearchFilters;
  readonly groupId?: typeof Schema_String.Type;
};

export const ProcessingInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        timeseries: Schema_Array(TimeseriesItem).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      }).annotate({ title: "timeseries" }),
      Schema_Struct({
        dataset: DatasetItem,
      }).annotate({ title: "dataset" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProcessingInput" }),
);

export type ProcessingInput =
  | {
      readonly timeseries: ReadonlyArray<TimeseriesItem>;
    }
  | {
      readonly dataset: DatasetItem;
    };

export const EnrichmentJobConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        eventDetection: EventDetection,
      }).annotate({ title: "eventDetection" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EnrichmentJobConfiguration" }),
);

export type EnrichmentJobConfiguration = {
  readonly eventDetection: EventDetection;
};

export const DescribeAssetCompositeModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetCompositeModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetCompositeModelExternalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(128),
            schemaPattern_13,
          ),
        ),
      ),
      assetCompositeModelPath: Schema_Array(AssetCompositeModelPathSegment),
      assetCompositeModelName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      assetCompositeModelDescription: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      assetCompositeModelType: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      assetCompositeModelProperties: Schema_Array(AssetProperty),
      assetCompositeModelSummaries: Schema_Array(AssetCompositeModelSummary),
      actionDefinitions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ActionDefinition)),
      ),
    }),
  );

export type DescribeAssetCompositeModelResponseContent = {
  readonly assetId: typeof Schema_String.Type;
  readonly assetCompositeModelId: typeof Schema_String.Type;
  readonly assetCompositeModelExternalId?: typeof Schema_String.Type;
  readonly assetCompositeModelPath: ReadonlyArray<AssetCompositeModelPathSegment>;
  readonly assetCompositeModelName: typeof Schema_String.Type;
  readonly assetCompositeModelDescription: typeof Schema_String.Type;
  readonly assetCompositeModelType: typeof Schema_String.Type;
  readonly assetCompositeModelProperties: ReadonlyArray<AssetProperty>;
  readonly assetCompositeModelSummaries: ReadonlyArray<AssetCompositeModelSummary>;
  readonly actionDefinitions?: ReadonlyArray<ActionDefinition>;
};

export const AssetCompositeModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    type: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    properties: Schema_Array(AssetProperty),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "AssetCompositeModel" }),
);

export type AssetCompositeModel = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly properties: ReadonlyArray<AssetProperty>;
  readonly id?: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
};

export const ListAssetPropertiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetPropertySummaries: Schema_Array(AssetPropertySummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListAssetPropertiesResponseContent = {
  readonly assetPropertySummaries: ReadonlyArray<AssetPropertySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAccessPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accessPolicySummaries: Schema_Array(AccessPolicySummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListAccessPoliciesResponseContent = {
  readonly accessPolicySummaries: ReadonlyArray<AccessPolicySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdatePortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    portalName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    portalDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    portalContactEmail: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_23,
    ),
    portalLogoImage: Schema_optionalKey(optionalRestJsonMember(Image)),
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_24,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    notificationSenderEmail: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_23,
        ),
      ),
    ),
    alarms: Schema_optionalKey(optionalRestJsonMember(Alarms)),
    portalType: Schema_optionalKey(optionalRestJsonMember(PortalType)),
    portalTypeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PortalTypeConfiguration),
    ),
  }),
);

export type UpdatePortalRequest = {
  readonly portalId: typeof Schema_String.Type;
  readonly portalName: typeof Schema_String.Type;
  readonly portalDescription?: typeof Schema_String.Type;
  readonly portalContactEmail: typeof Schema_String.Type;
  readonly portalLogoImage?: Image;
  readonly roleArn: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly notificationSenderEmail?: typeof Schema_String.Type;
  readonly alarms?: Alarms;
  readonly portalType?: PortalType;
  readonly portalTypeConfiguration?: PortalTypeConfiguration;
};

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    expression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    variables: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ExpressionVariable).annotate({ default: [] }),
      ),
    ),
    window: MetricWindow,
    processingConfig: Schema_optionalKey(
      optionalRestJsonMember(MetricProcessingConfig),
    ),
  }).annotate({ identifier: "Metric" }),
);

export type Metric = {
  readonly expression?: typeof Schema_String.Type;
  readonly variables?: ReadonlyArray<ExpressionVariable>;
  readonly window: MetricWindow;
  readonly processingConfig?: MetricProcessingConfig;
};

export const ListExecutionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      executionSummaries: Schema_Array(ExecutionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListExecutionsResponseContent = {
  readonly executionSummaries: ReadonlyArray<ExecutionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchGetAssetPropertyAggregatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errorEntries: Schema_Array(BatchGetAssetPropertyAggregatesErrorEntry),
      successEntries: Schema_Array(BatchGetAssetPropertyAggregatesSuccessEntry),
      skippedEntries: Schema_Array(BatchGetAssetPropertyAggregatesSkippedEntry),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type BatchGetAssetPropertyAggregatesResponseContent = {
  readonly errorEntries: ReadonlyArray<BatchGetAssetPropertyAggregatesErrorEntry>;
  readonly successEntries: ReadonlyArray<BatchGetAssetPropertyAggregatesSuccessEntry>;
  readonly skippedEntries: ReadonlyArray<BatchGetAssetPropertyAggregatesSkippedEntry>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchPutAssetPropertyValueResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errorEntries: Schema_Array(BatchPutAssetPropertyErrorEntry),
    }),
  );

export type BatchPutAssetPropertyValueResponseContent = {
  readonly errorEntries: ReadonlyArray<BatchPutAssetPropertyErrorEntry>;
};

export const CreateWorkspaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      workspaceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      workspaceStatus: WorkspaceStatus,
    }),
);

export type CreateWorkspaceResponseContent = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly workspaceArn: typeof Schema_String.Type;
  readonly workspaceStatus: WorkspaceStatus;
};

export const DeleteWorkspaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceStatus: WorkspaceStatus,
    }),
);

export type DeleteWorkspaceResponseContent = {
  readonly workspaceStatus: WorkspaceStatus;
};

export const DescribeWorkspaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      workspaceDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      workspaceStatus: WorkspaceStatus,
      encryptionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(WorkspaceEncryptionConfigurationInfo),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type DescribeWorkspaceResponseContent = {
  readonly workspaceArn: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly workspaceDescription?: typeof Schema_String.Type;
  readonly workspaceStatus: WorkspaceStatus;
  readonly encryptionConfiguration?: WorkspaceEncryptionConfigurationInfo;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const UpdateWorkspaceResponseContent = DeleteWorkspaceResponseContent;

export type UpdateWorkspaceResponseContent = {
  readonly workspaceStatus: WorkspaceStatus;
};

export const WorkspaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    status: WorkspaceStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "WorkspaceSummary" }),
);

export type WorkspaceSummary = {
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status: WorkspaceStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const DescribeDefaultEncryptionConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      encryptionType: EncryptionType,
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_9,
          ),
        ),
      ),
      configurationStatus: ConfigurationStatus,
    }),
  );

export type DescribeDefaultEncryptionConfigurationResponseContent = {
  readonly encryptionType: EncryptionType;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly configurationStatus: ConfigurationStatus;
};

export const DescribeStorageConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      storageType: StorageType,
      multiLayerStorage: Schema_optionalKey(
        optionalRestJsonMember(MultiLayerStorage),
      ),
      disassociatedDataStorage: Schema_optionalKey(
        optionalRestJsonMember(DisassociatedDataStorageState),
      ),
      retentionPeriod: Schema_optionalKey(
        optionalRestJsonMember(RetentionPeriod),
      ),
      configurationStatus: ConfigurationStatus,
      lastUpdateDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      warmTier: Schema_optionalKey(optionalRestJsonMember(WarmTierState)),
      warmTierRetentionPeriod: Schema_optionalKey(
        optionalRestJsonMember(WarmTierRetentionPeriod),
      ),
      disallowIngestNullNaN: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type DescribeStorageConfigurationResponseContent = {
  readonly storageType: StorageType;
  readonly multiLayerStorage?: MultiLayerStorage;
  readonly disassociatedDataStorage?: DisassociatedDataStorageState;
  readonly retentionPeriod?: RetentionPeriod;
  readonly configurationStatus: ConfigurationStatus;
  readonly lastUpdateDate?: typeof Schema_Number.Type;
  readonly warmTier?: WarmTierState;
  readonly warmTierRetentionPeriod?: WarmTierRetentionPeriod;
  readonly disallowIngestNullNaN?: typeof Schema_Boolean.Type;
};

export const PutDefaultEncryptionConfigurationResponseContent =
  DescribeDefaultEncryptionConfigurationResponseContent;

export type PutDefaultEncryptionConfigurationResponseContent = {
  readonly encryptionType: EncryptionType;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly configurationStatus: ConfigurationStatus;
};

export const PutStorageConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      storageType: StorageType,
      multiLayerStorage: Schema_optionalKey(
        optionalRestJsonMember(MultiLayerStorage),
      ),
      disassociatedDataStorage: Schema_optionalKey(
        optionalRestJsonMember(DisassociatedDataStorageState),
      ),
      retentionPeriod: Schema_optionalKey(
        optionalRestJsonMember(RetentionPeriod),
      ),
      configurationStatus: ConfigurationStatus,
      warmTier: Schema_optionalKey(optionalRestJsonMember(WarmTierState)),
      warmTierRetentionPeriod: Schema_optionalKey(
        optionalRestJsonMember(WarmTierRetentionPeriod),
      ),
      disallowIngestNullNaN: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type PutStorageConfigurationResponseContent = {
  readonly storageType: StorageType;
  readonly multiLayerStorage?: MultiLayerStorage;
  readonly disassociatedDataStorage?: DisassociatedDataStorageState;
  readonly retentionPeriod?: RetentionPeriod;
  readonly configurationStatus: ConfigurationStatus;
  readonly warmTier?: WarmTierState;
  readonly warmTierRetentionPeriod?: WarmTierRetentionPeriod;
  readonly disallowIngestNullNaN?: typeof Schema_Boolean.Type;
};

export const CreateComputationModelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      computationModelName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_17,
      ),
      computationModelDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_18,
          ),
        ),
      ),
      computationModelConfiguration: ComputationModelConfiguration,
      computationModelDataBinding: ComputationModelDataBinding,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateComputationModelRequest = {
  readonly computationModelName: typeof Schema_String.Type;
  readonly computationModelDescription?: typeof Schema_String.Type;
  readonly computationModelConfiguration: ComputationModelConfiguration;
  readonly computationModelDataBinding: ComputationModelDataBinding;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const UpdateComputationModelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      computationModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      computationModelName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_17,
      ),
      computationModelDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_18,
          ),
        ),
      ),
      computationModelConfiguration: ComputationModelConfiguration,
      computationModelDataBinding: ComputationModelDataBinding,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type UpdateComputationModelRequest = {
  readonly computationModelId: typeof Schema_String.Type;
  readonly computationModelName: typeof Schema_String.Type;
  readonly computationModelDescription?: typeof Schema_String.Type;
  readonly computationModelConfiguration: ComputationModelConfiguration;
  readonly computationModelDataBinding: ComputationModelDataBinding;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ComputationModelDataBindingUsageSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      computationModelIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
      matchedDataBinding: MatchedDataBinding,
    }).annotate({ identifier: "ComputationModelDataBindingUsageSummary" }),
  );

export type ComputationModelDataBindingUsageSummary = {
  readonly computationModelIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly matchedDataBinding: MatchedDataBinding;
};

export const CreateDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    datasetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_17,
    ),
    datasetDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    datasetType: Schema_optionalKey(optionalRestJsonMember(DatasetTypeEnum)),
    datasetConfig: Schema_optionalKey(optionalRestJsonMember(DatasetConfig)),
    workspaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
    datasetSource: DatasetSource,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateDatasetRequest = {
  readonly datasetId?: typeof Schema_String.Type;
  readonly datasetName: typeof Schema_String.Type;
  readonly datasetDescription?: typeof Schema_String.Type;
  readonly datasetType?: DatasetTypeEnum;
  readonly datasetConfig?: DatasetConfig;
  readonly workspaceName?: typeof Schema_String.Type;
  readonly metadata?: Metadata;
  readonly datasetSource: DatasetSource;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const UpdateDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    workspaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    datasetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_17,
    ),
    datasetDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    datasetConfig: Schema_optionalKey(optionalRestJsonMember(DatasetConfig)),
    metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
    datasetSource: DatasetSource,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateDatasetRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly workspaceName?: typeof Schema_String.Type;
  readonly datasetName: typeof Schema_String.Type;
  readonly datasetDescription?: typeof Schema_String.Type;
  readonly datasetConfig?: DatasetConfig;
  readonly metadata?: Metadata;
  readonly datasetSource: DatasetSource;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    gatewayPlatform: GatewayPlatform,
    gatewayVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_22,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateGatewayRequest = {
  readonly gatewayName: typeof Schema_String.Type;
  readonly gatewayPlatform: GatewayPlatform;
  readonly gatewayVersion?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const DescribeGatewayResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      gatewayName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      gatewayArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      gatewayPlatform: Schema_optionalKey(
        optionalRestJsonMember(GatewayPlatform),
      ),
      gatewayVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_22,
          ),
        ),
      ),
      gatewayCapabilitySummaries: Schema_Array(GatewayCapabilitySummary),
      creationDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdateDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type DescribeGatewayResponseContent = {
  readonly gatewayId: typeof Schema_String.Type;
  readonly gatewayName: typeof Schema_String.Type;
  readonly gatewayArn: typeof Schema_String.Type;
  readonly gatewayPlatform?: GatewayPlatform;
  readonly gatewayVersion?: typeof Schema_String.Type;
  readonly gatewayCapabilitySummaries: ReadonlyArray<GatewayCapabilitySummary>;
  readonly creationDate: typeof Schema_Number.Type;
  readonly lastUpdateDate: typeof Schema_Number.Type;
};

export const GatewaySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    gatewayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    gatewayPlatform: Schema_optionalKey(
      optionalRestJsonMember(GatewayPlatform),
    ),
    gatewayVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_22,
        ),
      ),
    ),
    gatewayCapabilitySummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GatewayCapabilitySummary)),
    ),
    creationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdateDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "GatewaySummary" }),
);

export type GatewaySummary = {
  readonly gatewayId: typeof Schema_String.Type;
  readonly gatewayName: typeof Schema_String.Type;
  readonly gatewayPlatform?: GatewayPlatform;
  readonly gatewayVersion?: typeof Schema_String.Type;
  readonly gatewayCapabilitySummaries?: ReadonlyArray<GatewayCapabilitySummary>;
  readonly creationDate: typeof Schema_Number.Type;
  readonly lastUpdateDate: typeof Schema_Number.Type;
};

export const CreatePipelineResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pipelineName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      pipelineArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      version: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      status: ResourceStatus,
    }),
);

export type CreatePipelineResponseContent = {
  readonly pipelineName: typeof Schema_String.Type;
  readonly pipelineArn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly status: ResourceStatus;
};

export const CreateTaskResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    taskArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_6,
    ),
    status: ResourceStatus,
  }),
);

export type CreateTaskResponseContent = {
  readonly taskName: typeof Schema_String.Type;
  readonly taskArn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly status: ResourceStatus;
};

export const DeletePipelineResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: ResourceStatus,
    }),
);

export type DeletePipelineResponseContent = {
  readonly status: ResourceStatus;
};

export const DeleteTaskResponseContent = DeletePipelineResponseContent;

export type DeleteTaskResponseContent = {
  readonly status: ResourceStatus;
};

export const DescribePipelineResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pipelineName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      pipelineArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      version: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      environmentVariables: Schema_optionalKey(
        optionalRestJsonMember(EnvironmentVariablesMap),
      ),
      computations: Schema_Array(ComputeNode).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
      status: ResourceStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type DescribePipelineResponseContent = {
  readonly pipelineName: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly pipelineArn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly environmentVariables?: EnvironmentVariablesMap;
  readonly computations: ReadonlyArray<ComputeNode>;
  readonly status: ResourceStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const UpdatePipelineResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      version: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      status: ResourceStatus,
    }),
);

export type UpdatePipelineResponseContent = {
  readonly version: typeof Schema_String.Type;
  readonly status: ResourceStatus;
};

export const UpdateTaskResponseContent = UpdatePipelineResponseContent;

export type UpdateTaskResponseContent = {
  readonly version: typeof Schema_String.Type;
  readonly status: ResourceStatus;
};

export const PipelineSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    pipelineArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_6,
    ),
    status: ResourceStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "PipelineSummary" }),
);

export type PipelineSummary = {
  readonly pipelineName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly pipelineArn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly status: ResourceStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const TaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    taskArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_6,
    ),
    status: ResourceStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TaskSummary" }),
);

export type TaskSummary = {
  readonly taskName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly taskArn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly status: ResourceStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const CreatePortalResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      portalId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      portalArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      portalStartUrl: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_25,
      ),
      portalStatus: PortalStatus,
      ssoApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_26,
      ),
    }),
);

export type CreatePortalResponseContent = {
  readonly portalId: typeof Schema_String.Type;
  readonly portalArn: typeof Schema_String.Type;
  readonly portalStartUrl: typeof Schema_String.Type;
  readonly portalStatus: PortalStatus;
  readonly ssoApplicationId: typeof Schema_String.Type;
};

export const DeletePortalResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      portalStatus: PortalStatus,
    }),
);

export type DeletePortalResponseContent = {
  readonly portalStatus: PortalStatus;
};

export const DescribePortalResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      portalId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      portalArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      portalName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      portalDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      portalClientId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_26,
      ),
      portalStartUrl: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_25,
      ),
      portalContactEmail: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_23,
      ),
      portalStatus: PortalStatus,
      portalCreationDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      portalLastUpdateDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      portalLogoImageLocation: Schema_optionalKey(
        optionalRestJsonMember(ImageLocation),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_24,
          ),
        ),
      ),
      portalAuthMode: Schema_optionalKey(optionalRestJsonMember(AuthMode)),
      notificationSenderEmail: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_23,
          ),
        ),
      ),
      alarms: Schema_optionalKey(optionalRestJsonMember(Alarms)),
      portalType: Schema_optionalKey(optionalRestJsonMember(PortalType)),
      portalTypeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PortalTypeConfiguration),
      ),
    }),
);

export type DescribePortalResponseContent = {
  readonly portalId: typeof Schema_String.Type;
  readonly portalArn: typeof Schema_String.Type;
  readonly portalName: typeof Schema_String.Type;
  readonly portalDescription?: typeof Schema_String.Type;
  readonly portalClientId: typeof Schema_String.Type;
  readonly portalStartUrl: typeof Schema_String.Type;
  readonly portalContactEmail: typeof Schema_String.Type;
  readonly portalStatus: PortalStatus;
  readonly portalCreationDate: typeof Schema_Number.Type;
  readonly portalLastUpdateDate: typeof Schema_Number.Type;
  readonly portalLogoImageLocation?: ImageLocation;
  readonly roleArn?: typeof Schema_String.Type;
  readonly portalAuthMode?: AuthMode;
  readonly notificationSenderEmail?: typeof Schema_String.Type;
  readonly alarms?: Alarms;
  readonly portalType?: PortalType;
  readonly portalTypeConfiguration?: PortalTypeConfiguration;
};

export const UpdatePortalResponseContent = DeletePortalResponseContent;

export type UpdatePortalResponseContent = {
  readonly portalStatus: PortalStatus;
};

export const PortalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    startUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_25,
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdateDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_24,
        ),
      ),
    ),
    status: PortalStatus,
    portalType: Schema_optionalKey(optionalRestJsonMember(PortalType)),
  }).annotate({ identifier: "PortalSummary" }),
);

export type PortalSummary = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly startUrl: typeof Schema_String.Type;
  readonly creationDate?: typeof Schema_Number.Type;
  readonly lastUpdateDate?: typeof Schema_Number.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly status: PortalStatus;
  readonly portalType?: PortalType;
};

export const ExecuteQueryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      columns: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ColumnInfo)),
      ),
      rows: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Row))),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type ExecuteQueryResponseContent = {
  readonly columns?: ReadonlyArray<ColumnInfo>;
  readonly rows?: ReadonlyArray<Row>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetDataSegmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataSegments: Schema_Array(DataSegmentSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListDatasetDataSegmentsResponseContent = {
  readonly dataSegments: ReadonlyArray<DataSegmentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AssetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: AssetState,
    error: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
  }).annotate({ identifier: "AssetStatus" }),
);

export type AssetStatus = {
  readonly state: AssetState;
  readonly error?: ErrorDetails;
};

export const AssetModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: AssetModelState,
    error: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
  }).annotate({ identifier: "AssetModelStatus" }),
);

export type AssetModelStatus = {
  readonly state: AssetModelState;
  readonly error?: ErrorDetails;
};

export const ComputationModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: ComputationModelState,
    error: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
  }).annotate({ identifier: "ComputationModelStatus" }),
);

export type ComputationModelStatus = {
  readonly state: ComputationModelState;
  readonly error?: ErrorDetails;
};

export const DatasetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: DatasetState,
    error: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
  }).annotate({ identifier: "DatasetStatus" }),
);

export type DatasetStatus = {
  readonly state: DatasetState;
  readonly error?: ErrorDetails;
};

export const File = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
    ),
    key: Schema_String,
    versionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    startTime: Schema_optionalKey(optionalRestJsonMember(TimeInNanos)),
    fileFormat: Schema_optionalKey(optionalRestJsonMember(FileFormat)),
  }).annotate({ identifier: "File" }),
);

export type File = {
  readonly bucket: typeof Schema_String.Type;
  readonly key: typeof Schema_String.Type;
  readonly versionId?: typeof Schema_String.Type;
  readonly alias?: typeof Schema_String.Type;
  readonly startTime?: TimeInNanos;
  readonly fileFormat?: FileFormat;
};

export const JobConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileFormat: Schema_optionalKey(optionalRestJsonMember(FileFormat)),
  }).annotate({ identifier: "JobConfiguration" }),
);

export type JobConfiguration = {
  readonly fileFormat?: FileFormat;
};

export const PipelineExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: PipelineExecutionState,
    stateDetails: Schema_optionalKey(
      optionalRestJsonMember(PipelineExecutionStateDetails),
    ),
  }).annotate({ identifier: "PipelineExecutionStatus" }),
);

export type PipelineExecutionStatus = {
  readonly state: PipelineExecutionState;
  readonly stateDetails?: PipelineExecutionStateDetails;
};

export const ComputeNodeExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: ComputeNodeExecutionState,
    stateDetails: Schema_optionalKey(
      optionalRestJsonMember(ComputeNodeExecutionStateDetails),
    ),
  }).annotate({ identifier: "ComputeNodeExecutionStatus" }),
);

export type ComputeNodeExecutionStatus = {
  readonly state: ComputeNodeExecutionState;
  readonly stateDetails?: ComputeNodeExecutionStateDetails;
};

export const ContainerTaskConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ecrUri: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_39,
    ),
    taskExecutionRole: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_40,
    ),
    processingType: ProcessingType,
    processingUnit: ProcessingUnit,
    ephemeralStorageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EphemeralStorageConfiguration),
    ),
    command: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).annotate({ format: "password" }),
      ),
    ),
    timeoutSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    mounts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Mount).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "ContainerTaskConfiguration" }),
);

export type ContainerTaskConfiguration = {
  readonly ecrUri: typeof Schema_String.Type;
  readonly taskExecutionRole: typeof Schema_String.Type;
  readonly processingType: ProcessingType;
  readonly processingUnit: ProcessingUnit;
  readonly ephemeralStorageConfiguration?: EphemeralStorageConfiguration;
  readonly command?: ReadonlyArray<typeof Schema_String.Type>;
  readonly timeoutSeconds?: typeof Schema_Number.Type;
  readonly environmentVariables?: EnvironmentVariablesMap;
  readonly mounts?: ReadonlyArray<Mount>;
};

export const ComputeNodeMountsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(Mount).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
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
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "ComputeNodeMountsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComputeNodeMountsMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<Mount>>
>;

export const AssetPropertyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Variant,
    timestamp: TimeInNanos,
    quality: Schema_optionalKey(optionalRestJsonMember(Quality)),
  }).annotate({ identifier: "AssetPropertyValue" }),
);

export type AssetPropertyValue = {
  readonly value: Variant;
  readonly timestamp: TimeInNanos;
  readonly quality?: Quality;
};

export const InterpolatedAssetPropertyValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timestamp: TimeInNanos,
      value: Variant,
    }).annotate({ identifier: "InterpolatedAssetPropertyValue" }),
);

export type InterpolatedAssetPropertyValue = {
  readonly timestamp: TimeInNanos;
  readonly value: Variant;
};

export const Measurement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    processingConfig: Schema_optionalKey(
      optionalRestJsonMember(MeasurementProcessingConfig),
    ),
  }).annotate({ identifier: "Measurement" }),
);

export type Measurement = {
  readonly processingConfig?: MeasurementProcessingConfig;
};

export const Transform = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    expression: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
    ),
    variables: Schema_Array(ExpressionVariable),
    processingConfig: Schema_optionalKey(
      optionalRestJsonMember(TransformProcessingConfig),
    ),
  }).annotate({ identifier: "Transform" }),
);

export type Transform = {
  readonly expression: typeof Schema_String.Type;
  readonly variables: ReadonlyArray<ExpressionVariable>;
  readonly processingConfig?: TransformProcessingConfig;
};

export const Reference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataset: Schema_optionalKey(optionalRestJsonMember(DataSetReference)),
  }).annotate({ identifier: "Reference" }),
);

export type Reference = {
  readonly dataset?: DataSetReference;
};

export const CreateDatasetExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      destinationS3Uri: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_20,
      ),
      input: ProcessingInput,
      errorReportLocation: ExportErrorReportLocation,
    }),
);

export type CreateDatasetExportJobRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly destinationS3Uri: typeof Schema_String.Type;
  readonly input: ProcessingInput;
  readonly errorReportLocation: ExportErrorReportLocation;
};

export const DescribeDatasetExportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_21,
      ),
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      status: DatasetExportJobStatus,
      startedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      completedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      destinationS3Uri: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_20,
      ),
      errorReportLocation: ExportErrorReportLocation,
      input: ProcessingInput,
    }),
  );

export type DescribeDatasetExportJobResponseContent = {
  readonly jobId: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly status: DatasetExportJobStatus;
  readonly startedAt: typeof Schema_Number.Type;
  readonly completedAt?: typeof Schema_Number.Type;
  readonly destinationS3Uri: typeof Schema_String.Type;
  readonly errorReportLocation: ExportErrorReportLocation;
  readonly input: ProcessingInput;
};

export const CreateEnrichmentJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    jobConfiguration: EnrichmentJobConfiguration,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateEnrichmentJobRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly jobConfiguration: EnrichmentJobConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DescribeEnrichmentJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      status: EnrichmentJobStatus,
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      jobType: JobType,
      jobConfiguration: EnrichmentJobConfiguration,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      completedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      cancelledAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      failureMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeEnrichmentJobResponseContent = {
  readonly jobId: typeof Schema_String.Type;
  readonly status: EnrichmentJobStatus;
  readonly workspaceName: typeof Schema_String.Type;
  readonly jobType: JobType;
  readonly jobConfiguration: EnrichmentJobConfiguration;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly completedAt?: typeof Schema_Number.Type;
  readonly cancelledAt?: typeof Schema_Number.Type;
  readonly failureMessage?: typeof Schema_String.Type;
};

export const ListWorkspacesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceSummaries: Schema_Array(WorkspaceSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListWorkspacesResponseContent = {
  readonly workspaceSummaries: ReadonlyArray<WorkspaceSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListComputationModelDataBindingUsagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataBindingUsageSummaries: Schema_Array(
        ComputationModelDataBindingUsageSummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListComputationModelDataBindingUsagesResponseContent = {
  readonly dataBindingUsageSummaries: ReadonlyArray<ComputationModelDataBindingUsageSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListGatewaysResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewaySummaries: Schema_Array(GatewaySummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListGatewaysResponseContent = {
  readonly gatewaySummaries: ReadonlyArray<GatewaySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPipelinesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pipelineSummaries: Schema_Array(PipelineSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type ListPipelinesResponseContent = {
  readonly pipelineSummaries: ReadonlyArray<PipelineSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTasksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskSummaries: Schema_Array(TaskSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }),
);

export type ListTasksResponseContent = {
  readonly taskSummaries: ReadonlyArray<TaskSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPortalsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PortalSummary)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type ListPortalsResponseContent = {
  readonly portalSummaries?: ReadonlyArray<PortalSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateAssetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    assetArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    assetStatus: AssetStatus,
  }),
);

export type CreateAssetResponseContent = {
  readonly assetId: typeof Schema_String.Type;
  readonly assetArn: typeof Schema_String.Type;
  readonly assetStatus: AssetStatus;
};

export const DeleteAssetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    assetStatus: AssetStatus,
  }),
);

export type DeleteAssetResponseContent = {
  readonly assetId?: typeof Schema_String.Type;
  readonly assetStatus: AssetStatus;
};

export const DescribeAssetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetExternalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(128),
            schemaPattern_13,
          ),
        ),
      ),
      assetArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      assetName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetProperties: Schema_Array(AssetProperty),
      assetHierarchies: Schema_Array(AssetHierarchy),
      assetCompositeModels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetCompositeModel)),
      ),
      assetCreationDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      assetLastUpdateDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      assetStatus: AssetStatus,
      assetDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      assetCompositeModelSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetCompositeModelSummary)),
      ),
    }),
);

export type DescribeAssetResponseContent = {
  readonly assetId: typeof Schema_String.Type;
  readonly assetExternalId?: typeof Schema_String.Type;
  readonly assetArn: typeof Schema_String.Type;
  readonly assetName: typeof Schema_String.Type;
  readonly assetModelId: typeof Schema_String.Type;
  readonly assetProperties: ReadonlyArray<AssetProperty>;
  readonly assetHierarchies: ReadonlyArray<AssetHierarchy>;
  readonly assetCompositeModels?: ReadonlyArray<AssetCompositeModel>;
  readonly assetCreationDate: typeof Schema_Number.Type;
  readonly assetLastUpdateDate: typeof Schema_Number.Type;
  readonly assetStatus: AssetStatus;
  readonly assetDescription?: typeof Schema_String.Type;
  readonly assetCompositeModelSummaries?: ReadonlyArray<AssetCompositeModelSummary>;
};

export const UpdateAssetResponseContent = DeleteAssetResponseContent;

export type UpdateAssetResponseContent = {
  readonly assetId?: typeof Schema_String.Type;
  readonly assetStatus: AssetStatus;
};

export const AssetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    assetModelId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    creationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdateDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: AssetStatus,
    hierarchies: Schema_Array(AssetHierarchy),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "AssetSummary" }),
);

export type AssetSummary = {
  readonly id: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly assetModelId: typeof Schema_String.Type;
  readonly creationDate: typeof Schema_Number.Type;
  readonly lastUpdateDate: typeof Schema_Number.Type;
  readonly status: AssetStatus;
  readonly hierarchies: ReadonlyArray<AssetHierarchy>;
  readonly description?: typeof Schema_String.Type;
};

export const AssociatedAssetsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    assetModelId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    creationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdateDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: AssetStatus,
    hierarchies: Schema_Array(AssetHierarchy),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "AssociatedAssetsSummary" }),
);

export type AssociatedAssetsSummary = {
  readonly id: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly assetModelId: typeof Schema_String.Type;
  readonly creationDate: typeof Schema_Number.Type;
  readonly lastUpdateDate: typeof Schema_Number.Type;
  readonly status: AssetStatus;
  readonly hierarchies: ReadonlyArray<AssetHierarchy>;
  readonly description?: typeof Schema_String.Type;
};

export const CreateAssetModelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetModelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      assetModelStatus: AssetModelStatus,
    }),
);

export type CreateAssetModelResponseContent = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly assetModelArn: typeof Schema_String.Type;
  readonly assetModelStatus: AssetModelStatus;
};

export const CreateAssetModelCompositeModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelCompositeModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetModelCompositeModelPath: Schema_Array(
        AssetModelCompositeModelPathSegment,
      ),
      assetModelStatus: AssetModelStatus,
      assetModelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type CreateAssetModelCompositeModelResponseContent = {
  readonly assetModelCompositeModelId: typeof Schema_String.Type;
  readonly assetModelCompositeModelPath: ReadonlyArray<AssetModelCompositeModelPathSegment>;
  readonly assetModelStatus: AssetModelStatus;
  readonly assetModelId?: typeof Schema_String.Type;
};

export const DeleteAssetModelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assetModelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      assetModelStatus: AssetModelStatus,
    }),
);

export type DeleteAssetModelResponseContent = {
  readonly assetModelId?: typeof Schema_String.Type;
  readonly assetModelStatus: AssetModelStatus;
};

export const DeleteAssetModelCompositeModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelStatus: AssetModelStatus,
      assetModelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type DeleteAssetModelCompositeModelResponseContent = {
  readonly assetModelStatus: AssetModelStatus;
  readonly assetModelId?: typeof Schema_String.Type;
};

export const DeleteAssetModelInterfaceRelationshipResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      interfaceAssetModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetModelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      assetModelStatus: AssetModelStatus,
    }),
  );

export type DeleteAssetModelInterfaceRelationshipResponseContent = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly interfaceAssetModelId: typeof Schema_String.Type;
  readonly assetModelArn: typeof Schema_String.Type;
  readonly assetModelStatus: AssetModelStatus;
};

export const PutAssetModelInterfaceRelationshipResponseContent =
  DeleteAssetModelInterfaceRelationshipResponseContent;

export type PutAssetModelInterfaceRelationshipResponseContent = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly interfaceAssetModelId: typeof Schema_String.Type;
  readonly assetModelArn: typeof Schema_String.Type;
  readonly assetModelStatus: AssetModelStatus;
};

export const UpdateAssetModelResponseContent = DeleteAssetModelResponseContent;

export type UpdateAssetModelResponseContent = {
  readonly assetModelId?: typeof Schema_String.Type;
  readonly assetModelStatus: AssetModelStatus;
};

export const UpdateAssetModelCompositeModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelCompositeModelPath: Schema_Array(
        AssetModelCompositeModelPathSegment,
      ),
      assetModelStatus: AssetModelStatus,
      assetModelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type UpdateAssetModelCompositeModelResponseContent = {
  readonly assetModelCompositeModelPath: ReadonlyArray<AssetModelCompositeModelPathSegment>;
  readonly assetModelStatus: AssetModelStatus;
  readonly assetModelId?: typeof Schema_String.Type;
};

export const AssetModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    assetModelType: Schema_optionalKey(optionalRestJsonMember(AssetModelType)),
    description: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    creationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdateDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: AssetModelStatus,
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "AssetModelSummary" }),
);

export type AssetModelSummary = {
  readonly id: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly assetModelType?: AssetModelType;
  readonly description: typeof Schema_String.Type;
  readonly creationDate: typeof Schema_Number.Type;
  readonly lastUpdateDate: typeof Schema_Number.Type;
  readonly status: AssetModelStatus;
  readonly version?: typeof Schema_String.Type;
};

export const CreateComputationModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      computationModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      computationModelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      computationModelStatus: ComputationModelStatus,
    }),
  );

export type CreateComputationModelResponseContent = {
  readonly computationModelId: typeof Schema_String.Type;
  readonly computationModelArn: typeof Schema_String.Type;
  readonly computationModelStatus: ComputationModelStatus;
};

export const DeleteComputationModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      computationModelStatus: ComputationModelStatus,
    }),
  );

export type DeleteComputationModelResponseContent = {
  readonly computationModelStatus: ComputationModelStatus;
};

export const DescribeComputationModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      computationModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      computationModelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      computationModelName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_17,
      ),
      computationModelDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_18,
          ),
        ),
      ),
      computationModelConfiguration: ComputationModelConfiguration,
      computationModelDataBinding: ComputationModelDataBinding,
      computationModelCreationDate: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
      computationModelLastUpdateDate: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
      computationModelStatus: ComputationModelStatus,
      computationModelVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      actionDefinitions: Schema_Array(ActionDefinition),
    }),
  );

export type DescribeComputationModelResponseContent = {
  readonly computationModelId: typeof Schema_String.Type;
  readonly computationModelArn: typeof Schema_String.Type;
  readonly computationModelName: typeof Schema_String.Type;
  readonly computationModelDescription?: typeof Schema_String.Type;
  readonly computationModelConfiguration: ComputationModelConfiguration;
  readonly computationModelDataBinding: ComputationModelDataBinding;
  readonly computationModelCreationDate: typeof Schema_Number.Type;
  readonly computationModelLastUpdateDate: typeof Schema_Number.Type;
  readonly computationModelStatus: ComputationModelStatus;
  readonly computationModelVersion: typeof Schema_String.Type;
  readonly actionDefinitions: ReadonlyArray<ActionDefinition>;
};

export const UpdateComputationModelResponseContent =
  DeleteComputationModelResponseContent;

export type UpdateComputationModelResponseContent = {
  readonly computationModelStatus: ComputationModelStatus;
};

export const ComputationModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_17,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_18,
        ),
      ),
    ),
    type: ComputationModelType,
    creationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdateDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: ComputationModelStatus,
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_6,
    ),
  }).annotate({ identifier: "ComputationModelSummary" }),
);

export type ComputationModelSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type: ComputationModelType;
  readonly creationDate: typeof Schema_Number.Type;
  readonly lastUpdateDate: typeof Schema_Number.Type;
  readonly status: ComputationModelStatus;
  readonly version: typeof Schema_String.Type;
};

export const CreateDatasetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      datasetArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      datasetStatus: DatasetStatus,
    }),
);

export type CreateDatasetResponseContent = {
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetArn: typeof Schema_String.Type;
  readonly datasetStatus: DatasetStatus;
};

export const DeleteDatasetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetStatus: DatasetStatus,
    }),
);

export type DeleteDatasetResponseContent = {
  readonly datasetStatus: DatasetStatus;
};

export const DescribeDatasetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      datasetArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      datasetName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_17,
      ),
      datasetDescription: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      datasetType: Schema_optionalKey(optionalRestJsonMember(DatasetTypeEnum)),
      datasetConfig: Schema_optionalKey(optionalRestJsonMember(DatasetConfig)),
      workspaceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
      datasetSource: DatasetSource,
      datasetStatus: DatasetStatus,
      datasetCreationDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      datasetLastUpdateDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      datasetVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10),
            schemaPattern_6,
          ),
        ),
      ),
      enrichmentStatus: Schema_optionalKey(
        optionalRestJsonMember(DatasetEnrichment),
      ),
    }),
);

export type DescribeDatasetResponseContent = {
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetArn: typeof Schema_String.Type;
  readonly datasetName: typeof Schema_String.Type;
  readonly datasetDescription: typeof Schema_String.Type;
  readonly datasetType?: DatasetTypeEnum;
  readonly datasetConfig?: DatasetConfig;
  readonly workspaceName?: typeof Schema_String.Type;
  readonly metadata?: Metadata;
  readonly datasetSource: DatasetSource;
  readonly datasetStatus: DatasetStatus;
  readonly datasetCreationDate: typeof Schema_Number.Type;
  readonly datasetLastUpdateDate: typeof Schema_Number.Type;
  readonly datasetVersion?: typeof Schema_String.Type;
  readonly enrichmentStatus?: DatasetEnrichment;
};

export const UpdateDatasetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      datasetArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_9,
          ),
        ),
      ),
      datasetStatus: Schema_optionalKey(optionalRestJsonMember(DatasetStatus)),
    }),
);

export type UpdateDatasetResponseContent = {
  readonly datasetId?: typeof Schema_String.Type;
  readonly datasetArn?: typeof Schema_String.Type;
  readonly datasetStatus?: DatasetStatus;
};

export const DatasetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_17,
    ),
    description: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    sourceType: Schema_optionalKey(optionalRestJsonMember(DatasetSourceType)),
    datasetType: Schema_optionalKey(optionalRestJsonMember(DatasetTypeEnum)),
    creationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdateDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: DatasetStatus,
    enrichmentStatus: Schema_optionalKey(
      optionalRestJsonMember(DatasetEnrichment),
    ),
  }).annotate({ identifier: "DatasetSummary" }),
);

export type DatasetSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly sourceType?: DatasetSourceType;
  readonly datasetType?: DatasetTypeEnum;
  readonly creationDate: typeof Schema_Number.Type;
  readonly lastUpdateDate: typeof Schema_Number.Type;
  readonly status: DatasetStatus;
  readonly enrichmentStatus?: DatasetEnrichment;
};

export const CreateBulkImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_16,
    ),
    jobRoleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_9,
    ),
    files: Schema_Array(File),
    errorReportLocation: ErrorReportLocation,
    jobConfiguration: Schema_optionalKey(
      optionalRestJsonMember(JobConfiguration),
    ),
    adaptiveIngestion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    deleteFilesAfterImport: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    datasetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    workspaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type CreateBulkImportJobRequest = {
  readonly jobName: typeof Schema_String.Type;
  readonly jobRoleArn: typeof Schema_String.Type;
  readonly files: ReadonlyArray<File>;
  readonly errorReportLocation: ErrorReportLocation;
  readonly jobConfiguration?: JobConfiguration;
  readonly adaptiveIngestion?: typeof Schema_Boolean.Type;
  readonly deleteFilesAfterImport?: typeof Schema_Boolean.Type;
  readonly datasetId?: typeof Schema_String.Type;
  readonly workspaceName?: typeof Schema_String.Type;
};

export const DescribeBulkImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      jobName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      jobStatus: JobStatus,
      jobRoleArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      files: Schema_Array(File),
      errorReportLocation: ErrorReportLocation,
      jobConfiguration: Schema_optionalKey(
        optionalRestJsonMember(JobConfiguration),
      ),
      jobCreationDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      jobLastUpdateDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      adaptiveIngestion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      deleteFilesAfterImport: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      datasetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      workspaceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type DescribeBulkImportJobResponseContent = {
  readonly jobId: typeof Schema_String.Type;
  readonly jobName: typeof Schema_String.Type;
  readonly jobStatus: JobStatus;
  readonly jobRoleArn: typeof Schema_String.Type;
  readonly files: ReadonlyArray<File>;
  readonly errorReportLocation: ErrorReportLocation;
  readonly jobConfiguration?: JobConfiguration;
  readonly jobCreationDate: typeof Schema_Number.Type;
  readonly jobLastUpdateDate: typeof Schema_Number.Type;
  readonly adaptiveIngestion?: typeof Schema_Boolean.Type;
  readonly deleteFilesAfterImport?: typeof Schema_Boolean.Type;
  readonly datasetId?: typeof Schema_String.Type;
  readonly workspaceName?: typeof Schema_String.Type;
};

export const PipelineExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineExecutionId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    pipelineVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_6,
    ),
    status: PipelineExecutionStatus,
    executionPriority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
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
  }).annotate({ identifier: "PipelineExecutionSummary" }),
);

export type PipelineExecutionSummary = {
  readonly pipelineExecutionId: typeof Schema_String.Type;
  readonly pipelineVersion: typeof Schema_String.Type;
  readonly status: PipelineExecutionStatus;
  readonly executionPriority?: typeof Schema_Number.Type;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
};

export const ComputeNodeExecutionDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      computeNodeName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      taskName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      taskArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      taskVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      dependsOn: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
      status: ComputeNodeExecutionStatus,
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
      executionEnvironmentVariables: Schema_optionalKey(
        optionalRestJsonMember(ExecutionEnvironmentVariablesMap),
      ),
      executionMounts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Mount).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
      ),
    }).annotate({ identifier: "ComputeNodeExecutionDetails" }),
);

export type ComputeNodeExecutionDetails = {
  readonly computeNodeName: typeof Schema_String.Type;
  readonly taskName: typeof Schema_String.Type;
  readonly taskArn: typeof Schema_String.Type;
  readonly taskVersion: typeof Schema_String.Type;
  readonly dependsOn: ReadonlyArray<typeof Schema_String.Type>;
  readonly status: ComputeNodeExecutionStatus;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly executionEnvironmentVariables?: ExecutionEnvironmentVariablesMap;
  readonly executionMounts?: ReadonlyArray<Mount>;
};

export const TaskConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        containerTaskConfiguration: ContainerTaskConfiguration,
      }).annotate({ title: "containerTaskConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TaskConfiguration" }),
);

export type TaskConfiguration = {
  readonly containerTaskConfiguration: ContainerTaskConfiguration;
};

export const MountOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    computeNodes: ComputeNodeMountsMap,
  }).annotate({ identifier: "MountOverrides" }),
);

export type MountOverrides = {
  readonly computeNodes: ComputeNodeMountsMap;
};

export const GetAssetPropertyValueResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      propertyValue: Schema_optionalKey(
        optionalRestJsonMember(AssetPropertyValue),
      ),
    }),
  );

export type GetAssetPropertyValueResponseContent = {
  readonly propertyValue?: AssetPropertyValue;
};

export const GetAssetPropertyValueHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetPropertyValueHistory: Schema_Array(AssetPropertyValue),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type GetAssetPropertyValueHistoryResponseContent = {
  readonly assetPropertyValueHistory: ReadonlyArray<AssetPropertyValue>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchGetAssetPropertyValueSuccessEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      assetPropertyValue: Schema_optionalKey(
        optionalRestJsonMember(AssetPropertyValue),
      ),
    }).annotate({ identifier: "BatchGetAssetPropertyValueSuccessEntry" }),
  );

export type BatchGetAssetPropertyValueSuccessEntry = {
  readonly entryId: typeof Schema_String.Type;
  readonly assetPropertyValue?: AssetPropertyValue;
};

export const BatchGetAssetPropertyValueHistorySuccessEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      assetPropertyValueHistory: Schema_Array(AssetPropertyValue),
    }).annotate({
      identifier: "BatchGetAssetPropertyValueHistorySuccessEntry",
    }),
  );

export type BatchGetAssetPropertyValueHistorySuccessEntry = {
  readonly entryId: typeof Schema_String.Type;
  readonly assetPropertyValueHistory: ReadonlyArray<AssetPropertyValue>;
};

export const PutAssetPropertyValueEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    assetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    propertyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    propertyAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    propertyValues: Schema_Array(AssetPropertyValue),
  }).annotate({ identifier: "PutAssetPropertyValueEntry" }),
);

export type PutAssetPropertyValueEntry = {
  readonly entryId: typeof Schema_String.Type;
  readonly assetId?: typeof Schema_String.Type;
  readonly propertyId?: typeof Schema_String.Type;
  readonly propertyAlias?: typeof Schema_String.Type;
  readonly propertyValues: ReadonlyArray<AssetPropertyValue>;
};

export const GetInterpolatedAssetPropertyValuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      interpolatedAssetPropertyValues: Schema_Array(
        InterpolatedAssetPropertyValue,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type GetInterpolatedAssetPropertyValuesResponseContent = {
  readonly interpolatedAssetPropertyValues: ReadonlyArray<InterpolatedAssetPropertyValue>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const PropertyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: Schema_optionalKey(optionalRestJsonMember(Attribute)),
    measurement: Schema_optionalKey(optionalRestJsonMember(Measurement)),
    transform: Schema_optionalKey(optionalRestJsonMember(Transform)),
    metric: Schema_optionalKey(optionalRestJsonMember(Metric)),
  }).annotate({ identifier: "PropertyType" }),
);

export type PropertyType = {
  readonly attribute?: Attribute;
  readonly measurement?: Measurement;
  readonly transform?: Transform;
  readonly metric?: Metric;
};

export const Citation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reference: Schema_optionalKey(optionalRestJsonMember(Reference)),
    content: Schema_optionalKey(optionalRestJsonMember(Content)),
  }).annotate({ identifier: "Citation" }),
);

export type Citation = {
  readonly reference?: Reference;
  readonly content?: Content;
};

export const ListAssetsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetSummaries: Schema_Array(AssetSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type ListAssetsResponseContent = {
  readonly assetSummaries: ReadonlyArray<AssetSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAssociatedAssetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetSummaries: Schema_Array(AssociatedAssetsSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListAssociatedAssetsResponseContent = {
  readonly assetSummaries: ReadonlyArray<AssociatedAssetsSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAssetModelsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assetModelSummaries: Schema_Array(AssetModelSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListAssetModelsResponseContent = {
  readonly assetModelSummaries: ReadonlyArray<AssetModelSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListComputationModelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      computationModelSummaries: Schema_Array(ComputationModelSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListComputationModelsResponseContent = {
  readonly computationModelSummaries: ReadonlyArray<ComputationModelSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetSummaries: Schema_Array(DatasetSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
      workspaceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type ListDatasetsResponseContent = {
  readonly datasetSummaries: ReadonlyArray<DatasetSummary>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly workspaceName?: typeof Schema_String.Type;
};

export const ListPipelineExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pipelineExecutionSummaries: Schema_Array(PipelineExecutionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type ListPipelineExecutionsResponseContent = {
  readonly pipelineExecutionSummaries: ReadonlyArray<PipelineExecutionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    taskName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    taskConfiguration: TaskConfiguration,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateTaskRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly taskName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly taskConfiguration: TaskConfiguration;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DescribeTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      taskName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      taskArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      version: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      taskConfiguration: TaskConfiguration,
      status: ResourceStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type DescribeTaskResponseContent = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly taskName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly taskArn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly taskConfiguration: TaskConfiguration;
  readonly status: ResourceStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const UpdateTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    taskName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    taskConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TaskConfiguration),
    ),
  }),
);

export type UpdateTaskRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly taskName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly taskConfiguration?: TaskConfiguration;
};

export const DescribePipelineExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pipelineExecutionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      pipelineName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      pipelineVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      status: PipelineExecutionStatus,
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
      requestEnvironmentVariables: ExecutionEnvironmentVariables,
      requestMountOverrides: Schema_optionalKey(
        optionalRestJsonMember(MountOverrides),
      ),
      executionPriority: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
      ),
      computeNodeExecutionDetails: Schema_Array(ComputeNodeExecutionDetails),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type DescribePipelineExecutionResponseContent = {
  readonly pipelineExecutionId: typeof Schema_String.Type;
  readonly pipelineName: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly pipelineVersion: typeof Schema_String.Type;
  readonly status: PipelineExecutionStatus;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly requestEnvironmentVariables: ExecutionEnvironmentVariables;
  readonly requestMountOverrides?: MountOverrides;
  readonly executionPriority?: typeof Schema_Number.Type;
  readonly computeNodeExecutionDetails: ReadonlyArray<ComputeNodeExecutionDetails>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const StartPipelineExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      pipelineName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      executionEnvironmentVariableOverrides: Schema_optionalKey(
        optionalRestJsonMember(ExecutionEnvironmentVariables),
      ),
      executionMountOverrides: Schema_optionalKey(
        optionalRestJsonMember(MountOverrides),
      ),
      executionPriority: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type StartPipelineExecutionRequest = {
  readonly workspaceName: typeof Schema_String.Type;
  readonly pipelineName: typeof Schema_String.Type;
  readonly executionEnvironmentVariableOverrides?: ExecutionEnvironmentVariables;
  readonly executionMountOverrides?: MountOverrides;
  readonly executionPriority?: typeof Schema_Number.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const BatchGetAssetPropertyValueResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errorEntries: Schema_Array(BatchGetAssetPropertyValueErrorEntry),
      successEntries: Schema_Array(BatchGetAssetPropertyValueSuccessEntry),
      skippedEntries: Schema_Array(BatchGetAssetPropertyValueSkippedEntry),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type BatchGetAssetPropertyValueResponseContent = {
  readonly errorEntries: ReadonlyArray<BatchGetAssetPropertyValueErrorEntry>;
  readonly successEntries: ReadonlyArray<BatchGetAssetPropertyValueSuccessEntry>;
  readonly skippedEntries: ReadonlyArray<BatchGetAssetPropertyValueSkippedEntry>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchGetAssetPropertyValueHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errorEntries: Schema_Array(BatchGetAssetPropertyValueHistoryErrorEntry),
      successEntries: Schema_Array(
        BatchGetAssetPropertyValueHistorySuccessEntry,
      ),
      skippedEntries: Schema_Array(
        BatchGetAssetPropertyValueHistorySkippedEntry,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type BatchGetAssetPropertyValueHistoryResponseContent = {
  readonly errorEntries: ReadonlyArray<BatchGetAssetPropertyValueHistoryErrorEntry>;
  readonly successEntries: ReadonlyArray<BatchGetAssetPropertyValueHistorySuccessEntry>;
  readonly skippedEntries: ReadonlyArray<BatchGetAssetPropertyValueHistorySkippedEntry>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchPutAssetPropertyValueRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enablePartialEntryProcessing: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      entries: Schema_Array(PutAssetPropertyValueEntry),
    }),
  );

export type BatchPutAssetPropertyValueRequest = {
  readonly enablePartialEntryProcessing?: typeof Schema_Boolean.Type;
  readonly entries: ReadonlyArray<PutAssetPropertyValueEntry>;
};

export const AssetModelPropertyDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      externalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(128),
            schemaPattern_13,
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      dataType: PropertyDataType,
      dataTypeSpec: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      unit: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      type: PropertyType,
    }).annotate({ identifier: "AssetModelPropertyDefinition" }),
);

export type AssetModelPropertyDefinition = {
  readonly id?: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly dataType: PropertyDataType;
  readonly dataTypeSpec?: typeof Schema_String.Type;
  readonly unit?: typeof Schema_String.Type;
  readonly type: PropertyType;
};

export const AssetModelProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(13),
          Schema_isMaxCodePoints(139),
          schemaPattern,
        ),
      ),
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    dataType: PropertyDataType,
    dataTypeSpec: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    unit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    type: PropertyType,
    path: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetModelPropertyPathSegment)),
    ),
  }).annotate({ identifier: "AssetModelProperty" }),
);

export type AssetModelProperty = {
  readonly id?: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly dataType: PropertyDataType;
  readonly dataTypeSpec?: typeof Schema_String.Type;
  readonly unit?: typeof Schema_String.Type;
  readonly type: PropertyType;
  readonly path?: ReadonlyArray<AssetModelPropertyPathSegment>;
};

export const Property = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_4,
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_3),
      ),
    ),
    notification: Schema_optionalKey(
      optionalRestJsonMember(PropertyNotification),
    ),
    dataType: PropertyDataType,
    unit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(PropertyType)),
    path: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetPropertyPathSegment)),
    ),
  }).annotate({ identifier: "Property" }),
);

export type Property = {
  readonly id: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly alias?: typeof Schema_String.Type;
  readonly notification?: PropertyNotification;
  readonly dataType: PropertyDataType;
  readonly unit?: typeof Schema_String.Type;
  readonly type?: PropertyType;
  readonly path?: ReadonlyArray<AssetPropertyPathSegment>;
};

export const AssetModelPropertySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    dataType: PropertyDataType,
    dataTypeSpec: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    unit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    type: PropertyType,
    assetModelCompositeModelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    path: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetModelPropertyPathSegment)),
    ),
    interfaceSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InterfaceSummary)),
    ),
  }).annotate({ identifier: "AssetModelPropertySummary" }),
);

export type AssetModelPropertySummary = {
  readonly id?: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly dataType: PropertyDataType;
  readonly dataTypeSpec?: typeof Schema_String.Type;
  readonly unit?: typeof Schema_String.Type;
  readonly type: PropertyType;
  readonly assetModelCompositeModelId?: typeof Schema_String.Type;
  readonly path?: ReadonlyArray<AssetModelPropertyPathSegment>;
  readonly interfaceSummaries?: ReadonlyArray<InterfaceSummary>;
};

export const InvocationOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    citations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Citation)),
    ),
  }).annotate({ identifier: "InvocationOutput" }),
);

export type InvocationOutput = {
  readonly message?: typeof Schema_String.Type;
  readonly citations?: ReadonlyArray<Citation>;
};

export const CreateAssetModelCompositeModelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      assetModelCompositeModelExternalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(128),
            schemaPattern_13,
          ),
        ),
      ),
      parentAssetModelCompositeModelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(13),
            Schema_isMaxCodePoints(139),
            schemaPattern,
          ),
        ),
      ),
      assetModelCompositeModelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      assetModelCompositeModelDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      assetModelCompositeModelName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      assetModelCompositeModelType: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      composedAssetModelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(13),
            Schema_isMaxCodePoints(139),
            schemaPattern,
          ),
        ),
      ),
      assetModelCompositeModelProperties: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetModelPropertyDefinition)),
      ),
      ifMatch: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      ifNoneMatch: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
      ),
      matchForVersionType: Schema_optionalKey(
        optionalRestJsonMember(AssetModelVersionType),
      ),
    }),
  );

export type CreateAssetModelCompositeModelRequest = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly assetModelCompositeModelExternalId?: typeof Schema_String.Type;
  readonly parentAssetModelCompositeModelId?: typeof Schema_String.Type;
  readonly assetModelCompositeModelId?: typeof Schema_String.Type;
  readonly assetModelCompositeModelDescription?: typeof Schema_String.Type;
  readonly assetModelCompositeModelName: typeof Schema_String.Type;
  readonly assetModelCompositeModelType: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly composedAssetModelId?: typeof Schema_String.Type;
  readonly assetModelCompositeModelProperties?: ReadonlyArray<AssetModelPropertyDefinition>;
  readonly ifMatch?: typeof Schema_String.Type;
  readonly ifNoneMatch?: typeof Schema_String.Type;
  readonly matchForVersionType?: AssetModelVersionType;
};

export const AssetModelCompositeModelDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
      externalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(128),
            schemaPattern_13,
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      type: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      properties: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetModelPropertyDefinition)),
      ),
    }).annotate({ identifier: "AssetModelCompositeModelDefinition" }),
  );

export type AssetModelCompositeModelDefinition = {
  readonly id?: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly properties?: ReadonlyArray<AssetModelPropertyDefinition>;
};

export const DescribeAssetModelCompositeModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetModelCompositeModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetModelCompositeModelExternalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(128),
            schemaPattern_13,
          ),
        ),
      ),
      assetModelCompositeModelPath: Schema_Array(
        AssetModelCompositeModelPathSegment,
      ),
      assetModelCompositeModelName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      assetModelCompositeModelDescription: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      assetModelCompositeModelType: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      assetModelCompositeModelProperties: Schema_Array(AssetModelProperty),
      compositionDetails: Schema_optionalKey(
        optionalRestJsonMember(CompositionDetails),
      ),
      assetModelCompositeModelSummaries: Schema_Array(
        AssetModelCompositeModelSummary,
      ),
      actionDefinitions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ActionDefinition)),
      ),
    }),
  );

export type DescribeAssetModelCompositeModelResponseContent = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly assetModelCompositeModelId: typeof Schema_String.Type;
  readonly assetModelCompositeModelExternalId?: typeof Schema_String.Type;
  readonly assetModelCompositeModelPath: ReadonlyArray<AssetModelCompositeModelPathSegment>;
  readonly assetModelCompositeModelName: typeof Schema_String.Type;
  readonly assetModelCompositeModelDescription: typeof Schema_String.Type;
  readonly assetModelCompositeModelType: typeof Schema_String.Type;
  readonly assetModelCompositeModelProperties: ReadonlyArray<AssetModelProperty>;
  readonly compositionDetails?: CompositionDetails;
  readonly assetModelCompositeModelSummaries: ReadonlyArray<AssetModelCompositeModelSummary>;
  readonly actionDefinitions?: ReadonlyArray<ActionDefinition>;
};

export const UpdateAssetModelCompositeModelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      assetModelCompositeModelId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(139),
        schemaPattern,
      ),
      assetModelCompositeModelExternalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(128),
            schemaPattern_13,
          ),
        ),
      ),
      assetModelCompositeModelDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      assetModelCompositeModelName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      assetModelCompositeModelProperties: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetModelProperty)),
      ),
      ifMatch: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      ifNoneMatch: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
      ),
      matchForVersionType: Schema_optionalKey(
        optionalRestJsonMember(AssetModelVersionType),
      ),
    }),
  );

export type UpdateAssetModelCompositeModelRequest = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly assetModelCompositeModelId: typeof Schema_String.Type;
  readonly assetModelCompositeModelExternalId?: typeof Schema_String.Type;
  readonly assetModelCompositeModelDescription?: typeof Schema_String.Type;
  readonly assetModelCompositeModelName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly assetModelCompositeModelProperties?: ReadonlyArray<AssetModelProperty>;
  readonly ifMatch?: typeof Schema_String.Type;
  readonly ifNoneMatch?: typeof Schema_String.Type;
  readonly matchForVersionType?: AssetModelVersionType;
};

export const AssetModelCompositeModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    type: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    properties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetModelProperty)),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(13),
          Schema_isMaxCodePoints(139),
          schemaPattern,
        ),
      ),
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "AssetModelCompositeModel" }),
);

export type AssetModelCompositeModel = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly properties?: ReadonlyArray<AssetModelProperty>;
  readonly id?: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
};

export const CompositeModelProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    type: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    assetProperty: Property,
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "CompositeModelProperty" }),
);

export type CompositeModelProperty = {
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly assetProperty: Property;
  readonly id?: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
};

export const ListAssetModelPropertiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelPropertySummaries: Schema_Array(AssetModelPropertySummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListAssetModelPropertiesResponseContent = {
  readonly assetModelPropertySummaries: ReadonlyArray<AssetModelPropertySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ResponseStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        trace: Trace,
      }).annotate({ title: "trace" }),
      Schema_Struct({
        output: InvocationOutput,
      }).annotate({ title: "output" }),
      Schema_Struct({
        accessDeniedException: AccessDeniedException,
      }).annotate({ title: "accessDeniedException" }),
      Schema_Struct({
        conflictingOperationException: ConflictingOperationException,
      }).annotate({ title: "conflictingOperationException" }),
      Schema_Struct({
        internalFailureException: InternalFailureException,
      }).annotate({ title: "internalFailureException" }),
      Schema_Struct({
        invalidRequestException: InvalidRequestException,
      }).annotate({ title: "invalidRequestException" }),
      Schema_Struct({
        limitExceededException: LimitExceededException,
      }).annotate({ title: "limitExceededException" }),
      Schema_Struct({
        resourceNotFoundException: ResourceNotFoundException,
      }).annotate({ title: "resourceNotFoundException" }),
      Schema_Struct({
        throttlingException: ThrottlingException,
      }).annotate({ title: "throttlingException" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResponseStream" }),
);

export type ResponseStream =
  | {
      readonly trace: Trace;
    }
  | {
      readonly output: InvocationOutput;
    }
  | {
      readonly accessDeniedException: AccessDeniedException;
    }
  | {
      readonly conflictingOperationException: ConflictingOperationException;
    }
  | {
      readonly internalFailureException: InternalFailureException;
    }
  | {
      readonly invalidRequestException: InvalidRequestException;
    }
  | {
      readonly limitExceededException: LimitExceededException;
    }
  | {
      readonly resourceNotFoundException: ResourceNotFoundException;
    }
  | {
      readonly throttlingException: ThrottlingException;
    };

export const CreateAssetModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetModelName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    assetModelType: Schema_optionalKey(optionalRestJsonMember(AssetModelType)),
    assetModelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    assetModelExternalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    assetModelDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    assetModelProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetModelPropertyDefinition)),
    ),
    assetModelHierarchies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetModelHierarchyDefinition)),
    ),
    assetModelCompositeModels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetModelCompositeModelDefinition)),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateAssetModelRequest = {
  readonly assetModelName: typeof Schema_String.Type;
  readonly assetModelType?: AssetModelType;
  readonly assetModelId?: typeof Schema_String.Type;
  readonly assetModelExternalId?: typeof Schema_String.Type;
  readonly assetModelDescription?: typeof Schema_String.Type;
  readonly assetModelProperties?: ReadonlyArray<AssetModelPropertyDefinition>;
  readonly assetModelHierarchies?: ReadonlyArray<AssetModelHierarchyDefinition>;
  readonly assetModelCompositeModels?: ReadonlyArray<AssetModelCompositeModelDefinition>;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const DescribeAssetModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetModelExternalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(128),
            schemaPattern_13,
          ),
        ),
      ),
      assetModelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_9,
      ),
      assetModelName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      assetModelType: Schema_optionalKey(
        optionalRestJsonMember(AssetModelType),
      ),
      assetModelDescription: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      assetModelProperties: Schema_Array(AssetModelProperty),
      assetModelHierarchies: Schema_Array(AssetModelHierarchy),
      assetModelCompositeModels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetModelCompositeModel)),
      ),
      assetModelCompositeModelSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetModelCompositeModelSummary)),
      ),
      assetModelCreationDate: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
      assetModelLastUpdateDate: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
      assetModelStatus: AssetModelStatus,
      assetModelVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10),
            schemaPattern_6,
          ),
        ),
      ),
      interfaceDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InterfaceRelationship)),
      ),
    }),
  );

export type DescribeAssetModelResponseContent = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly assetModelExternalId?: typeof Schema_String.Type;
  readonly assetModelArn: typeof Schema_String.Type;
  readonly assetModelName: typeof Schema_String.Type;
  readonly assetModelType?: AssetModelType;
  readonly assetModelDescription: typeof Schema_String.Type;
  readonly assetModelProperties: ReadonlyArray<AssetModelProperty>;
  readonly assetModelHierarchies: ReadonlyArray<AssetModelHierarchy>;
  readonly assetModelCompositeModels?: ReadonlyArray<AssetModelCompositeModel>;
  readonly assetModelCompositeModelSummaries?: ReadonlyArray<AssetModelCompositeModelSummary>;
  readonly assetModelCreationDate: typeof Schema_Number.Type;
  readonly assetModelLastUpdateDate: typeof Schema_Number.Type;
  readonly assetModelStatus: AssetModelStatus;
  readonly assetModelVersion?: typeof Schema_String.Type;
  readonly interfaceDetails?: ReadonlyArray<InterfaceRelationship>;
};

export const UpdateAssetModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetModelId: Schema_String.check(
      Schema_isMinCodePoints(13),
      Schema_isMaxCodePoints(139),
      schemaPattern,
    ),
    assetModelExternalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    assetModelName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    assetModelDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    assetModelProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetModelProperty)),
    ),
    assetModelHierarchies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetModelHierarchy)),
    ),
    assetModelCompositeModels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetModelCompositeModel)),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    ifMatch: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
    ),
    ifNoneMatch: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    matchForVersionType: Schema_optionalKey(
      optionalRestJsonMember(AssetModelVersionType),
    ),
  }),
);

export type UpdateAssetModelRequest = {
  readonly assetModelId: typeof Schema_String.Type;
  readonly assetModelExternalId?: typeof Schema_String.Type;
  readonly assetModelName: typeof Schema_String.Type;
  readonly assetModelDescription?: typeof Schema_String.Type;
  readonly assetModelProperties?: ReadonlyArray<AssetModelProperty>;
  readonly assetModelHierarchies?: ReadonlyArray<AssetModelHierarchy>;
  readonly assetModelCompositeModels?: ReadonlyArray<AssetModelCompositeModel>;
  readonly clientToken?: typeof Schema_String.Type;
  readonly ifMatch?: typeof Schema_String.Type;
  readonly ifNoneMatch?: typeof Schema_String.Type;
  readonly matchForVersionType?: AssetModelVersionType;
};

export const DescribeAssetPropertyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assetId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetExternalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(128),
            schemaPattern_13,
          ),
        ),
      ),
      assetName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      assetModelId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_4,
      ),
      assetProperty: Schema_optionalKey(optionalRestJsonMember(Property)),
      compositeModel: Schema_optionalKey(
        optionalRestJsonMember(CompositeModelProperty),
      ),
    }),
  );

export type DescribeAssetPropertyResponseContent = {
  readonly assetId: typeof Schema_String.Type;
  readonly assetExternalId?: typeof Schema_String.Type;
  readonly assetName: typeof Schema_String.Type;
  readonly assetModelId: typeof Schema_String.Type;
  readonly assetProperty?: Property;
  readonly compositeModel?: CompositeModelProperty;
};

export const InvokeAssistantResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    body: ResponseStream,
    conversationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_21,
    ),
  }),
);

export type InvokeAssistantResponse = {
  readonly body: ResponseStream;
  readonly conversationId: typeof Schema_String.Type;
};

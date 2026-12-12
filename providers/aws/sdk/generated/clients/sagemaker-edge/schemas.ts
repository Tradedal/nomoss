// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _\\.]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9\\/])*$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s3:\\/\\/([^/]+)\\/?(.*)$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9](-*[a-z0-9])*$", "u")),
);

export const GetDeploymentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    DeviceFleetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
  }),
);

export type GetDeploymentsRequest = typeof GetDeploymentsRequest.Type;

export const InternalServiceException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServiceException = typeof InternalServiceException.Type;

export const GetDeviceRegistrationRequest = GetDeploymentsRequest;

export type GetDeviceRegistrationRequest =
  typeof GetDeviceRegistrationRequest.Type;

export const GetDeviceRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeviceRegistration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
      CacheTTL: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
    }),
  );

export type GetDeviceRegistrationResponseContent =
  typeof GetDeviceRegistrationResponseContent.Type;

export const EdgeMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Dimension: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_4,
        ),
      ),
    ),
    MetricName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Timestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "EdgeMetric" }),
);

export type EdgeMetric = typeof EdgeMetric.Type;

export const DeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentType" }),
);

export type DeploymentType = typeof DeploymentType.Type;

export const FailureHandlingPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailureHandlingPolicy" }),
);

export type FailureHandlingPolicy = typeof FailureHandlingPolicy.Type;

export const ModelState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ModelState" }),
);

export type ModelState = typeof ModelState.Type;

export const DeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentStatus" }),
);

export type DeploymentStatus = typeof DeploymentStatus.Type;

export const ChecksumType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChecksumType" }),
);

export type ChecksumType = typeof ChecksumType.Type;

export const Model = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ModelVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    LatestSampleTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LatestInference: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ModelMetrics: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EdgeMetric)),
    ),
  }).annotate({ identifier: "Model" }),
);

export type Model = typeof Model.Type;

export const DeploymentModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelHandle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
    ModelName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ModelVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    DesiredState: Schema_optionalKey(optionalRestJsonMember(ModelState)),
    State: Schema_optionalKey(optionalRestJsonMember(ModelState)),
    Status: Schema_optionalKey(optionalRestJsonMember(DeploymentStatus)),
    StatusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RollbackFailureReason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "DeploymentModel" }),
);

export type DeploymentModel = typeof DeploymentModel.Type;

export const Checksum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(ChecksumType)),
    Sum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "Checksum" }),
);

export type Checksum = typeof Checksum.Type;

export const DeploymentResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeploymentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
    DeploymentStatus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
    DeploymentStatusMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DeploymentStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DeploymentEndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DeploymentModels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DeploymentModel)),
    ),
  }).annotate({ identifier: "DeploymentResult" }),
);

export type DeploymentResult = typeof DeploymentResult.Type;

export const Definition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelHandle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
    S3Url: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    Checksum: Schema_optionalKey(optionalRestJsonMember(Checksum)),
    State: Schema_optionalKey(optionalRestJsonMember(ModelState)),
  }).annotate({ identifier: "Definition" }),
);

export type Definition = typeof Definition.Type;

export const SendHeartbeatRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AgentMetrics: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EdgeMetric)),
    ),
    Models: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Model))),
    AgentVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    DeviceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    DeviceFleetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    DeploymentResult: Schema_optionalKey(
      optionalRestJsonMember(DeploymentResult),
    ),
  }),
);

export type SendHeartbeatRequest = typeof SendHeartbeatRequest.Type;

export const EdgeDeployment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeploymentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(DeploymentType)),
    FailureHandlingPolicy: Schema_optionalKey(
      optionalRestJsonMember(FailureHandlingPolicy),
    ),
    Definitions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Definition)),
    ),
  }).annotate({ identifier: "EdgeDeployment" }),
);

export type EdgeDeployment = typeof EdgeDeployment.Type;

export const GetDeploymentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Deployments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EdgeDeployment)),
      ),
    }),
);

export type GetDeploymentsResponseContent =
  typeof GetDeploymentsResponseContent.Type;

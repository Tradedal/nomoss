// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:network-connector:[a-zA-Z0-9-_]+(:[1-9][0-9]*)?)|[a-zA-Z0-9_-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:network-connector:[a-zA-Z0-9-_]+(:[1-9][0-9]*)?)$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[0-9a-z]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u")),
);

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const NetworkConnectorLimitExceededException =
  InvalidParameterValueException;

export type NetworkConnectorLimitExceededException =
  typeof NetworkConnectorLimitExceededException.Type;

export const ResourceConflictException = InvalidParameterValueException;

export type ResourceConflictException = typeof ResourceConflictException.Type;

export const ServiceException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ServiceException = typeof ServiceException.Type;

export const DeleteNetworkConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
      ),
    }),
);

export type DeleteNetworkConnectorRequest =
  typeof DeleteNetworkConnectorRequest.Type;

export const ResourceNotFoundException = ServiceException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const GetNetworkConnectorRequest = DeleteNetworkConnectorRequest;

export type GetNetworkConnectorRequest = typeof GetNetworkConnectorRequest.Type;

export const NetworkConnectorTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "NetworkConnectorTags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type NetworkConnectorTags = typeof NetworkConnectorTags.Type;

export const NetworkConnectorState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkConnectorState" }),
);

export type NetworkConnectorState = typeof NetworkConnectorState.Type;

export const ThrottleReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThrottleReason" }),
);

export type ThrottleReason = typeof ThrottleReason.Type;

export const NetworkConnectorStateReasonCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "NetworkConnectorStateReasonCode" }),
);

export type NetworkConnectorStateReasonCode =
  typeof NetworkConnectorStateReasonCode.Type;

export const NetworkConnectorLastUpdateStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "NetworkConnectorLastUpdateStatus" }),
  );

export type NetworkConnectorLastUpdateStatus =
  typeof NetworkConnectorLastUpdateStatus.Type;

export const NetworkConnectorLastUpdateStatusReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "NetworkConnectorLastUpdateStatusReasonCode",
    }),
  );

export type NetworkConnectorLastUpdateStatusReasonCode =
  typeof NetworkConnectorLastUpdateStatusReasonCode.Type;

export const NetworkConnectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkConnectorType" }),
);

export type NetworkConnectorType = typeof NetworkConnectorType.Type;

export const NetworkProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkProtocol" }),
);

export type NetworkProtocol = typeof NetworkProtocol.Type;

export const ComputeResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComputeResourceType" }),
);

export type ComputeResourceType = typeof ComputeResourceType.Type;

export const ListNetworkConnectorVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(NetworkConnectorState)),
      Marker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: Schema_optionalKey(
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

export type ListNetworkConnectorVersionsRequest =
  typeof ListNetworkConnectorVersionsRequest.Type;

export const ListNetworkConnectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      State: Schema_optionalKey(optionalRestJsonMember(NetworkConnectorState)),
      Marker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: Schema_optionalKey(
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

export type ListNetworkConnectorsRequest =
  typeof ListNetworkConnectorsRequest.Type;

export const TooManyRequestsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: Schema_optionalKey(optionalRestJsonMember(ThrottleReason)),
  }),
);

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const NetworkConnectorVersionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
        schemaPattern_3,
      ),
      VersionArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
        schemaPattern_3,
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
        schemaPattern,
      ),
      Id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
      ),
      Version: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      State: NetworkConnectorState,
      StateReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      StateReasonCode: Schema_optionalKey(
        optionalRestJsonMember(NetworkConnectorStateReasonCode),
      ),
      LastModified: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "NetworkConnectorVersionSummary" }),
);

export type NetworkConnectorVersionSummary =
  typeof NetworkConnectorVersionSummary.Type;

export const NetworkConnectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
      schemaPattern_3,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
      schemaPattern,
    ),
    Id: Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(140)),
    Type: NetworkConnectorType,
    State: Schema_optionalKey(optionalRestJsonMember(NetworkConnectorState)),
    LastModified: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    LatestVersionArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(140),
          schemaPattern_3,
        ),
      ),
    ),
    LatestVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "NetworkConnectorSummary" }),
);

export type NetworkConnectorSummary = typeof NetworkConnectorSummary.Type;

export const NetworkConnectorVpcEgressConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubnetIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
              schemaPattern_5,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(16)),
        ),
      ),
      SecurityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
              schemaPattern_6,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(16)),
        ),
      ),
      NetworkProtocol: Schema_optionalKey(
        optionalRestJsonMember(NetworkProtocol),
      ),
      AssociatedComputeResourceTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ComputeResourceType).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }).annotate({ identifier: "NetworkConnectorVpcEgressConfiguration" }),
  );

export type NetworkConnectorVpcEgressConfiguration =
  typeof NetworkConnectorVpcEgressConfiguration.Type;

export const ListNetworkConnectorVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NetworkConnectorVersions: Schema_Array(
        NetworkConnectorVersionSummary,
      ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
      NextMarker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListNetworkConnectorVersionsResponseContent =
  typeof ListNetworkConnectorVersionsResponseContent.Type;

export const ListNetworkConnectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NetworkConnectors: Schema_Array(NetworkConnectorSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
      NextMarker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListNetworkConnectorsResponseContent =
  typeof ListNetworkConnectorsResponseContent.Type;

export const NetworkConnectorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          VpcEgressConfiguration: NetworkConnectorVpcEgressConfiguration,
        }).annotate({ title: "VpcEgressConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "NetworkConnectorConfiguration" }),
);

export type NetworkConnectorConfiguration =
  typeof NetworkConnectorConfiguration.Type;

export const CreateNetworkConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
        schemaPattern,
      ),
      Configuration: NetworkConnectorConfiguration,
      OperatorRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(10000),
            schemaPattern_2,
          ),
        ),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(NetworkConnectorTags)),
    }),
);

export type CreateNetworkConnectorRequest =
  typeof CreateNetworkConnectorRequest.Type;

export const CreateNetworkConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
        schemaPattern_3,
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
        schemaPattern,
      ),
      Id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
      ),
      VersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(140),
            schemaPattern_3,
          ),
        ),
      ),
      Version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      Configuration: Schema_optionalKey(
        optionalRestJsonMember(NetworkConnectorConfiguration),
      ),
      OperatorRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(10000),
            schemaPattern_2,
          ),
        ),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(NetworkConnectorState)),
    }),
  );

export type CreateNetworkConnectorResponseContent =
  typeof CreateNetworkConnectorResponseContent.Type;

export const DeleteNetworkConnectorResponseContent =
  CreateNetworkConnectorResponseContent;

export type DeleteNetworkConnectorResponseContent =
  typeof DeleteNetworkConnectorResponseContent.Type;

export const GetNetworkConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
        schemaPattern_3,
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
        schemaPattern,
      ),
      Id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
      ),
      VersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(140),
            schemaPattern_3,
          ),
        ),
      ),
      Version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      LatestVersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(140),
            schemaPattern_3,
          ),
        ),
      ),
      LatestVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      Configuration: Schema_optionalKey(
        optionalRestJsonMember(NetworkConnectorConfiguration),
      ),
      OperatorRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(10000),
            schemaPattern_2,
          ),
        ),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(NetworkConnectorState)),
      StateReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      StateReasonCode: Schema_optionalKey(
        optionalRestJsonMember(NetworkConnectorStateReasonCode),
      ),
      LastUpdateStatus: Schema_optionalKey(
        optionalRestJsonMember(NetworkConnectorLastUpdateStatus),
      ),
      LastUpdateStatusReason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      LastUpdateStatusReasonCode: Schema_optionalKey(
        optionalRestJsonMember(NetworkConnectorLastUpdateStatusReasonCode),
      ),
      LastModified: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetNetworkConnectorResponseContent =
  typeof GetNetworkConnectorResponseContent.Type;

export const UpdateNetworkConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
      ),
      Configuration: Schema_optionalKey(
        optionalRestJsonMember(NetworkConnectorConfiguration),
      ),
      OperatorRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(10000),
            schemaPattern_2,
          ),
        ),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
);

export type UpdateNetworkConnectorRequest =
  typeof UpdateNetworkConnectorRequest.Type;

export const UpdateNetworkConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
        schemaPattern_3,
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
        schemaPattern,
      ),
      Id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
      ),
      VersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(140),
            schemaPattern_3,
          ),
        ),
      ),
      Version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      OperatorRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(10000),
            schemaPattern_2,
          ),
        ),
      ),
      Configuration: Schema_optionalKey(
        optionalRestJsonMember(NetworkConnectorConfiguration),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(NetworkConnectorState)),
      LastUpdateStatus: Schema_optionalKey(
        optionalRestJsonMember(NetworkConnectorLastUpdateStatus),
      ),
      LastUpdateStatusReason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      LastModified: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type UpdateNetworkConnectorResponseContent =
  typeof UpdateNetworkConnectorResponseContent.Type;

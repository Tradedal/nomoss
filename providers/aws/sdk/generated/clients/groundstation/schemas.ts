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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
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
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ a-zA-Z0-9_:-]{1,256}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:groundstation:[-a-z0-9]{1,50}:[0-9]{12}:config\\/[a-z0-9]+(-[a-z0-9]+){0,4}\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(\\/.{1,256})?$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-.]{1,63}:iam::[0-9]{12}:role\\/[\\w+=,.@-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:groundstation:[-a-z0-9]{1,50}:[0-9]{12}:mission-profile\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:groundstation:([-a-z0-9]{1,50})?:[0-9]{12}:satellite\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:groundstation:[-a-z0-9]{1,50}:[0-9]{12}:dataflow-endpoint-group\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ a-zA-Z0-9-._:=]{4,97}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-/+_.=]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(arn:aws:)[\\s\\S]{0,1024}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]{1,64}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]{0,16}:kms:[-a-z0-9]{1,50}:[0-9]{12}:((alias\\/[a-zA-Z0-9:/_-]{1,256}))$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^alias\\/[a-zA-Z0-9:/_-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ a-zA-Z0-9-._:=]{4,256}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(0|[1-9]\\d*)(\\.(0|[1-9]\\d*))*$", "u"),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]{10,64}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9.-]{1,64}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]{1,64}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_\\-=/]|\\{satellite_id\\}|\\{config-name\\}|\\{s3-config-id\\}|\\{year\\}|\\{month\\}|\\{day\\}){1,900}$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9.-]{3,63}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9!*'\\)\\(./_-]{1,1024}$", "u"),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]{1,1024}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp('^[{}\\[\\]:.,"0-9A-Za-z\\-_\\s]{2,8192}$', "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^1 [ 0-9A-HJ-NP-Z][ 0-9]{4}[A-Z] [ 0-9]{5}[ A-Z]{3} [ 0-9]{5}[.][ 0-9]{8} (?:(?:[ 0+-][.][ 0-9]{8})|(?: [ +-][.][ 0-9]{7})) [ +-][ 0-9]{5}[+-][ 0-9] [ +-][ 0-9]{5}[+-][ 0-9] [ 0-9] [ 0-9]{4}[ 0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^2 [ 0-9A-HJ-NP-Z][ 0-9]{4} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{7} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{2}[.][ 0-9]{13}[ 0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-.]{1,63}:kinesis:[-a-z0-9]{1,50}:[0-9]{12}:stream\\/[a-zA-Z0-9_.-]{1,128}$",
      "u",
    ),
  ),
);

export const CancelContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contactId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type CancelContactRequest = {
  readonly contactId: typeof Schema_String.Type;
};

export const CancelContactResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      contactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      versionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(128).annotate({
              expected: "a value less than or equal to 128",
            }),
          ),
        ),
      ),
    }),
);

export type CancelContactResponseContent = {
  readonly contactId?: typeof Schema_String.Type;
  readonly versionId?: typeof Schema_Number.Type;
};

export const DependencyException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    parameterName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DependencyException = {
  readonly message?: typeof Schema_String.Type;
  readonly parameterName?: typeof Schema_String.Type;
};

export const InvalidParameterException = DependencyException;

export type InvalidParameterException = {
  readonly message?: typeof Schema_String.Type;
  readonly parameterName?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceLimitExceededException = DependencyException;

export type ResourceLimitExceededException = {
  readonly message?: typeof Schema_String.Type;
  readonly parameterName?: typeof Schema_String.Type;
};

export const CreateDataflowEndpointGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataflowEndpointGroupId: Schema_optionalKey(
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

export type CreateDataflowEndpointGroupResponseContent = {
  readonly dataflowEndpointGroupId?: typeof Schema_String.Type;
};

export const CreateDataflowEndpointGroupV2ResponseContent =
  CreateDataflowEndpointGroupResponseContent;

export type CreateDataflowEndpointGroupV2ResponseContent = {
  readonly dataflowEndpointGroupId?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = DependencyException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
  readonly parameterName?: typeof Schema_String.Type;
};

export const CreateEphemerisResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ephemerisId: Schema_optionalKey(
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

export type CreateEphemerisResponseContent = {
  readonly ephemerisId?: typeof Schema_String.Type;
};

export const CreateMissionProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      missionProfileId: Schema_optionalKey(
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

export type CreateMissionProfileResponseContent = {
  readonly missionProfileId?: typeof Schema_String.Type;
};

export const DeleteDataflowEndpointGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataflowEndpointGroupId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type DeleteDataflowEndpointGroupRequest = {
  readonly dataflowEndpointGroupId: typeof Schema_String.Type;
};

export const DeleteDataflowEndpointGroupResponseContent =
  CreateDataflowEndpointGroupResponseContent;

export type DeleteDataflowEndpointGroupResponseContent = {
  readonly dataflowEndpointGroupId?: typeof Schema_String.Type;
};

export const DeleteEphemerisRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ephemerisId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteEphemerisRequest = {
  readonly ephemerisId: typeof Schema_String.Type;
};

export const DeleteEphemerisResponseContent = CreateEphemerisResponseContent;

export type DeleteEphemerisResponseContent = {
  readonly ephemerisId?: typeof Schema_String.Type;
};

export const ResourceInUseException = ResourceNotFoundException;

export type ResourceInUseException = {
  readonly message?: typeof Schema_String.Type;
};

export const DeleteMissionProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      missionProfileId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type DeleteMissionProfileRequest = {
  readonly missionProfileId: typeof Schema_String.Type;
};

export const DeleteMissionProfileResponseContent =
  CreateMissionProfileResponseContent;

export type DeleteMissionProfileResponseContent = {
  readonly missionProfileId?: typeof Schema_String.Type;
};

export const DescribeContactRequest = CancelContactRequest;

export type DescribeContactRequest = {
  readonly contactId: typeof Schema_String.Type;
};

export const DescribeContactVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      contactId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      versionId: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    }),
);

export type DescribeContactVersionRequest = {
  readonly contactId: typeof Schema_String.Type;
  readonly versionId: typeof Schema_Number.Type;
};

export const DescribeEphemerisRequest = DeleteEphemerisRequest;

export type DescribeEphemerisRequest = {
  readonly ephemerisId: typeof Schema_String.Type;
};

export const GetAgentConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type GetAgentConfigurationRequest = {
  readonly agentId: typeof Schema_String.Type;
};

export const GetAgentConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      taskingDocument: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetAgentConfigurationResponseContent = {
  readonly agentId?: typeof Schema_String.Type;
  readonly taskingDocument?: typeof Schema_String.Type;
};

export const GetAgentTaskResponseUrlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      taskId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type GetAgentTaskResponseUrlRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
};

export const GetAgentTaskResponseUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      taskId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      presignedLogUrl: Schema_String,
    }),
  );

export type GetAgentTaskResponseUrlResponseContent = {
  readonly agentId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly presignedLogUrl: typeof Schema_String.Type;
};

export const GetDataflowEndpointGroupRequest =
  DeleteDataflowEndpointGroupRequest;

export type GetDataflowEndpointGroupRequest = {
  readonly dataflowEndpointGroupId: typeof Schema_String.Type;
};

export const GetMinuteUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    month: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(12).annotate({
        expected: "a value less than or equal to 12",
      }),
    ),
    year: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(2018).annotate({
        expected: "a value greater than or equal to 2018",
      }),
      Schema_isLessThanOrEqualTo(3000).annotate({
        expected: "a value less than or equal to 3000",
      }),
    ),
  }),
);

export type GetMinuteUsageRequest = {
  readonly month: typeof Schema_Number.Type;
  readonly year: typeof Schema_Number.Type;
};

export const GetMinuteUsageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      isReservedMinutesCustomer: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      totalReservedMinuteAllocation: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      upcomingMinutesScheduled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalScheduledMinutes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      estimatedMinutesRemaining: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type GetMinuteUsageResponseContent = {
  readonly isReservedMinutesCustomer?: typeof Schema_Boolean.Type;
  readonly totalReservedMinuteAllocation?: typeof Schema_Number.Type;
  readonly upcomingMinutesScheduled?: typeof Schema_Number.Type;
  readonly totalScheduledMinutes?: typeof Schema_Number.Type;
  readonly estimatedMinutesRemaining?: typeof Schema_Number.Type;
};

export const GetMissionProfileRequest = DeleteMissionProfileRequest;

export type GetMissionProfileRequest = {
  readonly missionProfileId: typeof Schema_String.Type;
};

export const GetSatelliteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    satelliteId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type GetSatelliteRequest = {
  readonly satelliteId: typeof Schema_String.Type;
};

export const ListAntennasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groundStationId: Schema_String.check(
      Schema_isMinCodePoints(4),
      Schema_isMaxCodePoints(97),
      schemaPattern_9,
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListAntennasRequest = {
  readonly groundStationId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListConfigsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListConfigsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListContactVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contactId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListContactVersionsRequest = {
  readonly contactId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDataflowEndpointGroupsRequest = ListConfigsRequest;

export type ListDataflowEndpointGroupsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListGroundStationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    satelliteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListGroundStationsRequest = {
  readonly satelliteId?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListMissionProfilesRequest = ListConfigsRequest;

export type ListMissionProfilesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSatellitesRequest = ListConfigsRequest;

export type ListSatellitesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1024),
      schemaPattern_11,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const RegisterAgentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentId: Schema_optionalKey(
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

export type RegisterAgentResponseContent = {
  readonly agentId?: typeof Schema_String.Type;
};

export const ReserveContactResponseContent = CancelContactResponseContent;

export type ReserveContactResponseContent = {
  readonly contactId?: typeof Schema_String.Type;
  readonly versionId?: typeof Schema_Number.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1024),
      schemaPattern_11,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), schemaPattern_12),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateAgentStatusResponseContent = GetAgentConfigurationRequest;

export type UpdateAgentStatusResponseContent = {
  readonly agentId: typeof Schema_String.Type;
};

export const UpdateContactResponseContent = CancelContactResponseContent;

export type UpdateContactResponseContent = {
  readonly contactId?: typeof Schema_String.Type;
  readonly versionId?: typeof Schema_Number.Type;
};

export const UpdateEphemerisRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ephemerisId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    enabled: Schema_Boolean,
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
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
          Schema_isLessThanOrEqualTo(99999).annotate({
            expected: "a value less than or equal to 99999",
          }),
        ),
      ),
    ),
  }),
);

export type UpdateEphemerisRequest = {
  readonly ephemerisId: typeof Schema_String.Type;
  readonly enabled: typeof Schema_Boolean.Type;
  readonly name?: typeof Schema_String.Type;
  readonly priority?: typeof Schema_Number.Type;
};

export const UpdateEphemerisResponseContent = CreateEphemerisResponseContent;

export type UpdateEphemerisResponseContent = {
  readonly ephemerisId?: typeof Schema_String.Type;
};

export const UpdateMissionProfileResponseContent =
  CreateMissionProfileResponseContent;

export type UpdateMissionProfileResponseContent = {
  readonly missionProfileId?: typeof Schema_String.Type;
};

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ConfigCapabilityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigCapabilityType" }),
);

export type ConfigCapabilityType = typeof Schema_String.Type;

export const KmsKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        kmsKeyArn: Schema_String,
      }).annotate({ title: "kmsKeyArn" }),
      Schema_Struct({
        kmsAliasArn: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_14,
        ),
      }).annotate({ title: "kmsAliasArn" }),
      Schema_Struct({
        kmsAliasName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_15,
        ),
      }).annotate({ title: "kmsAliasName" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "KmsKey" }),
);

export type KmsKey =
  | {
      readonly kmsKeyArn: typeof Schema_String.Type;
    }
  | {
      readonly kmsAliasArn: typeof Schema_String.Type;
    }
  | {
      readonly kmsAliasName: typeof Schema_String.Type;
    };

export const ContactStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactStatus" }),
);

export type ContactStatus = typeof Schema_String.Type;

export const EphemerisStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EphemerisStatus" }),
);

export type EphemerisStatus = typeof Schema_String.Type;

export const EphemerisInvalidReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EphemerisInvalidReason" }),
);

export type EphemerisInvalidReason = typeof Schema_String.Type;

export const AntennaListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groundStationName: Schema_String.check(
      Schema_isMinCodePoints(4),
      Schema_isMaxCodePoints(97),
      schemaPattern_9,
    ),
    antennaName: Schema_String.check(
      Schema_isMinCodePoints(4),
      Schema_isMaxCodePoints(256),
      schemaPattern_16,
    ),
    region: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "AntennaListItem" }),
);

export type AntennaListItem = {
  readonly groundStationName: typeof Schema_String.Type;
  readonly antennaName: typeof Schema_String.Type;
  readonly region: typeof Schema_String.Type;
};

export const DataflowEndpointListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataflowEndpointGroupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    dataflowEndpointGroupArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(97),
          Schema_isMaxCodePoints(146),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "DataflowEndpointListItem" }),
);

export type DataflowEndpointListItem = {
  readonly dataflowEndpointGroupId?: typeof Schema_String.Type;
  readonly dataflowEndpointGroupArn?: typeof Schema_String.Type;
};

export const EphemerisType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EphemerisType" }),
);

export type EphemerisType = typeof Schema_String.Type;

export const ReservationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReservationType" }),
);

export type ReservationType = typeof Schema_String.Type;

export const GroundStationData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groundStationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(97),
          schemaPattern_9,
        ),
      ),
    ),
    groundStationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(97),
          schemaPattern_9,
        ),
      ),
    ),
    region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "GroundStationData" }),
);

export type GroundStationData = {
  readonly groundStationId?: typeof Schema_String.Type;
  readonly groundStationName?: typeof Schema_String.Type;
  readonly region?: typeof Schema_String.Type;
};

export const MissionProfileListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    missionProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    missionProfileArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(89),
          Schema_isMaxCodePoints(138),
          schemaPattern_5,
        ),
      ),
    ),
    region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "MissionProfileListItem" }),
);

export type MissionProfileListItem = {
  readonly missionProfileId?: typeof Schema_String.Type;
  readonly missionProfileArn?: typeof Schema_String.Type;
  readonly region?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const DiscoveryData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    publicIpAddresses: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(7),
        Schema_isMaxCodePoints(16),
        schemaPattern_17,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
    privateIpAddresses: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(7),
        Schema_isMaxCodePoints(16),
        schemaPattern_17,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
    capabilityArns: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "DiscoveryData" }),
);

export type DiscoveryData = {
  readonly publicIpAddresses: ReadonlyArray<typeof Schema_String.Type>;
  readonly privateIpAddresses: ReadonlyArray<typeof Schema_String.Type>;
  readonly capabilityArns: ReadonlyArray<typeof Schema_String.Type>;
};

export const DataflowEndpointConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataflowEndpointName: Schema_String,
    dataflowEndpointRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "DataflowEndpointConfig" }),
);

export type DataflowEndpointConfig = {
  readonly dataflowEndpointName: typeof Schema_String.Type;
  readonly dataflowEndpointRegion?: typeof Schema_String.Type;
};

export const UplinkEchoConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean,
    antennaUplinkConfigArn: Schema_String.check(
      Schema_isMinCodePoints(82),
      Schema_isMaxCodePoints(424),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "UplinkEchoConfig" }),
);

export type UplinkEchoConfig = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly antennaUplinkConfigArn: typeof Schema_String.Type;
};

export const S3RecordingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketArn: Schema_String,
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(30),
      Schema_isMaxCodePoints(165),
      schemaPattern_4,
    ),
    prefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(900),
          schemaPattern_22,
        ),
      ),
    ),
  }).annotate({ identifier: "S3RecordingConfig" }),
);

export type S3RecordingConfig = {
  readonly bucketArn: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly prefix?: typeof Schema_String.Type;
};

export const SecurityDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subnetIds: Schema_Array(Schema_String),
    securityGroupIds: Schema_Array(Schema_String),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(30),
      Schema_isMaxCodePoints(165),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "SecurityDetails" }),
);

export type SecurityDetails = {
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly roleArn: typeof Schema_String.Type;
};

export const CapabilityHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapabilityHealth" }),
);

export type CapabilityHealth = typeof Schema_String.Type;

export const CapabilityHealthReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapabilityHealthReason" }),
);

export type CapabilityHealthReason = typeof Schema_String.Type;

export const AngleUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AngleUnits" }),
);

export type AngleUnits = typeof Schema_String.Type;

export const VersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VersionStatus" }),
);

export type VersionStatus = typeof Schema_String.Type;

export const VersionFailureReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VersionFailureReasonCode" }),
);

export type VersionFailureReasonCode = typeof Schema_String.Type;

export const EphemerisErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EphemerisErrorCode" }),
);

export type EphemerisErrorCode = typeof Schema_String.Type;

export const EphemerisSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EphemerisSource" }),
);

export type EphemerisSource = typeof Schema_String.Type;

export const AzElEphemerisFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }).annotate({ identifier: "AzElEphemerisFilter" }),
);

export type AzElEphemerisFilter = {
  readonly id: typeof Schema_String.Type;
};

export const S3Object = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern_23,
        ),
      ),
    ),
    key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_24,
        ),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_25,
        ),
      ),
    ),
  }).annotate({ identifier: "S3Object" }),
);

export type S3Object = {
  readonly bucket?: typeof Schema_String.Type;
  readonly key?: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
};

export const ComponentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentType: Schema_String.check(schemaPattern_21),
    versions: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_18,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
  }).annotate({ identifier: "ComponentVersion" }),
);

export type ComponentVersion = {
  readonly componentType: typeof Schema_String.Type;
  readonly versions: ReadonlyArray<typeof Schema_String.Type>;
};

export const AgentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentStatus" }),
);

export type AgentStatus = typeof Schema_String.Type;

export const SignatureMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Boolean).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "SignatureMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SignatureMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Boolean.Type>
>;

export const Criticality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Criticality" }),
);

export type Criticality = typeof Schema_String.Type;

export const DemodulationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    unvalidatedJSON: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(8192),
      schemaPattern_26,
    ),
  }).annotate({ identifier: "DemodulationConfig" }),
);

export type DemodulationConfig = {
  readonly unvalidatedJSON: typeof Schema_String.Type;
};

export const DecodeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    unvalidatedJSON: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(8192),
      schemaPattern_26,
    ),
  }).annotate({ identifier: "DecodeConfig" }),
);

export type DecodeConfig = {
  readonly unvalidatedJSON: typeof Schema_String.Type;
};

export const TelemetrySinkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TelemetrySinkType" }),
);

export type TelemetrySinkType = typeof Schema_String.Type;

export const SocketAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    port: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "SocketAddress" }),
);

export type SocketAddress = {
  readonly name: typeof Schema_String.Type;
  readonly port: typeof Schema_Number.Type;
};

export const EndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointStatus" }),
);

export type EndpointStatus = typeof Schema_String.Type;

export const AuditResults = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuditResults" }),
);

export type AuditResults = typeof Schema_String.Type;

export const AzElProgramTrackSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ephemerisId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }).annotate({ identifier: "AzElProgramTrackSettings" }),
);

export type AzElProgramTrackSettings = {
  readonly ephemerisId: typeof Schema_String.Type;
};

export const OemProgramTrackSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ephemerisId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }).annotate({ identifier: "OemProgramTrackSettings" }),
);

export type OemProgramTrackSettings = {
  readonly ephemerisId: typeof Schema_String.Type;
};

export const TleProgramTrackSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ephemerisId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }).annotate({ identifier: "TleProgramTrackSettings" }),
);

export type TleProgramTrackSettings = {
  readonly ephemerisId: typeof Schema_String.Type;
};

export const ContactReservationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contactId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ContactReservationDetails" }),
);

export type ContactReservationDetails = {
  readonly contactId?: typeof Schema_String.Type;
};

export const Polarization: Schema_Codec<Polarization> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "Polarization" }),
  );

export type Polarization = typeof Schema_String.Type;

export const EirpUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EirpUnits" }),
);

export type EirpUnits = typeof Schema_String.Type;

export const KinesisDataStreamData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kinesisRoleArn: Schema_String.check(
      Schema_isMinCodePoints(30),
      Schema_isMaxCodePoints(165),
      schemaPattern_4,
    ),
    kinesisDataStreamArn: Schema_String.check(
      Schema_isMinCodePoints(37),
      Schema_isMaxCodePoints(275),
      schemaPattern_29,
    ),
  }).annotate({ identifier: "KinesisDataStreamData" }),
);

export type KinesisDataStreamData = {
  readonly kinesisRoleArn: typeof Schema_String.Type;
  readonly kinesisDataStreamArn: typeof Schema_String.Type;
};

export const TimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TimeRange" }),
);

export type TimeRange = {
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
};

export const AntennaDemodDecodeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    outputNode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AntennaDemodDecodeDetails" }),
);

export type AntennaDemodDecodeDetails = {
  readonly outputNode?: typeof Schema_String.Type;
};

export const S3RecordingDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    keyTemplate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3RecordingDetails" }),
);

export type S3RecordingDetails = {
  readonly bucketArn?: typeof Schema_String.Type;
  readonly keyTemplate?: typeof Schema_String.Type;
};

export const MaintenanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MaintenanceType" }),
);

export type MaintenanceType = typeof Schema_String.Type;

export const FrequencyUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FrequencyUnits" }),
);

export type FrequencyUnits = typeof Schema_String.Type;

export const BandwidthUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BandwidthUnits" }),
);

export type BandwidthUnits = typeof Schema_String.Type;

export const IntegerRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    minimum: Schema_Number.check(Schema_isFinite()),
    maximum: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "IntegerRange" }),
);

export type IntegerRange = {
  readonly minimum: typeof Schema_Number.Type;
  readonly maximum: typeof Schema_Number.Type;
};

export const ISO8601TimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ISO8601TimeRange" }),
);

export type ISO8601TimeRange = {
  readonly startTime: typeof Schema_String.Type;
  readonly endTime: typeof Schema_String.Type;
};

export const TimeAzEl = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dt: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    az: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    el: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
  }).annotate({ identifier: "TimeAzEl" }),
);

export type TimeAzEl = {
  readonly dt: typeof Schema_Number.Type;
  readonly az: typeof Schema_Number.Type;
  readonly el: typeof Schema_Number.Type;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagsMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1024),
      schemaPattern_11,
    ),
    tags: TagsMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagsMap;
};

export const CreateConfigResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      configId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      configType: Schema_optionalKey(
        optionalRestJsonMember(ConfigCapabilityType),
      ),
      configArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(82),
            Schema_isMaxCodePoints(424),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type CreateConfigResponseContent = {
  readonly configId?: typeof Schema_String.Type;
  readonly configType?: ConfigCapabilityType;
  readonly configArn?: typeof Schema_String.Type;
};

export const DeleteConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    configType: ConfigCapabilityType,
  }),
);

export type DeleteConfigRequest = {
  readonly configId: typeof Schema_String.Type;
  readonly configType: ConfigCapabilityType;
};

export const DeleteConfigResponseContent = CreateConfigResponseContent;

export type DeleteConfigResponseContent = {
  readonly configId?: typeof Schema_String.Type;
  readonly configType?: ConfigCapabilityType;
  readonly configArn?: typeof Schema_String.Type;
};

export const GetConfigRequest = DeleteConfigRequest;

export type GetConfigRequest = {
  readonly configId: typeof Schema_String.Type;
  readonly configType: ConfigCapabilityType;
};

export const UpdateConfigResponseContent = CreateConfigResponseContent;

export type UpdateConfigResponseContent = {
  readonly configId?: typeof Schema_String.Type;
  readonly configType?: ConfigCapabilityType;
  readonly configArn?: typeof Schema_String.Type;
};

export const ConfigListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    configType: Schema_optionalKey(
      optionalRestJsonMember(ConfigCapabilityType),
    ),
    configArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(82),
          Schema_isMaxCodePoints(424),
          schemaPattern_3,
        ),
      ),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConfigListItem" }),
);

export type ConfigListItem = {
  readonly configId?: typeof Schema_String.Type;
  readonly configType?: ConfigCapabilityType;
  readonly configArn?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const CreateMissionProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      contactPrePassDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(21600).annotate({
              expected: "a value less than or equal to 21600",
            }),
          ),
        ),
      ),
      contactPostPassDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(21600).annotate({
              expected: "a value less than or equal to 21600",
            }),
          ),
        ),
      ),
      minimumViableContactDurationSeconds: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(21600).annotate({
          expected: "a value less than or equal to 21600",
        }),
      ),
      dataflowEdges: Schema_Array(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(82),
            Schema_isMaxCodePoints(424),
            schemaPattern_3,
          ),
        ).check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
      trackingConfigArn: Schema_String.check(
        Schema_isMinCodePoints(82),
        Schema_isMaxCodePoints(424),
        schemaPattern_3,
      ),
      telemetrySinkConfigArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(82),
            Schema_isMaxCodePoints(424),
            schemaPattern_3,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      streamsKmsKey: Schema_optionalKey(optionalRestJsonMember(KmsKey)),
      streamsKmsRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(30),
            Schema_isMaxCodePoints(165),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type CreateMissionProfileRequest = {
  readonly name: typeof Schema_String.Type;
  readonly contactPrePassDurationSeconds?: typeof Schema_Number.Type;
  readonly contactPostPassDurationSeconds?: typeof Schema_Number.Type;
  readonly minimumViableContactDurationSeconds: typeof Schema_Number.Type;
  readonly dataflowEdges: ReadonlyArray<
    ReadonlyArray<typeof Schema_String.Type>
  >;
  readonly trackingConfigArn: typeof Schema_String.Type;
  readonly telemetrySinkConfigArn?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
  readonly streamsKmsKey?: KmsKey;
  readonly streamsKmsRole?: typeof Schema_String.Type;
};

export const GetMissionProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      missionProfileId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      missionProfileArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(89),
            Schema_isMaxCodePoints(138),
            schemaPattern_5,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      region: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      contactPrePassDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(21600).annotate({
              expected: "a value less than or equal to 21600",
            }),
          ),
        ),
      ),
      contactPostPassDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(21600).annotate({
              expected: "a value less than or equal to 21600",
            }),
          ),
        ),
      ),
      minimumViableContactDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(21600).annotate({
              expected: "a value less than or equal to 21600",
            }),
          ),
        ),
      ),
      dataflowEdges: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Array(
              Schema_String.check(
                Schema_isMinCodePoints(82),
                Schema_isMaxCodePoints(424),
                schemaPattern_3,
              ),
            ).check(Schema_isMinLength(2), Schema_isMaxLength(2)),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
        ),
      ),
      trackingConfigArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(82),
            Schema_isMaxCodePoints(424),
            schemaPattern_3,
          ),
        ),
      ),
      telemetrySinkConfigArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(82),
            Schema_isMaxCodePoints(424),
            schemaPattern_3,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      streamsKmsKey: Schema_optionalKey(optionalRestJsonMember(KmsKey)),
      streamsKmsRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(30),
            Schema_isMaxCodePoints(165),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type GetMissionProfileResponseContent = {
  readonly missionProfileId?: typeof Schema_String.Type;
  readonly missionProfileArn?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly region?: typeof Schema_String.Type;
  readonly contactPrePassDurationSeconds?: typeof Schema_Number.Type;
  readonly contactPostPassDurationSeconds?: typeof Schema_Number.Type;
  readonly minimumViableContactDurationSeconds?: typeof Schema_Number.Type;
  readonly dataflowEdges?: ReadonlyArray<
    ReadonlyArray<typeof Schema_String.Type>
  >;
  readonly trackingConfigArn?: typeof Schema_String.Type;
  readonly telemetrySinkConfigArn?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
  readonly streamsKmsKey?: KmsKey;
  readonly streamsKmsRole?: typeof Schema_String.Type;
};

export const UpdateMissionProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      missionProfileId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      contactPrePassDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(21600).annotate({
              expected: "a value less than or equal to 21600",
            }),
          ),
        ),
      ),
      contactPostPassDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(21600).annotate({
              expected: "a value less than or equal to 21600",
            }),
          ),
        ),
      ),
      minimumViableContactDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(21600).annotate({
              expected: "a value less than or equal to 21600",
            }),
          ),
        ),
      ),
      dataflowEdges: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Array(
              Schema_String.check(
                Schema_isMinCodePoints(82),
                Schema_isMaxCodePoints(424),
                schemaPattern_3,
              ),
            ).check(Schema_isMinLength(2), Schema_isMaxLength(2)),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
        ),
      ),
      trackingConfigArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(82),
            Schema_isMaxCodePoints(424),
            schemaPattern_3,
          ),
        ),
      ),
      telemetrySinkConfigArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(82),
            Schema_isMaxCodePoints(424),
            schemaPattern_3,
          ),
        ),
      ),
      streamsKmsKey: Schema_optionalKey(optionalRestJsonMember(KmsKey)),
      streamsKmsRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(30),
            Schema_isMaxCodePoints(165),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type UpdateMissionProfileRequest = {
  readonly missionProfileId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly contactPrePassDurationSeconds?: typeof Schema_Number.Type;
  readonly contactPostPassDurationSeconds?: typeof Schema_Number.Type;
  readonly minimumViableContactDurationSeconds?: typeof Schema_Number.Type;
  readonly dataflowEdges?: ReadonlyArray<
    ReadonlyArray<typeof Schema_String.Type>
  >;
  readonly trackingConfigArn?: typeof Schema_String.Type;
  readonly telemetrySinkConfigArn?: typeof Schema_String.Type;
  readonly streamsKmsKey?: KmsKey;
  readonly streamsKmsRole?: typeof Schema_String.Type;
};

export const ListAntennasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      antennaList: Schema_Array(AntennaListItem).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListAntennasResponseContent = {
  readonly antennaList: ReadonlyArray<AntennaListItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDataflowEndpointGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      dataflowEndpointGroupList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataflowEndpointListItem)),
      ),
    }),
  );

export type ListDataflowEndpointGroupsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly dataflowEndpointGroupList?: ReadonlyArray<DataflowEndpointListItem>;
};

export const ListEphemeridesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    satelliteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    ephemerisType: Schema_optionalKey(optionalRestJsonMember(EphemerisType)),
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    statusList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EphemerisStatus).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(500),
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListEphemeridesRequest = {
  readonly satelliteId?: typeof Schema_String.Type;
  readonly ephemerisType?: EphemerisType;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
  readonly statusList?: ReadonlyArray<EphemerisStatus>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const EphemerisResponseData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ephemerisId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    ephemerisType: EphemerisType,
  }).annotate({ identifier: "EphemerisResponseData" }),
);

export type EphemerisResponseData = {
  readonly ephemerisId?: typeof Schema_String.Type;
  readonly ephemerisType: EphemerisType;
};

export const ListGroundStationReservationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      groundStationId: Schema_String.check(
        Schema_isMinCodePoints(4),
        Schema_isMaxCodePoints(97),
        schemaPattern_9,
      ),
      startTime: Schema_Number.check(Schema_isFinite()),
      endTime: Schema_Number.check(Schema_isFinite()),
      reservationTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReservationType)),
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListGroundStationReservationsRequest = {
  readonly groundStationId: typeof Schema_String.Type;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
  readonly reservationTypes?: ReadonlyArray<ReservationType>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListGroundStationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      groundStationList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GroundStationData)),
      ),
    }),
  );

export type ListGroundStationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly groundStationList?: ReadonlyArray<GroundStationData>;
};

export const ListMissionProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      missionProfileList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MissionProfileListItem)),
      ),
    }),
  );

export type ListMissionProfilesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly missionProfileList?: ReadonlyArray<MissionProfileListItem>;
};

export const Elevation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    unit: AngleUnits,
  }).annotate({ identifier: "Elevation" }),
);

export type Elevation = {
  readonly value: typeof Schema_Number.Type;
  readonly unit: AngleUnits;
};

export const ContactVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    versionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(128).annotate({
            expected: "a value less than or equal to 128",
          }),
        ),
      ),
    ),
    created: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    activated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    superseded: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(VersionStatus)),
    failureCodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(VersionFailureReasonCode)),
    ),
    failureMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ContactVersion" }),
);

export type ContactVersion = {
  readonly versionId?: typeof Schema_Number.Type;
  readonly created?: typeof Schema_Number.Type;
  readonly activated?: typeof Schema_Number.Type;
  readonly superseded?: typeof Schema_Number.Type;
  readonly lastUpdated?: typeof Schema_Number.Type;
  readonly status?: VersionStatus;
  readonly failureCodes?: ReadonlyArray<VersionFailureReasonCode>;
  readonly failureMessage?: typeof Schema_String.Type;
};

export const EphemerisErrorReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: EphemerisErrorCode,
    errorMessage: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
  }).annotate({ identifier: "EphemerisErrorReason" }),
);

export type EphemerisErrorReason = {
  readonly errorCode: EphemerisErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
};

export const EphemerisMetaData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: EphemerisSource,
    ephemerisId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    epoch: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "EphemerisMetaData" }),
);

export type EphemerisMetaData = {
  readonly source: EphemerisSource;
  readonly ephemerisId?: typeof Schema_String.Type;
  readonly epoch?: typeof Schema_Number.Type;
  readonly name?: typeof Schema_String.Type;
};

export const EphemerisFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        azEl: AzElEphemerisFilter,
      }).annotate({ title: "azEl" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EphemerisFilter" }),
);

export type EphemerisFilter = {
  readonly azEl: AzElEphemerisFilter;
};

export const EphemerisItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ephemerisId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    ephemerisType: Schema_optionalKey(optionalRestJsonMember(EphemerisType)),
    status: Schema_optionalKey(optionalRestJsonMember(EphemerisStatus)),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(99999).annotate({
            expected: "a value less than or equal to 99999",
          }),
        ),
      ),
    ),
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    sourceS3Object: Schema_optionalKey(optionalRestJsonMember(S3Object)),
  }).annotate({ identifier: "EphemerisItem" }),
);

export type EphemerisItem = {
  readonly ephemerisId?: typeof Schema_String.Type;
  readonly ephemerisType?: EphemerisType;
  readonly status?: EphemerisStatus;
  readonly priority?: typeof Schema_Number.Type;
  readonly enabled?: typeof Schema_Boolean.Type;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly name?: typeof Schema_String.Type;
  readonly sourceS3Object?: S3Object;
};

export const OEMEphemeris = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Object: Schema_optionalKey(optionalRestJsonMember(S3Object)),
    oemData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_12),
      ),
    ),
  }).annotate({ identifier: "OEMEphemeris" }),
);

export type OEMEphemeris = {
  readonly s3Object?: S3Object;
  readonly oemData?: typeof Schema_String.Type;
};

export const EphemerisDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceS3Object: Schema_optionalKey(optionalRestJsonMember(S3Object)),
    ephemerisData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_12),
      ),
    ),
  }).annotate({ identifier: "EphemerisDescription" }),
);

export type EphemerisDescription = {
  readonly sourceS3Object?: S3Object;
  readonly ephemerisData?: typeof Schema_String.Type;
};

export const AgentDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_18,
    ),
    instanceId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(64),
      schemaPattern_19,
    ),
    instanceType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_20,
    ),
    reservedCpuCores: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(256),
        ),
      ),
    ),
    agentCpuCores: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(256),
        ),
      ),
    ),
    componentVersions: Schema_Array(ComponentVersion).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "AgentDetails" }),
);

export type AgentDetails = {
  readonly agentVersion: typeof Schema_String.Type;
  readonly instanceId: typeof Schema_String.Type;
  readonly instanceType: typeof Schema_String.Type;
  readonly reservedCpuCores?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly agentCpuCores?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly componentVersions: ReadonlyArray<ComponentVersion>;
};

export const ComponentStatusData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentType: Schema_String.check(schemaPattern_21),
    capabilityArn: Schema_String,
    status: AgentStatus,
    bytesSent: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    bytesReceived: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    packetsDropped: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    dataflowId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }).annotate({ identifier: "ComponentStatusData" }),
);

export type ComponentStatusData = {
  readonly componentType: typeof Schema_String.Type;
  readonly capabilityArn: typeof Schema_String.Type;
  readonly status: AgentStatus;
  readonly bytesSent?: typeof Schema_Number.Type;
  readonly bytesReceived?: typeof Schema_Number.Type;
  readonly packetsDropped?: typeof Schema_Number.Type;
  readonly dataflowId: typeof Schema_String.Type;
};

export const AggregateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: AgentStatus,
    signatureMap: Schema_optionalKey(optionalRestJsonMember(SignatureMap)),
  }).annotate({ identifier: "AggregateStatus" }),
);

export type AggregateStatus = {
  readonly status: AgentStatus;
  readonly signatureMap?: SignatureMap;
};

export const TrackingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    autotrack: Criticality,
  }).annotate({ identifier: "TrackingConfig" }),
);

export type TrackingConfig = {
  readonly autotrack: Criticality;
};

export const ConnectionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    socketAddress: SocketAddress,
    mtu: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ConnectionDetails" }),
);

export type ConnectionDetails = {
  readonly socketAddress: SocketAddress;
  readonly mtu?: typeof Schema_Number.Type;
};

export const DataflowEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    address: Schema_optionalKey(optionalRestJsonMember(SocketAddress)),
    status: Schema_optionalKey(optionalRestJsonMember(EndpointStatus)),
    mtu: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1400).annotate({
            expected: "a value greater than or equal to 1400",
          }),
          Schema_isLessThanOrEqualTo(1500).annotate({
            expected: "a value less than or equal to 1500",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DataflowEndpoint" }),
);

export type DataflowEndpoint = {
  readonly name?: typeof Schema_String.Type;
  readonly address?: SocketAddress;
  readonly status?: EndpointStatus;
  readonly mtu?: typeof Schema_Number.Type;
};

export const ProgramTrackSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        azEl: AzElProgramTrackSettings,
      }).annotate({ title: "azEl" }),
      Schema_Struct({
        oem: OemProgramTrackSettings,
      }).annotate({ title: "oem" }),
      Schema_Struct({
        tle: TleProgramTrackSettings,
      }).annotate({ title: "tle" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProgramTrackSettings" }),
);

export type ProgramTrackSettings =
  | {
      readonly azEl: AzElProgramTrackSettings;
    }
  | {
      readonly oem: OemProgramTrackSettings;
    }
  | {
      readonly tle: TleProgramTrackSettings;
    };

export const Eirp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    units: EirpUnits,
  }).annotate({ identifier: "Eirp" }),
);

export type Eirp = {
  readonly value: typeof Schema_Number.Type;
  readonly units: EirpUnits;
};

export const TelemetrySinkData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        kinesisDataStreamData: KinesisDataStreamData,
      }).annotate({ title: "kinesisDataStreamData" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TelemetrySinkData" }),
);

export type TelemetrySinkData = {
  readonly kinesisDataStreamData: KinesisDataStreamData;
};

export const TLEData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tleLine1: Schema_String.check(
      Schema_isMinCodePoints(69),
      Schema_isMaxCodePoints(69),
      schemaPattern_27,
    ),
    tleLine2: Schema_String.check(
      Schema_isMinCodePoints(69),
      Schema_isMaxCodePoints(69),
      schemaPattern_28,
    ),
    validTimeRange: TimeRange,
  }).annotate({ identifier: "TLEData" }),
);

export type TLEData = {
  readonly tleLine1: typeof Schema_String.Type;
  readonly tleLine2: typeof Schema_String.Type;
  readonly validTimeRange: TimeRange;
};

export const MaintenanceReservationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maintenanceType: MaintenanceType,
    }).annotate({ identifier: "MaintenanceReservationDetails" }),
);

export type MaintenanceReservationDetails = {
  readonly maintenanceType: MaintenanceType;
};

export const Frequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    units: FrequencyUnits,
  }).annotate({ identifier: "Frequency" }),
);

export type Frequency = {
  readonly value: typeof Schema_Number.Type;
  readonly units: FrequencyUnits;
};

export const FrequencyBandwidth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    units: BandwidthUnits,
  }).annotate({ identifier: "FrequencyBandwidth" }),
);

export type FrequencyBandwidth = {
  readonly value: typeof Schema_Number.Type;
  readonly units: BandwidthUnits;
};

export const RangedSocketAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(7),
      Schema_isMaxCodePoints(16),
      schemaPattern_17,
    ),
    portRange: IntegerRange,
  }).annotate({ identifier: "RangedSocketAddress" }),
);

export type RangedSocketAddress = {
  readonly name: typeof Schema_String.Type;
  readonly portRange: IntegerRange;
};

export const AzElSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    referenceEpoch: Schema_String.annotate({ format: "date-time" }),
    validTimeRange: ISO8601TimeRange,
    azElList: Schema_Array(TimeAzEl).check(Schema_isMinLength(5)),
  }).annotate({ identifier: "AzElSegment" }),
);

export type AzElSegment = {
  readonly referenceEpoch: typeof Schema_String.Type;
  readonly validTimeRange: ISO8601TimeRange;
  readonly azElList: ReadonlyArray<TimeAzEl>;
};

export const ListConfigsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
    configList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ConfigListItem)),
    ),
  }),
);

export type ListConfigsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly configList?: ReadonlyArray<ConfigListItem>;
};

export const ListContactVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      contactVersionsList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContactVersion)),
      ),
    }),
  );

export type ListContactVersionsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly contactVersionsList?: ReadonlyArray<ContactVersion>;
};

export const ContactData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contactId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    missionProfileArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(89),
          Schema_isMaxCodePoints(138),
          schemaPattern_5,
        ),
      ),
    ),
    satelliteArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(82),
          Schema_isMaxCodePoints(132),
          schemaPattern_6,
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
    prePassStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    postPassEndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    groundStation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    contactStatus: Schema_optionalKey(optionalRestJsonMember(ContactStatus)),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maximumElevation: Schema_optionalKey(optionalRestJsonMember(Elevation)),
    region: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    visibilityStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    visibilityEndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ephemeris: Schema_optionalKey(
      optionalRestJsonMember(EphemerisResponseData),
    ),
    version: Schema_optionalKey(optionalRestJsonMember(ContactVersion)),
  }).annotate({ identifier: "ContactData" }),
);

export type ContactData = {
  readonly contactId?: typeof Schema_String.Type;
  readonly missionProfileArn?: typeof Schema_String.Type;
  readonly satelliteArn?: typeof Schema_String.Type;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly prePassStartTime?: typeof Schema_Number.Type;
  readonly postPassEndTime?: typeof Schema_Number.Type;
  readonly groundStation?: typeof Schema_String.Type;
  readonly contactStatus?: ContactStatus;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly maximumElevation?: Elevation;
  readonly region?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
  readonly visibilityStartTime?: typeof Schema_Number.Type;
  readonly visibilityEndTime?: typeof Schema_Number.Type;
  readonly ephemeris?: EphemerisResponseData;
  readonly version?: ContactVersion;
};

export const GetSatelliteResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      satelliteId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      satelliteArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(82),
            Schema_isMaxCodePoints(132),
            schemaPattern_6,
          ),
        ),
      ),
      noradSatelliteID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(339999).annotate({
              expected: "a value less than or equal to 339999",
            }),
          ),
        ),
      ),
      groundStations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(4),
              Schema_isMaxCodePoints(97),
              schemaPattern_9,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
        ),
      ),
      currentEphemeris: Schema_optionalKey(
        optionalRestJsonMember(EphemerisMetaData),
      ),
    }),
);

export type GetSatelliteResponseContent = {
  readonly satelliteId?: typeof Schema_String.Type;
  readonly satelliteArn?: typeof Schema_String.Type;
  readonly noradSatelliteID?: typeof Schema_Number.Type;
  readonly groundStations?: ReadonlyArray<typeof Schema_String.Type>;
  readonly currentEphemeris?: EphemerisMetaData;
};

export const SatelliteListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    satelliteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    satelliteArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(82),
          Schema_isMaxCodePoints(132),
          schemaPattern_6,
        ),
      ),
    ),
    noradSatelliteID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(339999).annotate({
            expected: "a value less than or equal to 339999",
          }),
        ),
      ),
    ),
    groundStations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(97),
            schemaPattern_9,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
      ),
    ),
    currentEphemeris: Schema_optionalKey(
      optionalRestJsonMember(EphemerisMetaData),
    ),
  }).annotate({ identifier: "SatelliteListItem" }),
);

export type SatelliteListItem = {
  readonly satelliteId?: typeof Schema_String.Type;
  readonly satelliteArn?: typeof Schema_String.Type;
  readonly noradSatelliteID?: typeof Schema_Number.Type;
  readonly groundStations?: ReadonlyArray<typeof Schema_String.Type>;
  readonly currentEphemeris?: EphemerisMetaData;
};

export const ListContactsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
    statusList: Schema_Array(ContactStatus).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(500),
    ),
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    groundStation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(97),
          schemaPattern_9,
        ),
      ),
    ),
    satelliteArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(82),
          Schema_isMaxCodePoints(132),
          schemaPattern_6,
        ),
      ),
    ),
    missionProfileArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(89),
          Schema_isMaxCodePoints(138),
          schemaPattern_5,
        ),
      ),
    ),
    ephemeris: Schema_optionalKey(optionalRestJsonMember(EphemerisFilter)),
  }),
);

export type ListContactsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly statusList: ReadonlyArray<ContactStatus>;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
  readonly groundStation?: typeof Schema_String.Type;
  readonly satelliteArn?: typeof Schema_String.Type;
  readonly missionProfileArn?: typeof Schema_String.Type;
  readonly ephemeris?: EphemerisFilter;
};

export const ListEphemeridesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      ephemerides: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(EphemerisItem).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(500),
          ),
        ),
      ),
    }),
);

export type ListEphemeridesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly ephemerides?: ReadonlyArray<EphemerisItem>;
};

export const EphemerisTypeDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        tle: EphemerisDescription,
      }).annotate({ title: "tle" }),
      Schema_Struct({
        oem: EphemerisDescription,
      }).annotate({ title: "oem" }),
      Schema_Struct({
        azEl: EphemerisDescription,
      }).annotate({ title: "azEl" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EphemerisTypeDescription" }),
);

export type EphemerisTypeDescription =
  | {
      readonly tle: EphemerisDescription;
    }
  | {
      readonly oem: EphemerisDescription;
    }
  | {
      readonly azEl: EphemerisDescription;
    };

export const RegisterAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    discoveryData: DiscoveryData,
    agentDetails: AgentDetails,
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type RegisterAgentRequest = {
  readonly discoveryData: DiscoveryData;
  readonly agentDetails: AgentDetails;
  readonly tags?: TagsMap;
};

export const UpdateAgentStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    taskId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    aggregateStatus: AggregateStatus,
    componentStatuses: Schema_Array(ComponentStatusData).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(20),
    ),
  }),
);

export type UpdateAgentStatusRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly aggregateStatus: AggregateStatus;
  readonly componentStatuses: ReadonlyArray<ComponentStatusData>;
};

export const TrackingOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    programTrackSettings: Schema_optionalKey(
      optionalRestJsonMember(ProgramTrackSettings),
    ),
  }).annotate({ identifier: "TrackingOverrides" }),
);

export type TrackingOverrides = {
  readonly programTrackSettings?: ProgramTrackSettings;
};

export const TelemetrySinkConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    telemetrySinkType: TelemetrySinkType,
    telemetrySinkData: TelemetrySinkData,
  }).annotate({ identifier: "TelemetrySinkConfig" }),
);

export type TelemetrySinkConfig = {
  readonly telemetrySinkType: TelemetrySinkType;
  readonly telemetrySinkData: TelemetrySinkData;
};

export const TLEEphemeris = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Object: Schema_optionalKey(optionalRestJsonMember(S3Object)),
    tleData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TLEData).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
    ),
  }).annotate({ identifier: "TLEEphemeris" }),
);

export type TLEEphemeris = {
  readonly s3Object?: S3Object;
  readonly tleData?: ReadonlyArray<TLEData>;
};

export const ReservationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        maintenance: MaintenanceReservationDetails,
      }).annotate({ title: "maintenance" }),
      Schema_Struct({
        contact: ContactReservationDetails,
      }).annotate({ title: "contact" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ReservationDetails" }),
);

export type ReservationDetails =
  | {
      readonly maintenance: MaintenanceReservationDetails;
    }
  | {
      readonly contact: ContactReservationDetails;
    };

export const UplinkSpectrumConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    centerFrequency: Frequency,
    polarization: Schema_optionalKey(optionalRestJsonMember(Polarization)),
  }).annotate({ identifier: "UplinkSpectrumConfig" }),
);

export type UplinkSpectrumConfig = {
  readonly centerFrequency: Frequency;
  readonly polarization?: Polarization;
};

export const SpectrumConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    centerFrequency: Frequency,
    bandwidth: FrequencyBandwidth,
    polarization: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend((): Schema_Codec<Polarization> => Polarization).annotate(
          { default: "NONE" },
        ),
      ),
    ),
  }).annotate({ identifier: "SpectrumConfig" }),
);

export type SpectrumConfig = {
  readonly centerFrequency: Frequency;
  readonly bandwidth: FrequencyBandwidth;
  readonly polarization?: Polarization;
};

export const RangedConnectionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    socketAddress: RangedSocketAddress,
    mtu: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1400).annotate({
            expected: "a value greater than or equal to 1400",
          }),
          Schema_isLessThanOrEqualTo(1500).annotate({
            expected: "a value less than or equal to 1500",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RangedConnectionDetails" }),
);

export type RangedConnectionDetails = {
  readonly socketAddress: RangedSocketAddress;
  readonly mtu?: typeof Schema_Number.Type;
};

export const AzElSegments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    angleUnit: AngleUnits,
    azElSegmentList: Schema_Array(AzElSegment).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }).annotate({ identifier: "AzElSegments" }),
);

export type AzElSegments = {
  readonly angleUnit: AngleUnits;
  readonly azElSegmentList: ReadonlyArray<AzElSegment>;
};

export const ListContactsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      contactList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContactData)),
      ),
    }),
);

export type ListContactsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly contactList?: ReadonlyArray<ContactData>;
};

export const ListSatellitesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      satellites: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SatelliteListItem)),
      ),
    }),
);

export type ListSatellitesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly satellites?: ReadonlyArray<SatelliteListItem>;
};

export const DescribeEphemerisResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ephemerisId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      satelliteId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(EphemerisStatus)),
      priority: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(99999).annotate({
              expected: "a value less than or equal to 99999",
            }),
          ),
        ),
      ),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      suppliedData: Schema_optionalKey(
        optionalRestJsonMember(EphemerisTypeDescription),
      ),
      invalidReason: Schema_optionalKey(
        optionalRestJsonMember(EphemerisInvalidReason),
      ),
      errorReasons: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(EphemerisErrorReason).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }),
  );

export type DescribeEphemerisResponseContent = {
  readonly ephemerisId?: typeof Schema_String.Type;
  readonly satelliteId?: typeof Schema_String.Type;
  readonly status?: EphemerisStatus;
  readonly priority?: typeof Schema_Number.Type;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly enabled?: typeof Schema_Boolean.Type;
  readonly name?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
  readonly suppliedData?: EphemerisTypeDescription;
  readonly invalidReason?: EphemerisInvalidReason;
  readonly errorReasons?: ReadonlyArray<EphemerisErrorReason>;
};

export const ReserveContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    missionProfileArn: Schema_String.check(
      Schema_isMinCodePoints(89),
      Schema_isMaxCodePoints(138),
      schemaPattern_5,
    ),
    satelliteArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(82),
          Schema_isMaxCodePoints(132),
          schemaPattern_6,
        ),
      ),
    ),
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    groundStation: Schema_String.check(
      Schema_isMinCodePoints(4),
      Schema_isMaxCodePoints(97),
      schemaPattern_9,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    trackingOverrides: Schema_optionalKey(
      optionalRestJsonMember(TrackingOverrides),
    ),
  }),
);

export type ReserveContactRequest = {
  readonly missionProfileArn: typeof Schema_String.Type;
  readonly satelliteArn?: typeof Schema_String.Type;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
  readonly groundStation: typeof Schema_String.Type;
  readonly tags?: TagsMap;
  readonly trackingOverrides?: TrackingOverrides;
};

export const UpdateContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contactId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_13,
        ),
      ),
    ),
    trackingOverrides: Schema_optionalKey(
      optionalRestJsonMember(TrackingOverrides),
    ),
    satelliteArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(82),
          Schema_isMaxCodePoints(132),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type UpdateContactRequest = {
  readonly contactId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly trackingOverrides?: TrackingOverrides;
  readonly satelliteArn?: typeof Schema_String.Type;
};

export const GroundStationReservationListItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      reservationType: ReservationType,
      groundStationId: Schema_String.check(
        Schema_isMinCodePoints(4),
        Schema_isMaxCodePoints(97),
        schemaPattern_9,
      ),
      antennaName: Schema_String.check(
        Schema_isMinCodePoints(4),
        Schema_isMaxCodePoints(256),
        schemaPattern_16,
      ),
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      reservationDetails: ReservationDetails,
    }).annotate({ identifier: "GroundStationReservationListItem" }),
  );

export type GroundStationReservationListItem = {
  readonly reservationType: ReservationType;
  readonly groundStationId: typeof Schema_String.Type;
  readonly antennaName: typeof Schema_String.Type;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
  readonly reservationDetails: ReservationDetails;
};

export const AntennaUplinkConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transmitDisabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    spectrumConfig: UplinkSpectrumConfig,
    targetEirp: Eirp,
  }).annotate({ identifier: "AntennaUplinkConfig" }),
);

export type AntennaUplinkConfig = {
  readonly transmitDisabled?: typeof Schema_Boolean.Type;
  readonly spectrumConfig: UplinkSpectrumConfig;
  readonly targetEirp: Eirp;
};

export const AntennaDownlinkConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spectrumConfig: SpectrumConfig,
  }).annotate({ identifier: "AntennaDownlinkConfig" }),
);

export type AntennaDownlinkConfig = {
  readonly spectrumConfig: SpectrumConfig;
};

export const AntennaDownlinkDemodDecodeConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spectrumConfig: SpectrumConfig,
      demodulationConfig: DemodulationConfig,
      decodeConfig: DecodeConfig,
    }).annotate({ identifier: "AntennaDownlinkDemodDecodeConfig" }),
  );

export type AntennaDownlinkDemodDecodeConfig = {
  readonly spectrumConfig: SpectrumConfig;
  readonly demodulationConfig: DemodulationConfig;
  readonly decodeConfig: DecodeConfig;
};

export const AwsGroundStationAgentEndpoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      egressAddress: ConnectionDetails,
      ingressAddress: RangedConnectionDetails,
      agentStatus: Schema_optionalKey(optionalRestJsonMember(AgentStatus)),
      auditResults: Schema_optionalKey(optionalRestJsonMember(AuditResults)),
    }).annotate({ identifier: "AwsGroundStationAgentEndpoint" }),
);

export type AwsGroundStationAgentEndpoint = {
  readonly name: typeof Schema_String.Type;
  readonly egressAddress: ConnectionDetails;
  readonly ingressAddress: RangedConnectionDetails;
  readonly agentStatus?: AgentStatus;
  readonly auditResults?: AuditResults;
};

export const UplinkConnectionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ingressAddressAndPort: ConnectionDetails,
    agentIpAndPortAddress: RangedConnectionDetails,
  }).annotate({ identifier: "UplinkConnectionDetails" }),
);

export type UplinkConnectionDetails = {
  readonly ingressAddressAndPort: ConnectionDetails;
  readonly agentIpAndPortAddress: RangedConnectionDetails;
};

export const DownlinkConnectionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentIpAndPortAddress: RangedConnectionDetails,
    egressAddressAndPort: ConnectionDetails,
  }).annotate({ identifier: "DownlinkConnectionDetails" }),
);

export type DownlinkConnectionDetails = {
  readonly agentIpAndPortAddress: RangedConnectionDetails;
  readonly egressAddressAndPort: ConnectionDetails;
};

export const AzElSegmentsData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3Object: S3Object,
      }).annotate({ title: "s3Object" }),
      Schema_Struct({
        azElData: AzElSegments,
      }).annotate({ title: "azElData" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AzElSegmentsData" }),
);

export type AzElSegmentsData =
  | {
      readonly s3Object: S3Object;
    }
  | {
      readonly azElData: AzElSegments;
    };

export const ListGroundStationReservationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      reservationList: Schema_Array(GroundStationReservationListItem).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListGroundStationReservationsResponseContent = {
  readonly reservationList: ReadonlyArray<GroundStationReservationListItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ConfigTypeData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        antennaDownlinkConfig: AntennaDownlinkConfig,
      }).annotate({ title: "antennaDownlinkConfig" }),
      Schema_Struct({
        trackingConfig: TrackingConfig,
      }).annotate({ title: "trackingConfig" }),
      Schema_Struct({
        dataflowEndpointConfig: DataflowEndpointConfig,
      }).annotate({ title: "dataflowEndpointConfig" }),
      Schema_Struct({
        antennaDownlinkDemodDecodeConfig: AntennaDownlinkDemodDecodeConfig,
      }).annotate({ title: "antennaDownlinkDemodDecodeConfig" }),
      Schema_Struct({
        antennaUplinkConfig: AntennaUplinkConfig,
      }).annotate({ title: "antennaUplinkConfig" }),
      Schema_Struct({
        uplinkEchoConfig: UplinkEchoConfig,
      }).annotate({ title: "uplinkEchoConfig" }),
      Schema_Struct({
        s3RecordingConfig: S3RecordingConfig,
      }).annotate({ title: "s3RecordingConfig" }),
      Schema_Struct({
        telemetrySinkConfig: TelemetrySinkConfig,
      }).annotate({ title: "telemetrySinkConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConfigTypeData" }),
);

export type ConfigTypeData =
  | {
      readonly antennaDownlinkConfig: AntennaDownlinkConfig;
    }
  | {
      readonly trackingConfig: TrackingConfig;
    }
  | {
      readonly dataflowEndpointConfig: DataflowEndpointConfig;
    }
  | {
      readonly antennaDownlinkDemodDecodeConfig: AntennaDownlinkDemodDecodeConfig;
    }
  | {
      readonly antennaUplinkConfig: AntennaUplinkConfig;
    }
  | {
      readonly uplinkEchoConfig: UplinkEchoConfig;
    }
  | {
      readonly s3RecordingConfig: S3RecordingConfig;
    }
  | {
      readonly telemetrySinkConfig: TelemetrySinkConfig;
    };

export const UplinkDataflowDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        agentConnectionDetails: UplinkConnectionDetails,
      }).annotate({ title: "agentConnectionDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UplinkDataflowDetails" }),
);

export type UplinkDataflowDetails = {
  readonly agentConnectionDetails: UplinkConnectionDetails;
};

export const DownlinkDataflowDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        agentConnectionDetails: DownlinkConnectionDetails,
      }).annotate({ title: "agentConnectionDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DownlinkDataflowDetails" }),
);

export type DownlinkDataflowDetails = {
  readonly agentConnectionDetails: DownlinkConnectionDetails;
};

export const AzElEphemeris = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groundStation: Schema_String.check(
      Schema_isMinCodePoints(4),
      Schema_isMaxCodePoints(97),
      schemaPattern_9,
    ),
    data: AzElSegmentsData,
  }).annotate({ identifier: "AzElEphemeris" }),
);

export type AzElEphemeris = {
  readonly groundStation: typeof Schema_String.Type;
  readonly data: AzElSegmentsData;
};

export const CreateConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    configData: ConfigTypeData,
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateConfigRequest = {
  readonly name: typeof Schema_String.Type;
  readonly configData: ConfigTypeData;
  readonly tags?: TagsMap;
};

export const GetConfigResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configId: Schema_String,
    configArn: Schema_String.check(
      Schema_isMinCodePoints(82),
      Schema_isMaxCodePoints(424),
      schemaPattern_3,
    ),
    name: Schema_String,
    configType: Schema_optionalKey(
      optionalRestJsonMember(ConfigCapabilityType),
    ),
    configData: ConfigTypeData,
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type GetConfigResponseContent = {
  readonly configId: typeof Schema_String.Type;
  readonly configArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly configType?: ConfigCapabilityType;
  readonly configData: ConfigTypeData;
  readonly tags?: TagsMap;
};

export const UpdateConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    configType: ConfigCapabilityType,
    configData: ConfigTypeData,
  }),
);

export type UpdateConfigRequest = {
  readonly configId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly configType: ConfigCapabilityType;
  readonly configData: ConfigTypeData;
};

export const UplinkAwsGroundStationAgentEndpointDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      dataflowDetails: UplinkDataflowDetails,
      agentStatus: Schema_optionalKey(optionalRestJsonMember(AgentStatus)),
      auditResults: Schema_optionalKey(optionalRestJsonMember(AuditResults)),
    }).annotate({ identifier: "UplinkAwsGroundStationAgentEndpointDetails" }),
  );

export type UplinkAwsGroundStationAgentEndpointDetails = {
  readonly name: typeof Schema_String.Type;
  readonly dataflowDetails: UplinkDataflowDetails;
  readonly agentStatus?: AgentStatus;
  readonly auditResults?: AuditResults;
};

export const UplinkAwsGroundStationAgentEndpoint =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      dataflowDetails: UplinkDataflowDetails,
    }).annotate({ identifier: "UplinkAwsGroundStationAgentEndpoint" }),
  );

export type UplinkAwsGroundStationAgentEndpoint = {
  readonly name: typeof Schema_String.Type;
  readonly dataflowDetails: UplinkDataflowDetails;
};

export const DownlinkAwsGroundStationAgentEndpointDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      dataflowDetails: DownlinkDataflowDetails,
      agentStatus: Schema_optionalKey(optionalRestJsonMember(AgentStatus)),
      auditResults: Schema_optionalKey(optionalRestJsonMember(AuditResults)),
    }).annotate({ identifier: "DownlinkAwsGroundStationAgentEndpointDetails" }),
  );

export type DownlinkAwsGroundStationAgentEndpointDetails = {
  readonly name: typeof Schema_String.Type;
  readonly dataflowDetails: DownlinkDataflowDetails;
  readonly agentStatus?: AgentStatus;
  readonly auditResults?: AuditResults;
};

export const DownlinkAwsGroundStationAgentEndpoint =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      dataflowDetails: DownlinkDataflowDetails,
    }).annotate({ identifier: "DownlinkAwsGroundStationAgentEndpoint" }),
  );

export type DownlinkAwsGroundStationAgentEndpoint = {
  readonly name: typeof Schema_String.Type;
  readonly dataflowDetails: DownlinkDataflowDetails;
};

export const EphemerisData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        tle: TLEEphemeris,
      }).annotate({ title: "tle" }),
      Schema_Struct({
        oem: OEMEphemeris,
      }).annotate({ title: "oem" }),
      Schema_Struct({
        azEl: AzElEphemeris,
      }).annotate({ title: "azEl" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EphemerisData" }),
);

export type EphemerisData =
  | {
      readonly tle: TLEEphemeris;
    }
  | {
      readonly oem: OEMEphemeris;
    }
  | {
      readonly azEl: AzElEphemeris;
    };

export const EndpointDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    securityDetails: Schema_optionalKey(
      optionalRestJsonMember(SecurityDetails),
    ),
    endpoint: Schema_optionalKey(optionalRestJsonMember(DataflowEndpoint)),
    awsGroundStationAgentEndpoint: Schema_optionalKey(
      optionalRestJsonMember(AwsGroundStationAgentEndpoint),
    ),
    uplinkAwsGroundStationAgentEndpoint: Schema_optionalKey(
      optionalRestJsonMember(UplinkAwsGroundStationAgentEndpointDetails),
    ),
    downlinkAwsGroundStationAgentEndpoint: Schema_optionalKey(
      optionalRestJsonMember(DownlinkAwsGroundStationAgentEndpointDetails),
    ),
    healthStatus: Schema_optionalKey(optionalRestJsonMember(CapabilityHealth)),
    healthReasons: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CapabilityHealthReason).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(500),
        ),
      ),
    ),
  }).annotate({ identifier: "EndpointDetails" }),
);

export type EndpointDetails = {
  readonly securityDetails?: SecurityDetails;
  readonly endpoint?: DataflowEndpoint;
  readonly awsGroundStationAgentEndpoint?: AwsGroundStationAgentEndpoint;
  readonly uplinkAwsGroundStationAgentEndpoint?: UplinkAwsGroundStationAgentEndpointDetails;
  readonly downlinkAwsGroundStationAgentEndpoint?: DownlinkAwsGroundStationAgentEndpointDetails;
  readonly healthStatus?: CapabilityHealth;
  readonly healthReasons?: ReadonlyArray<CapabilityHealthReason>;
};

export const CreateEndpointDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        uplinkAwsGroundStationAgentEndpoint:
          UplinkAwsGroundStationAgentEndpoint,
      }).annotate({ title: "uplinkAwsGroundStationAgentEndpoint" }),
      Schema_Struct({
        downlinkAwsGroundStationAgentEndpoint:
          DownlinkAwsGroundStationAgentEndpoint,
      }).annotate({ title: "downlinkAwsGroundStationAgentEndpoint" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CreateEndpointDetails" }),
);

export type CreateEndpointDetails =
  | {
      readonly uplinkAwsGroundStationAgentEndpoint: UplinkAwsGroundStationAgentEndpoint;
    }
  | {
      readonly downlinkAwsGroundStationAgentEndpoint: DownlinkAwsGroundStationAgentEndpoint;
    };

export const CreateEphemerisRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    satelliteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(99999).annotate({
            expected: "a value less than or equal to 99999",
          }),
        ),
      ),
    ),
    expirationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    kmsKeyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ephemeris: Schema_optionalKey(optionalRestJsonMember(EphemerisData)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateEphemerisRequest = {
  readonly satelliteId?: typeof Schema_String.Type;
  readonly enabled?: typeof Schema_Boolean.Type;
  readonly priority?: typeof Schema_Number.Type;
  readonly expirationTime?: typeof Schema_Number.Type;
  readonly name: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly ephemeris?: EphemerisData;
  readonly tags?: TagsMap;
};

export const CreateDataflowEndpointGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      endpointDetails: Schema_Array(EndpointDetails).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(500),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      contactPrePassDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(30).annotate({
              expected: "a value greater than or equal to 30",
            }),
            Schema_isLessThanOrEqualTo(480).annotate({
              expected: "a value less than or equal to 480",
            }),
          ),
        ),
      ),
      contactPostPassDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(30).annotate({
              expected: "a value greater than or equal to 30",
            }),
            Schema_isLessThanOrEqualTo(480).annotate({
              expected: "a value less than or equal to 480",
            }),
          ),
        ),
      ),
    }),
  );

export type CreateDataflowEndpointGroupRequest = {
  readonly endpointDetails: ReadonlyArray<EndpointDetails>;
  readonly tags?: TagsMap;
  readonly contactPrePassDurationSeconds?: typeof Schema_Number.Type;
  readonly contactPostPassDurationSeconds?: typeof Schema_Number.Type;
};

export const GetDataflowEndpointGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataflowEndpointGroupId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      dataflowEndpointGroupArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(97),
            Schema_isMaxCodePoints(146),
            schemaPattern_7,
          ),
        ),
      ),
      endpointsDetails: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(EndpointDetails).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(500),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      contactPrePassDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(30).annotate({
              expected: "a value greater than or equal to 30",
            }),
            Schema_isLessThanOrEqualTo(480).annotate({
              expected: "a value less than or equal to 480",
            }),
          ),
        ),
      ),
      contactPostPassDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(30).annotate({
              expected: "a value greater than or equal to 30",
            }),
            Schema_isLessThanOrEqualTo(480).annotate({
              expected: "a value less than or equal to 480",
            }),
          ),
        ),
      ),
    }),
  );

export type GetDataflowEndpointGroupResponseContent = {
  readonly dataflowEndpointGroupId?: typeof Schema_String.Type;
  readonly dataflowEndpointGroupArn?: typeof Schema_String.Type;
  readonly endpointsDetails?: ReadonlyArray<EndpointDetails>;
  readonly tags?: TagsMap;
  readonly contactPrePassDurationSeconds?: typeof Schema_Number.Type;
  readonly contactPostPassDurationSeconds?: typeof Schema_Number.Type;
};

export const ConfigDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        endpointDetails: EndpointDetails,
      }).annotate({ title: "endpointDetails" }),
      Schema_Struct({
        antennaDemodDecodeDetails: AntennaDemodDecodeDetails,
      }).annotate({ title: "antennaDemodDecodeDetails" }),
      Schema_Struct({
        s3RecordingDetails: S3RecordingDetails,
      }).annotate({ title: "s3RecordingDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConfigDetails" }),
);

export type ConfigDetails =
  | {
      readonly endpointDetails: EndpointDetails;
    }
  | {
      readonly antennaDemodDecodeDetails: AntennaDemodDecodeDetails;
    }
  | {
      readonly s3RecordingDetails: S3RecordingDetails;
    };

export const CreateDataflowEndpointGroupV2Request =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      endpoints: Schema_Array(CreateEndpointDetails).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(12),
      ),
      contactPrePassDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(30).annotate({
              expected: "a value greater than or equal to 30",
            }),
            Schema_isLessThanOrEqualTo(480).annotate({
              expected: "a value less than or equal to 480",
            }),
          ),
        ),
      ),
      contactPostPassDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(30).annotate({
              expected: "a value greater than or equal to 30",
            }),
            Schema_isLessThanOrEqualTo(480).annotate({
              expected: "a value less than or equal to 480",
            }),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateDataflowEndpointGroupV2Request = {
  readonly endpoints: ReadonlyArray<CreateEndpointDetails>;
  readonly contactPrePassDurationSeconds?: typeof Schema_Number.Type;
  readonly contactPostPassDurationSeconds?: typeof Schema_Number.Type;
  readonly tags?: TagsMap;
};

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configType: Schema_optionalKey(
      optionalRestJsonMember(ConfigCapabilityType),
    ),
    configId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    configDetails: Schema_optionalKey(optionalRestJsonMember(ConfigDetails)),
    dataflowSourceRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "Source" }),
);

export type Source = {
  readonly configType?: ConfigCapabilityType;
  readonly configId?: typeof Schema_String.Type;
  readonly configDetails?: ConfigDetails;
  readonly dataflowSourceRegion?: typeof Schema_String.Type;
};

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configType: Schema_optionalKey(
      optionalRestJsonMember(ConfigCapabilityType),
    ),
    configId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    configDetails: Schema_optionalKey(optionalRestJsonMember(ConfigDetails)),
    dataflowDestinationRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = {
  readonly configType?: ConfigCapabilityType;
  readonly configId?: typeof Schema_String.Type;
  readonly configDetails?: ConfigDetails;
  readonly dataflowDestinationRegion?: typeof Schema_String.Type;
};

export const DataflowDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(optionalRestJsonMember(Source)),
    destination: Schema_optionalKey(optionalRestJsonMember(Destination)),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DataflowDetail" }),
);

export type DataflowDetail = {
  readonly source?: Source;
  readonly destination?: Destination;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const DescribeContactResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      contactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      missionProfileArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(89),
            Schema_isMaxCodePoints(138),
            schemaPattern_5,
          ),
        ),
      ),
      satelliteArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(82),
            Schema_isMaxCodePoints(132),
            schemaPattern_6,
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
      prePassStartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      postPassEndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      groundStation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      contactStatus: Schema_optionalKey(optionalRestJsonMember(ContactStatus)),
      errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maximumElevation: Schema_optionalKey(optionalRestJsonMember(Elevation)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      region: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      dataflowList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataflowDetail)),
      ),
      visibilityStartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      visibilityEndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      trackingOverrides: Schema_optionalKey(
        optionalRestJsonMember(TrackingOverrides),
      ),
      ephemeris: Schema_optionalKey(
        optionalRestJsonMember(EphemerisResponseData),
      ),
      version: Schema_optionalKey(optionalRestJsonMember(ContactVersion)),
    }),
);

export type DescribeContactResponseContent = {
  readonly contactId?: typeof Schema_String.Type;
  readonly missionProfileArn?: typeof Schema_String.Type;
  readonly satelliteArn?: typeof Schema_String.Type;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly prePassStartTime?: typeof Schema_Number.Type;
  readonly postPassEndTime?: typeof Schema_Number.Type;
  readonly groundStation?: typeof Schema_String.Type;
  readonly contactStatus?: ContactStatus;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly maximumElevation?: Elevation;
  readonly tags?: TagsMap;
  readonly region?: typeof Schema_String.Type;
  readonly dataflowList?: ReadonlyArray<DataflowDetail>;
  readonly visibilityStartTime?: typeof Schema_Number.Type;
  readonly visibilityEndTime?: typeof Schema_Number.Type;
  readonly trackingOverrides?: TrackingOverrides;
  readonly ephemeris?: EphemerisResponseData;
  readonly version?: ContactVersion;
};

export const DescribeContactVersionResponseContent =
  DescribeContactResponseContent;

export type DescribeContactVersionResponseContent = {
  readonly contactId?: typeof Schema_String.Type;
  readonly missionProfileArn?: typeof Schema_String.Type;
  readonly satelliteArn?: typeof Schema_String.Type;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly prePassStartTime?: typeof Schema_Number.Type;
  readonly postPassEndTime?: typeof Schema_Number.Type;
  readonly groundStation?: typeof Schema_String.Type;
  readonly contactStatus?: ContactStatus;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly maximumElevation?: Elevation;
  readonly tags?: TagsMap;
  readonly region?: typeof Schema_String.Type;
  readonly dataflowList?: ReadonlyArray<DataflowDetail>;
  readonly visibilityStartTime?: typeof Schema_Number.Type;
  readonly visibilityEndTime?: typeof Schema_Number.Type;
  readonly trackingOverrides?: TrackingOverrides;
  readonly ephemeris?: EphemerisResponseData;
  readonly version?: ContactVersion;
};

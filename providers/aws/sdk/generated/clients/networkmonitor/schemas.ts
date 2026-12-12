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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^probe-[a-z0-9A-Z-]{21,64}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpc-[a-zA-Z0-9]{8,32}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteMonitorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
  }),
);

export type DeleteMonitorInput = typeof DeleteMonitorInput.Type;

export const DeleteProbeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
    probeId: Schema_String.check(schemaPattern_3),
  }),
);

export type DeleteProbeInput = typeof DeleteProbeInput.Type;

export const GetMonitorInput = DeleteMonitorInput;

export type GetMonitorInput = typeof GetMonitorInput.Type;

export const GetProbeInput = DeleteProbeInput;

export type GetProbeInput = typeof GetProbeInput.Type;

export const ListMonitorsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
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
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMonitorsInput = typeof ListMonitorsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateMonitorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
    aggregationPeriod: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(30).annotate({
        expected: "a value greater than or equal to 30",
      }),
    ),
  }),
);

export type UpdateMonitorInput = typeof UpdateMonitorInput.Type;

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

export type TagMap = typeof TagMap.Type;

export const MonitorState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MonitorState" }),
);

export type MonitorState = typeof MonitorState.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Protocol" }),
);

export type Protocol = typeof Protocol.Type;

export const AddressFamily = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AddressFamily" }),
);

export type AddressFamily = typeof AddressFamily.Type;

export const ProbeState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProbeState" }),
);

export type ProbeState = typeof ProbeState.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const CreateMonitorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      monitorArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      monitorName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern,
      ),
      state: MonitorState,
      aggregationPeriod: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(30).annotate({
              expected: "a value greater than or equal to 30",
            }),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateMonitorResponseContent =
  typeof CreateMonitorResponseContent.Type;

export const UpdateMonitorResponseContent = CreateMonitorResponseContent;

export type UpdateMonitorResponseContent =
  typeof UpdateMonitorResponseContent.Type;

export const MonitorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    monitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
    state: MonitorState,
    aggregationPeriod: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(30).annotate({
            expected: "a value greater than or equal to 30",
          }),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "MonitorSummary" }),
);

export type MonitorSummary = typeof MonitorSummary.Type;

export const CreateMonitorProbeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    destination: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    destinationPort: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
    protocol: Protocol,
    packetSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(56).annotate({
            expected: "a value greater than or equal to 56",
          }),
          Schema_isLessThanOrEqualTo(8500).annotate({
            expected: "a value less than or equal to 8500",
          }),
        ),
      ),
    ),
    probeTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "CreateMonitorProbeInput" }),
);

export type CreateMonitorProbeInput = typeof CreateMonitorProbeInput.Type;

export const ProbeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    destination: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    destinationPort: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
    protocol: Protocol,
    packetSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(56).annotate({
            expected: "a value greater than or equal to 56",
          }),
          Schema_isLessThanOrEqualTo(8500).annotate({
            expected: "a value less than or equal to 8500",
          }),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "ProbeInput" }),
);

export type ProbeInput = typeof ProbeInput.Type;

export const CreateProbeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    probeId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    probeArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    sourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    destination: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    destinationPort: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
    protocol: Protocol,
    packetSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(56).annotate({
            expected: "a value greater than or equal to 56",
          }),
          Schema_isLessThanOrEqualTo(8500).annotate({
            expected: "a value less than or equal to 8500",
          }),
        ),
      ),
    ),
    addressFamily: Schema_optionalKey(optionalRestJsonMember(AddressFamily)),
    vpcId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ProbeState)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    modifiedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateProbeResponseContent = typeof CreateProbeResponseContent.Type;

export const GetProbeResponseContent = CreateProbeResponseContent;

export type GetProbeResponseContent = typeof GetProbeResponseContent.Type;

export const UpdateProbeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
    probeId: Schema_String.check(schemaPattern_3),
    state: Schema_optionalKey(optionalRestJsonMember(ProbeState)),
    destination: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    destinationPort: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
    protocol: Schema_optionalKey(optionalRestJsonMember(Protocol)),
    packetSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(56).annotate({
            expected: "a value greater than or equal to 56",
          }),
          Schema_isLessThanOrEqualTo(8500).annotate({
            expected: "a value less than or equal to 8500",
          }),
        ),
      ),
    ),
  }),
);

export type UpdateProbeInput = typeof UpdateProbeInput.Type;

export const UpdateProbeResponseContent = CreateProbeResponseContent;

export type UpdateProbeResponseContent = typeof UpdateProbeResponseContent.Type;

export const Probe = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    probeId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    probeArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    sourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    destination: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    destinationPort: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
    protocol: Protocol,
    packetSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(56).annotate({
            expected: "a value greater than or equal to 56",
          }),
          Schema_isLessThanOrEqualTo(8500).annotate({
            expected: "a value less than or equal to 8500",
          }),
        ),
      ),
    ),
    addressFamily: Schema_optionalKey(optionalRestJsonMember(AddressFamily)),
    vpcId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ProbeState)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    modifiedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "Probe" }),
);

export type Probe = typeof Probe.Type;

export const ListMonitorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      monitors: Schema_Array(MonitorSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMonitorsResponseContent =
  typeof ListMonitorsResponseContent.Type;

export const CreateMonitorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
    probes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CreateMonitorProbeInput)),
    ),
    aggregationPeriod: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(30).annotate({
            expected: "a value greater than or equal to 30",
          }),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateMonitorInput = typeof CreateMonitorInput.Type;

export const CreateProbeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
    probe: ProbeInput,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateProbeInput = typeof CreateProbeInput.Type;

export const GetMonitorResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    monitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
    state: MonitorState,
    aggregationPeriod: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(30).annotate({
        expected: "a value greater than or equal to 30",
      }),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    probes: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Probe))),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    modifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetMonitorResponseContent = typeof GetMonitorResponseContent.Type;

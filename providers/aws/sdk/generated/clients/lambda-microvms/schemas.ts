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
  Json,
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
  isPattern(new globalThis.RegExp("^[^\\s]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:iam::[0-9]{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z-]*:kms:[a-z0-9-]+:[0-9]{12}:(key|alias)\\/[a-zA-Z0-9:/_-]+|alias\\/[a-zA-Z0-9:/_-]+|[a-zA-Z0-9-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:lambda:[a-z0-9-]*:[a-z0-9]*:microvm-image:.+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:(function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?|layer:([a-zA-Z0-9-_]+)|code-signing-config:csc-[a-z0-9]{17}|event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}|(capacity-provider|network-connector|microvm-image):[a-zA-Z0-9-_]+)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-/.#]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^:*]*$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ValidationException = AccessDeniedException;

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
};

export const CreateMicrovmShellAuthTokenRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      microvmIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      expirationInMinutes: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
  );

export type CreateMicrovmShellAuthTokenRequest = {
  readonly microvmIdentifier: typeof Schema_String.Type;
  readonly expirationInMinutes: typeof Schema_Number.Type;
};

export const DeleteMicrovmImageInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }),
);

export type DeleteMicrovmImageInput = {
  readonly imageIdentifier: typeof Schema_String.Type;
};

export const DeleteMicrovmImageVersionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      imageIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      imageVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
);

export type DeleteMicrovmImageVersionInput = {
  readonly imageIdentifier: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
};

export const GetMicrovmRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    microvmIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
  }),
);

export type GetMicrovmRequest = {
  readonly microvmIdentifier: typeof Schema_String.Type;
};

export const GetMicrovmImageInput = DeleteMicrovmImageInput;

export type GetMicrovmImageInput = {
  readonly imageIdentifier: typeof Schema_String.Type;
};

export const GetMicrovmImageBuildInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    imageVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    buildId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
  }),
);

export type GetMicrovmImageBuildInput = {
  readonly imageIdentifier: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
  readonly buildId: typeof Schema_String.Type;
};

export const GetMicrovmImageVersionInput = DeleteMicrovmImageVersionInput;

export type GetMicrovmImageVersionInput = {
  readonly imageIdentifier: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
};

export const ListManagedMicrovmImageVersionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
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
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      imageIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
    }),
  );

export type ListManagedMicrovmImageVersionsInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly imageIdentifier: typeof Schema_String.Type;
};

export const ListManagedMicrovmImagesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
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
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListManagedMicrovmImagesInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListMicrovmImageVersionsInput =
  ListManagedMicrovmImageVersionsInput;

export type ListMicrovmImageVersionsInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly imageIdentifier: typeof Schema_String.Type;
};

export const ListMicrovmImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    nameFilter: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListMicrovmImagesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly nameFilter?: typeof Schema_String.Type;
};

export const ListMicrovmsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    imageIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    imageVersion: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMicrovmsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly imageIdentifier?: typeof Schema_String.Type;
  readonly imageVersion?: typeof Schema_String.Type;
};

export const ListTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resource: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10000),
      schemaPattern_6,
    ),
  }),
);

export type ListTagsRequest = {
  readonly Resource: typeof Schema_String.Type;
};

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Type: optionalKey(optionalRestJsonMember(Schema_String)),
      message: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type InvalidParameterValueException = {
  readonly Type?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const ServiceException = InvalidParameterValueException;

export type ServiceException = {
  readonly Type?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const TooManyRequestsException = InvalidParameterValueException;

export type TooManyRequestsException = {
  readonly Type?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const ResumeMicrovmRequest = GetMicrovmRequest;

export type ResumeMicrovmRequest = {
  readonly microvmIdentifier: typeof Schema_String.Type;
};

export const InsufficientCapacityException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
    }),
);

export type InsufficientCapacityException = {
  readonly message: typeof Schema_String.Type;
};

export const SuspendMicrovmRequest = GetMicrovmRequest;

export type SuspendMicrovmRequest = {
  readonly microvmIdentifier: typeof Schema_String.Type;
};

export const ResourceConflictException = InvalidParameterValueException;

export type ResourceConflictException = {
  readonly Type?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const TerminateMicrovmRequest = GetMicrovmRequest;

export type TerminateMicrovmRequest = {
  readonly microvmIdentifier: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resource: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10000),
      schemaPattern_6,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly Resource: typeof Schema_String.Type;
  readonly TagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const TokenParts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(isMaxCodePoints(8000)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ).annotate({
      identifier: "TokenParts",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TokenParts = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const CodeArtifact = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        uri: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      }).annotate({ title: "uri" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CodeArtifact" }),
);

export type CodeArtifact = {
  readonly uri: typeof Schema_String.Type;
};

export const Resources = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minimumMemoryInMiB: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "Resources" }),
);

export type Resources = {
  readonly minimumMemoryInMiB: typeof Schema_Number.Type;
};

export const Capability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Capability" }),
);

export type Capability = typeof Schema_String.Type;

export const EnvironmentVariableMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(4096),
    ),
  ).check(
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ).annotate({
      identifier: "EnvironmentVariableMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EnvironmentVariableMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_7,
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const MicrovmImageState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MicrovmImageState" }),
);

export type MicrovmImageState = typeof Schema_String.Type;

export const MicrovmImageVersionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MicrovmImageVersionState" }),
);

export type MicrovmImageVersionState = typeof Schema_String.Type;

export const MicrovmState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MicrovmState" }),
);

export type MicrovmState = typeof Schema_String.Type;

export const IdlePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxIdleDurationSeconds: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
    ),
    suspendedDurationSeconds: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    autoResumeEnabled: Schema_Boolean,
  }).annotate({ identifier: "IdlePolicy" }),
);

export type IdlePolicy = {
  readonly maxIdleDurationSeconds: typeof Schema_Number.Type;
  readonly suspendedDurationSeconds: typeof Schema_Number.Type;
  readonly autoResumeEnabled: typeof Schema_Boolean.Type;
};

export const BuildState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BuildState" }),
);

export type BuildState = typeof Schema_String.Type;

export const Architecture = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Architecture" }),
);

export type Architecture = typeof Schema_String.Type;

export const Chipset = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Chipset" }),
);

export type Chipset = typeof Schema_String.Type;

export const SnapshotBuild = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memorySnapshotSizeInBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    codeInstallSizeInBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    diskSnapshotSizeInBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SnapshotBuild" }),
);

export type SnapshotBuild = {
  readonly memorySnapshotSizeInBytes?: typeof Schema_Number.Type;
  readonly codeInstallSizeInBytes?: typeof Schema_Number.Type;
  readonly diskSnapshotSizeInBytes?: typeof Schema_Number.Type;
};

export const MicrovmImageVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MicrovmImageVersionStatus" }),
);

export type MicrovmImageVersionStatus = typeof Schema_String.Type;

export const ManagedMicrovmImageSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ManagedMicrovmImageSummary" }),
);

export type ManagedMicrovmImageSummary = {
  readonly imageArn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const PortRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startPort: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    endPort: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  }).annotate({ identifier: "PortRange" }),
);

export type PortRange = {
  readonly startPort: typeof Schema_Number.Type;
  readonly endPort: typeof Schema_Number.Type;
};

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Unit" }),
);

export type Unit = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const LoggingDisabled = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "LoggingDisabled" }),
);

export type LoggingDisabled = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const CloudWatchLogging = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroup: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    logStream: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "CloudWatchLogging" }),
);

export type CloudWatchLogging = {
  readonly logGroup?: typeof Schema_String.Type;
  readonly logStream?: typeof Schema_String.Type;
};

export const MicrovmHooks = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    run: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<HookState> => HookState).annotate({
          default: "DISABLED",
        }),
      ),
    ),
    runTimeoutInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 1 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
    resume: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<HookState> => HookState).annotate({
          default: "DISABLED",
        }),
      ),
    ),
    resumeTimeoutInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 1 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
    suspend: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<HookState> => HookState).annotate({
          default: "DISABLED",
        }),
      ),
    ),
    suspendTimeoutInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 1 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
    terminate: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<HookState> => HookState).annotate({
          default: "DISABLED",
        }),
      ),
    ),
    terminateTimeoutInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 1 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MicrovmHooks" }),
);

export type MicrovmHooks = {
  readonly run?: HookState;
  readonly runTimeoutInSeconds?: typeof Schema_Number.Type;
  readonly resume?: HookState;
  readonly resumeTimeoutInSeconds?: typeof Schema_Number.Type;
  readonly suspend?: HookState;
  readonly suspendTimeoutInSeconds?: typeof Schema_Number.Type;
  readonly terminate?: HookState;
  readonly terminateTimeoutInSeconds?: typeof Schema_Number.Type;
};

export const MicrovmImageHooks = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ready: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<HookState> => HookState).annotate({
          default: "DISABLED",
        }),
      ),
    ),
    readyTimeoutInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 30 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
    ),
    validate: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<HookState> => HookState).annotate({
          default: "DISABLED",
        }),
      ),
    ),
    validateTimeoutInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 30 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MicrovmImageHooks" }),
);

export type MicrovmImageHooks = {
  readonly ready?: HookState;
  readonly readyTimeoutInSeconds?: typeof Schema_Number.Type;
  readonly validate?: HookState;
  readonly validateTimeoutInSeconds?: typeof Schema_Number.Type;
};

export const ManagedMicrovmImageVersionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ManagedMicrovmImageVersionStatus" }),
  );

export type ManagedMicrovmImageVersionStatus = typeof Schema_String.Type;

export const HookState: Codec<HookState> = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "HookState" }),
);

export type HookState = typeof Schema_String.Type;

export const CreateMicrovmAuthTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      authToken: TokenParts,
    }),
  );

export type CreateMicrovmAuthTokenResponseContent = {
  readonly authToken: TokenParts;
};

export const CreateMicrovmShellAuthTokenResponseContent =
  CreateMicrovmAuthTokenResponseContent;

export type CreateMicrovmShellAuthTokenResponseContent = {
  readonly authToken: TokenParts;
};

export const ListTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type ListTagsResponseContent = {
  readonly Tags?: Tags;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resource: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10000),
      schemaPattern_6,
    ),
    Tags: Tags,
  }),
);

export type TagResourceRequest = {
  readonly Resource: typeof Schema_String.Type;
  readonly Tags: Tags;
};

export const DeleteMicrovmImageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      imageIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      state: MicrovmImageState,
    }),
  );

export type DeleteMicrovmImageResponseContent = {
  readonly imageIdentifier: typeof Schema_String.Type;
  readonly state: MicrovmImageState;
};

export const GetMicrovmImageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      imageArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      state: MicrovmImageState,
      latestActiveImageVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      latestFailedImageVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetMicrovmImageResponseContent = {
  readonly imageArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly state: MicrovmImageState;
  readonly latestActiveImageVersion?: typeof Schema_String.Type;
  readonly latestFailedImageVersion?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly tags?: Tags;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const MicrovmImageSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
    state: MicrovmImageState,
    latestActiveImageVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    latestFailedImageVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "MicrovmImageSummary" }),
);

export type MicrovmImageSummary = {
  readonly imageArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly state: MicrovmImageState;
  readonly latestActiveImageVersion?: typeof Schema_String.Type;
  readonly latestFailedImageVersion?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
};

export const DeleteMicrovmImageVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      imageIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      imageVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      state: MicrovmImageVersionState,
    }),
  );

export type DeleteMicrovmImageVersionResponseContent = {
  readonly imageIdentifier: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
  readonly state: MicrovmImageVersionState;
};

export const MicrovmItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    microvmId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    state: MicrovmState,
    imageArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    imageVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    startedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "MicrovmItem" }),
);

export type MicrovmItem = {
  readonly microvmId: typeof Schema_String.Type;
  readonly state: MicrovmState;
  readonly imageArn: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
  readonly startedAt: typeof Schema_Number.Type;
};

export const GetMicrovmResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    microvmId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    state: MicrovmState,
    endpoint: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    imageArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    imageVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    executionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    idlePolicy: optionalKey(optionalRestJsonMember(IdlePolicy)),
    maximumDurationInSeconds: Schema_Number.check(Schema_isFinite()),
    startedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    terminatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    stateReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    kmsKeyIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    ingressNetworkConnectors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ).check(isMaxLength(10)),
      ),
    ),
    egressNetworkConnectors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ).check(isMaxLength(10)),
      ),
    ),
  }),
);

export type GetMicrovmResponseContent = {
  readonly microvmId: typeof Schema_String.Type;
  readonly state: MicrovmState;
  readonly endpoint: typeof Schema_String.Type;
  readonly imageArn: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
  readonly executionRoleArn?: typeof Schema_String.Type;
  readonly idlePolicy?: IdlePolicy;
  readonly maximumDurationInSeconds: typeof Schema_Number.Type;
  readonly startedAt: typeof Schema_Number.Type;
  readonly terminatedAt?: typeof Schema_Number.Type;
  readonly stateReason?: typeof Schema_String.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly ingressNetworkConnectors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly egressNetworkConnectors?: ReadonlyArray<typeof Schema_String.Type>;
};

export const RunMicrovmResponseContent = GetMicrovmResponseContent;

export type RunMicrovmResponseContent = {
  readonly microvmId: typeof Schema_String.Type;
  readonly state: MicrovmState;
  readonly endpoint: typeof Schema_String.Type;
  readonly imageArn: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
  readonly executionRoleArn?: typeof Schema_String.Type;
  readonly idlePolicy?: IdlePolicy;
  readonly maximumDurationInSeconds: typeof Schema_Number.Type;
  readonly startedAt: typeof Schema_Number.Type;
  readonly terminatedAt?: typeof Schema_Number.Type;
  readonly stateReason?: typeof Schema_String.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly ingressNetworkConnectors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly egressNetworkConnectors?: ReadonlyArray<typeof Schema_String.Type>;
};

export const CpuConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    architecture: Architecture,
  }).annotate({ identifier: "CpuConfiguration" }),
);

export type CpuConfiguration = {
  readonly architecture: Architecture;
};

export const ListMicrovmImageBuildsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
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
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      imageIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      imageVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      architecture: optionalKey(optionalRestJsonMember(Architecture)),
      chipset: optionalKey(optionalRestJsonMember(Chipset)),
      chipsetGeneration: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListMicrovmImageBuildsInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly imageIdentifier: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
  readonly architecture?: Architecture;
  readonly chipset?: Chipset;
  readonly chipsetGeneration?: typeof Schema_String.Type;
};

export const MicrovmImageBuildSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    imageVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    buildId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    buildState: BuildState,
    architecture: Architecture,
    chipset: Chipset,
    chipsetGeneration: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    stateReason: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "MicrovmImageBuildSummary" }),
);

export type MicrovmImageBuildSummary = {
  readonly imageArn: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
  readonly buildId: typeof Schema_String.Type;
  readonly buildState: BuildState;
  readonly architecture: Architecture;
  readonly chipset: Chipset;
  readonly chipsetGeneration: typeof Schema_String.Type;
  readonly stateReason?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
};

export const GetMicrovmImageBuildResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      imageArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      imageVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      buildId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      buildState: BuildState,
      architecture: Architecture,
      chipset: Chipset,
      chipsetGeneration: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      stateReason: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      snapshotBuild: optionalKey(optionalRestJsonMember(SnapshotBuild)),
    }),
  );

export type GetMicrovmImageBuildResponseContent = {
  readonly imageArn: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
  readonly buildId: typeof Schema_String.Type;
  readonly buildState: BuildState;
  readonly architecture: Architecture;
  readonly chipset: Chipset;
  readonly chipsetGeneration: typeof Schema_String.Type;
  readonly stateReason?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly snapshotBuild?: SnapshotBuild;
};

export const UpdateMicrovmImageVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      imageIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      imageVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      status: MicrovmImageVersionStatus,
    }),
  );

export type UpdateMicrovmImageVersionRequest = {
  readonly imageIdentifier: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
  readonly status: MicrovmImageVersionStatus;
};

export const ListManagedMicrovmImagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      items: Schema_Array(ManagedMicrovmImageSummary),
    }),
  );

export type ListManagedMicrovmImagesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly items: ReadonlyArray<ManagedMicrovmImageSummary>;
};

export const PortSpecification = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        port: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      }).annotate({ title: "port" }),
      Struct({
        range: PortRange,
      }).annotate({ title: "range" }),
      Struct({
        allPorts: Unit,
      }).annotate({ title: "allPorts" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PortSpecification" }),
);

export type PortSpecification =
  | {
      readonly port: typeof Schema_Number.Type;
    }
  | {
      readonly range: PortRange;
    }
  | {
      readonly allPorts: Unit;
    };

export const Logging = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        disabled: LoggingDisabled,
      }).annotate({ title: "disabled" }),
      Struct({
        cloudWatch: CloudWatchLogging,
      }).annotate({ title: "cloudWatch" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Logging" }),
);

export type Logging =
  | {
      readonly disabled: LoggingDisabled;
    }
  | {
      readonly cloudWatch: CloudWatchLogging;
    };

export const Hooks = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    port: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    microvmHooks: optionalKey(optionalRestJsonMember(MicrovmHooks)),
    microvmImageHooks: optionalKey(optionalRestJsonMember(MicrovmImageHooks)),
  }).annotate({ identifier: "Hooks" }),
);

export type Hooks = {
  readonly port?: typeof Schema_Number.Type;
  readonly microvmHooks?: MicrovmHooks;
  readonly microvmImageHooks?: MicrovmImageHooks;
};

export const ListMicrovmImagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      items: Schema_Array(MicrovmImageSummary),
    }),
  );

export type ListMicrovmImagesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly items: ReadonlyArray<MicrovmImageSummary>;
};

export const ListMicrovmsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      items: Schema_Array(MicrovmItem),
    }),
);

export type ListMicrovmsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly items: ReadonlyArray<MicrovmItem>;
};

export const ManagedMicrovmImageVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    imageVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    status: optionalKey(
      optionalRestJsonMember(ManagedMicrovmImageVersionStatus),
    ),
    supportedCpuConfigurations: optionalKey(
      optionalRestJsonMember(Schema_Array(CpuConfiguration)),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ManagedMicrovmImageVersion" }),
);

export type ManagedMicrovmImageVersion = {
  readonly imageArn: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
  readonly status?: ManagedMicrovmImageVersionStatus;
  readonly supportedCpuConfigurations?: ReadonlyArray<CpuConfiguration>;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const ListMicrovmImageBuildsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      items: Schema_Array(MicrovmImageBuildSummary),
    }),
  );

export type ListMicrovmImageBuildsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly items: ReadonlyArray<MicrovmImageBuildSummary>;
};

export const CreateMicrovmAuthTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      microvmIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      expirationInMinutes: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      allowedPorts: Schema_Array(PortSpecification).check(isMinLength(1)),
    }),
);

export type CreateMicrovmAuthTokenRequest = {
  readonly microvmIdentifier: typeof Schema_String.Type;
  readonly expirationInMinutes: typeof Schema_Number.Type;
  readonly allowedPorts: ReadonlyArray<PortSpecification>;
};

export const RunMicrovmRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ingressNetworkConnectors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ).check(isMaxLength(10)),
      ),
    ),
    egressNetworkConnectors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ).check(isMaxLength(10)),
      ),
    ),
    imageIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    imageVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    executionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    idlePolicy: optionalKey(optionalRestJsonMember(IdlePolicy)),
    logging: optionalKey(optionalRestJsonMember(Logging)),
    kmsKeyIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    runHookPayload: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(4096),
        ),
      ),
    ),
    maximumDurationInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(28800).annotate({
            expected: "a value less than or equal to 28800",
          }),
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type RunMicrovmRequest = {
  readonly ingressNetworkConnectors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly egressNetworkConnectors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly imageIdentifier: typeof Schema_String.Type;
  readonly imageVersion?: typeof Schema_String.Type;
  readonly executionRoleArn?: typeof Schema_String.Type;
  readonly idlePolicy?: IdlePolicy;
  readonly logging?: Logging;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly runHookPayload?: typeof Schema_String.Type;
  readonly maximumDurationInSeconds?: typeof Schema_Number.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateMicrovmImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baseImageArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    baseImageVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    buildRoleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    codeArtifact: CodeArtifact,
    logging: optionalKey(optionalRestJsonMember(Logging)),
    egressNetworkConnectors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ).check(isMaxLength(1)),
      ),
    ),
    cpuConfigurations: optionalKey(
      optionalRestJsonMember(Schema_Array(CpuConfiguration)),
    ),
    resources: optionalKey(
      optionalRestJsonMember(Schema_Array(Resources).check(isMaxLength(1))),
    ),
    additionalOsCapabilities: optionalKey(
      optionalRestJsonMember(Schema_Array(Capability)),
    ),
    hooks: optionalKey(optionalRestJsonMember(Hooks)),
    environmentVariables: optionalKey(
      optionalRestJsonMember(EnvironmentVariableMap),
    ),
    kmsKeyIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type CreateMicrovmImageRequest = {
  readonly baseImageArn: typeof Schema_String.Type;
  readonly baseImageVersion?: typeof Schema_String.Type;
  readonly buildRoleArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly codeArtifact: CodeArtifact;
  readonly logging?: Logging;
  readonly egressNetworkConnectors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly cpuConfigurations?: ReadonlyArray<CpuConfiguration>;
  readonly resources?: ReadonlyArray<Resources>;
  readonly additionalOsCapabilities?: ReadonlyArray<Capability>;
  readonly hooks?: Hooks;
  readonly environmentVariables?: EnvironmentVariableMap;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateMicrovmImageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      imageArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      state: MicrovmImageState,
      latestActiveImageVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      latestFailedImageVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      baseImageArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      baseImageVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      buildRoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      codeArtifact: CodeArtifact,
      logging: optionalKey(optionalRestJsonMember(Logging)),
      egressNetworkConnectors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
          ).check(isMaxLength(1)),
        ),
      ),
      cpuConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(CpuConfiguration)),
      ),
      resources: optionalKey(
        optionalRestJsonMember(Schema_Array(Resources).check(isMaxLength(1))),
      ),
      additionalOsCapabilities: optionalKey(
        optionalRestJsonMember(Schema_Array(Capability)),
      ),
      hooks: optionalKey(optionalRestJsonMember(Hooks)),
      environmentVariables: optionalKey(
        optionalRestJsonMember(EnvironmentVariableMap),
      ),
      kmsKeyIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      imageVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type CreateMicrovmImageResponseContent = {
  readonly imageArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly state: MicrovmImageState;
  readonly latestActiveImageVersion?: typeof Schema_String.Type;
  readonly latestFailedImageVersion?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly baseImageArn: typeof Schema_String.Type;
  readonly baseImageVersion?: typeof Schema_String.Type;
  readonly buildRoleArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly codeArtifact: CodeArtifact;
  readonly logging?: Logging;
  readonly egressNetworkConnectors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly cpuConfigurations?: ReadonlyArray<CpuConfiguration>;
  readonly resources?: ReadonlyArray<Resources>;
  readonly additionalOsCapabilities?: ReadonlyArray<Capability>;
  readonly hooks?: Hooks;
  readonly environmentVariables?: EnvironmentVariableMap;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly imageVersion: typeof Schema_String.Type;
};

export const GetMicrovmImageVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      baseImageArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      baseImageVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      buildRoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      codeArtifact: CodeArtifact,
      logging: optionalKey(optionalRestJsonMember(Logging)),
      egressNetworkConnectors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
          ).check(isMaxLength(1)),
        ),
      ),
      cpuConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(CpuConfiguration)),
      ),
      resources: optionalKey(
        optionalRestJsonMember(Schema_Array(Resources).check(isMaxLength(1))),
      ),
      additionalOsCapabilities: optionalKey(
        optionalRestJsonMember(Schema_Array(Capability)),
      ),
      hooks: optionalKey(optionalRestJsonMember(Hooks)),
      environmentVariables: optionalKey(
        optionalRestJsonMember(EnvironmentVariableMap),
      ),
      kmsKeyIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      imageArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      imageVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      state: MicrovmImageVersionState,
      status: MicrovmImageVersionStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      stateReason: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type GetMicrovmImageVersionResponseContent = {
  readonly baseImageArn: typeof Schema_String.Type;
  readonly baseImageVersion?: typeof Schema_String.Type;
  readonly buildRoleArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly codeArtifact: CodeArtifact;
  readonly logging?: Logging;
  readonly egressNetworkConnectors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly cpuConfigurations?: ReadonlyArray<CpuConfiguration>;
  readonly resources?: ReadonlyArray<Resources>;
  readonly additionalOsCapabilities?: ReadonlyArray<Capability>;
  readonly hooks?: Hooks;
  readonly environmentVariables?: EnvironmentVariableMap;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly imageArn: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
  readonly state: MicrovmImageVersionState;
  readonly status: MicrovmImageVersionStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly stateReason?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const UpdateMicrovmImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baseImageArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    baseImageVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    buildRoleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    codeArtifact: CodeArtifact,
    logging: optionalKey(optionalRestJsonMember(Logging)),
    egressNetworkConnectors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ).check(isMaxLength(1)),
      ),
    ),
    cpuConfigurations: optionalKey(
      optionalRestJsonMember(Schema_Array(CpuConfiguration)),
    ),
    resources: optionalKey(
      optionalRestJsonMember(Schema_Array(Resources).check(isMaxLength(1))),
    ),
    additionalOsCapabilities: optionalKey(
      optionalRestJsonMember(Schema_Array(Capability)),
    ),
    hooks: optionalKey(optionalRestJsonMember(Hooks)),
    environmentVariables: optionalKey(
      optionalRestJsonMember(EnvironmentVariableMap),
    ),
    kmsKeyIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    imageIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type UpdateMicrovmImageRequest = {
  readonly baseImageArn: typeof Schema_String.Type;
  readonly baseImageVersion?: typeof Schema_String.Type;
  readonly buildRoleArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly codeArtifact: CodeArtifact;
  readonly logging?: Logging;
  readonly egressNetworkConnectors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly cpuConfigurations?: ReadonlyArray<CpuConfiguration>;
  readonly resources?: ReadonlyArray<Resources>;
  readonly additionalOsCapabilities?: ReadonlyArray<Capability>;
  readonly hooks?: Hooks;
  readonly environmentVariables?: EnvironmentVariableMap;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly imageIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateMicrovmImageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      imageArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      state: MicrovmImageState,
      latestActiveImageVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      latestFailedImageVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      baseImageArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      baseImageVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      buildRoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      codeArtifact: CodeArtifact,
      logging: optionalKey(optionalRestJsonMember(Logging)),
      egressNetworkConnectors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
          ).check(isMaxLength(1)),
        ),
      ),
      cpuConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(CpuConfiguration)),
      ),
      resources: optionalKey(
        optionalRestJsonMember(Schema_Array(Resources).check(isMaxLength(1))),
      ),
      additionalOsCapabilities: optionalKey(
        optionalRestJsonMember(Schema_Array(Capability)),
      ),
      hooks: optionalKey(optionalRestJsonMember(Hooks)),
      environmentVariables: optionalKey(
        optionalRestJsonMember(EnvironmentVariableMap),
      ),
      kmsKeyIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      imageVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type UpdateMicrovmImageResponseContent = {
  readonly imageArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly state: MicrovmImageState;
  readonly latestActiveImageVersion?: typeof Schema_String.Type;
  readonly latestFailedImageVersion?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly baseImageArn: typeof Schema_String.Type;
  readonly baseImageVersion?: typeof Schema_String.Type;
  readonly buildRoleArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly codeArtifact: CodeArtifact;
  readonly logging?: Logging;
  readonly egressNetworkConnectors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly cpuConfigurations?: ReadonlyArray<CpuConfiguration>;
  readonly resources?: ReadonlyArray<Resources>;
  readonly additionalOsCapabilities?: ReadonlyArray<Capability>;
  readonly hooks?: Hooks;
  readonly environmentVariables?: EnvironmentVariableMap;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly imageVersion: typeof Schema_String.Type;
};

export const UpdateMicrovmImageVersionResponseContent =
  GetMicrovmImageVersionResponseContent;

export type UpdateMicrovmImageVersionResponseContent = {
  readonly baseImageArn: typeof Schema_String.Type;
  readonly baseImageVersion?: typeof Schema_String.Type;
  readonly buildRoleArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly codeArtifact: CodeArtifact;
  readonly logging?: Logging;
  readonly egressNetworkConnectors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly cpuConfigurations?: ReadonlyArray<CpuConfiguration>;
  readonly resources?: ReadonlyArray<Resources>;
  readonly additionalOsCapabilities?: ReadonlyArray<Capability>;
  readonly hooks?: Hooks;
  readonly environmentVariables?: EnvironmentVariableMap;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly imageArn: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
  readonly state: MicrovmImageVersionState;
  readonly status: MicrovmImageVersionStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly stateReason?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const MicrovmImageVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baseImageArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    baseImageVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    buildRoleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    codeArtifact: CodeArtifact,
    logging: optionalKey(optionalRestJsonMember(Logging)),
    egressNetworkConnectors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ).check(isMaxLength(1)),
      ),
    ),
    cpuConfigurations: optionalKey(
      optionalRestJsonMember(Schema_Array(CpuConfiguration)),
    ),
    resources: optionalKey(
      optionalRestJsonMember(Schema_Array(Resources).check(isMaxLength(1))),
    ),
    additionalOsCapabilities: optionalKey(
      optionalRestJsonMember(Schema_Array(Capability)),
    ),
    hooks: optionalKey(optionalRestJsonMember(Hooks)),
    environmentVariables: optionalKey(
      optionalRestJsonMember(EnvironmentVariableMap),
    ),
    kmsKeyIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    imageArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    imageVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    state: MicrovmImageVersionState,
    status: MicrovmImageVersionStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    stateReason: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "MicrovmImageVersionSummary" }),
);

export type MicrovmImageVersionSummary = {
  readonly baseImageArn: typeof Schema_String.Type;
  readonly baseImageVersion?: typeof Schema_String.Type;
  readonly buildRoleArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly codeArtifact: CodeArtifact;
  readonly logging?: Logging;
  readonly egressNetworkConnectors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly cpuConfigurations?: ReadonlyArray<CpuConfiguration>;
  readonly resources?: ReadonlyArray<Resources>;
  readonly additionalOsCapabilities?: ReadonlyArray<Capability>;
  readonly hooks?: Hooks;
  readonly environmentVariables?: EnvironmentVariableMap;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly imageArn: typeof Schema_String.Type;
  readonly imageVersion: typeof Schema_String.Type;
  readonly state: MicrovmImageVersionState;
  readonly status: MicrovmImageVersionStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly stateReason?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const ListManagedMicrovmImageVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      items: Schema_Array(ManagedMicrovmImageVersion),
    }),
  );

export type ListManagedMicrovmImageVersionsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly items: ReadonlyArray<ManagedMicrovmImageVersion>;
};

export const ListMicrovmImageVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      items: Schema_Array(MicrovmImageVersionSummary),
    }),
  );

export type ListMicrovmImageVersionsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly items: ReadonlyArray<MicrovmImageVersionSummary>;
};

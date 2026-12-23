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
  isPattern,
  isPropertyNames,
  Json,
  optionalKey,
  Array as Schema_Array,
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
  isPattern(
    new globalThis.RegExp(
      "^(?=.{1,253}$)([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,63}$",
      "u",
    ),
  ),
);

export const SearchPublicRecordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    query: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    filters: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type SearchPublicRecordsRequest = {
  readonly query?: typeof Schema_String.Type;
  readonly filters?: typeof Json.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ArdErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ArdErrorCode" }),
);

export type ArdErrorCode = typeof Schema_String.Type;

export const Identifier = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        domain: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(253),
          schemaPattern,
        ),
      }).annotate({ title: "domain" }),
      Struct({
        uri: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      }).annotate({ title: "uri" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Identifier" }),
);

export type Identifier =
  | {
      readonly domain: typeof Schema_String.Type;
    }
  | {
      readonly uri: typeof Schema_String.Type;
    };

export const RecordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordType" }),
);

export type RecordType = typeof Schema_String.Type;

export const ProvenanceRelation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProvenanceRelation" }),
);

export type ProvenanceRelation = typeof Schema_String.Type;

export const DescriptorSourceUrl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  }).annotate({ identifier: "DescriptorSourceUrl" }),
);

export type DescriptorSourceUrl = {
  readonly url: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    errorCode: optionalKey(optionalRestJsonMember(ArdErrorCode)),
  }),
);

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
  readonly errorCode?: ArdErrorCode;
};

export const ThrottlingException = InternalServerException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
  readonly errorCode?: ArdErrorCode;
};

export const ValidationException = InternalServerException;

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
  readonly errorCode?: ArdErrorCode;
};

export const ProvenanceLink = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    relation: ProvenanceRelation,
    sourceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  }).annotate({ identifier: "ProvenanceLink" }),
);

export type ProvenanceLink = {
  readonly relation: ProvenanceRelation;
  readonly sourceId: typeof Schema_String.Type;
};

export const DescriptorSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fromUrl: optionalKey(optionalRestJsonMember(DescriptorSourceUrl)),
  }).annotate({ identifier: "DescriptorSource" }),
);

export type DescriptorSource = {
  readonly fromUrl?: DescriptorSourceUrl;
};

export const TrustManifest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contributor: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    provenance: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ProvenanceLink).check(isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "TrustManifest" }),
);

export type TrustManifest = {
  readonly contributor: typeof Schema_String.Type;
  readonly provenance?: ReadonlyArray<ProvenanceLink>;
};

export const DescriptorEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    data: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(131072)),
      ),
    ),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    source: optionalKey(optionalRestJsonMember(DescriptorSource)),
    additionalData: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<DescriptorMap> => DescriptorMap),
      ),
    ),
  }).annotate({ identifier: "DescriptorEntry" }),
);

export type DescriptorEntry = {
  readonly data?: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
  readonly source?: DescriptorSource;
  readonly additionalData?: DescriptorMap;
};

export const DescriptorMap: Codec<DescriptorMap> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, DescriptorEntry).check(
      isMaxProperties(32).annotate({
        expected: "a value with at most 32 entries",
      }),
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ).annotate({
        identifier: "DescriptorMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type DescriptorMap = Readonly<
  Record<typeof Schema_String.Type, DescriptorEntry>
>;

export const PublicRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Identifier,
    displayName: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    recordType: RecordType,
    domain: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(253),
          schemaPattern,
        ),
      ),
    ),
    descriptors: optionalKey(optionalRestJsonMember(DescriptorMap)),
    trustManifests: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TrustManifest).check(isMaxLength(10)),
      ),
    ),
    recordVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PublicRecord" }),
);

export type PublicRecord = {
  readonly identifier: Identifier;
  readonly displayName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly recordType: RecordType;
  readonly domain?: typeof Schema_String.Type;
  readonly descriptors?: DescriptorMap;
  readonly trustManifests?: ReadonlyArray<TrustManifest>;
  readonly recordVersion?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const SearchPublicRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      records: Schema_Array(PublicRecord),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type SearchPublicRecordsResponseContent = {
  readonly records: ReadonlyArray<PublicRecord>;
  readonly nextToken?: typeof Schema_String.Type;
};

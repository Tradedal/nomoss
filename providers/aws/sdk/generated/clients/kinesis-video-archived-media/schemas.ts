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
  Uint8Array as Schema_Uint8Array,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\\/[a-zA-Z0-9_.-]+\\/[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\.\\-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/]+={0,2}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_0-9]+$", "u")),
);

export const GetClipOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    Payload: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
  }),
);

export type GetClipOutput = typeof GetClipOutput.Type;

export const ClientLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ClientLimitExceededException =
  typeof ClientLimitExceededException.Type;

export const InvalidArgumentException = ClientLimitExceededException;

export type InvalidArgumentException = typeof InvalidArgumentException.Type;

export const InvalidCodecPrivateDataException = ClientLimitExceededException;

export type InvalidCodecPrivateDataException =
  typeof InvalidCodecPrivateDataException.Type;

export const InvalidMediaFrameException = ClientLimitExceededException;

export type InvalidMediaFrameException = typeof InvalidMediaFrameException.Type;

export const MissingCodecPrivateDataException = ClientLimitExceededException;

export type MissingCodecPrivateDataException =
  typeof MissingCodecPrivateDataException.Type;

export const NoDataRetentionException = ClientLimitExceededException;

export type NoDataRetentionException = typeof NoDataRetentionException.Type;

export const NotAuthorizedException = ClientLimitExceededException;

export type NotAuthorizedException = typeof NotAuthorizedException.Type;

export const ResourceNotFoundException = ClientLimitExceededException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const UnsupportedStreamMediaTypeException = ClientLimitExceededException;

export type UnsupportedStreamMediaTypeException =
  typeof UnsupportedStreamMediaTypeException.Type;

export const GetDASHStreamingSessionURLResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DASHStreamingSessionURL: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetDASHStreamingSessionURLResponseContent =
  typeof GetDASHStreamingSessionURLResponseContent.Type;

export const GetHLSStreamingSessionURLResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HLSStreamingSessionURL: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetHLSStreamingSessionURLResponseContent =
  typeof GetHLSStreamingSessionURLResponseContent.Type;

export const GetMediaForFragmentListInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StreamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      StreamARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      Fragments: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1000)),
    }),
);

export type GetMediaForFragmentListInput =
  typeof GetMediaForFragmentListInput.Type;

export const GetMediaForFragmentListOutput = GetClipOutput;

export type GetMediaForFragmentListOutput =
  typeof GetMediaForFragmentListOutput.Type;

export const DASHPlaybackMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DASHPlaybackMode" }),
);

export type DASHPlaybackMode = typeof DASHPlaybackMode.Type;

export const DASHDisplayFragmentTimestamp = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DASHDisplayFragmentTimestamp" }),
);

export type DASHDisplayFragmentTimestamp =
  typeof DASHDisplayFragmentTimestamp.Type;

export const DASHDisplayFragmentNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DASHDisplayFragmentNumber" }),
);

export type DASHDisplayFragmentNumber = typeof DASHDisplayFragmentNumber.Type;

export const HLSPlaybackMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HLSPlaybackMode" }),
);

export type HLSPlaybackMode = typeof HLSPlaybackMode.Type;

export const ContainerFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContainerFormat" }),
);

export type ContainerFormat = typeof ContainerFormat.Type;

export const HLSDiscontinuityMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HLSDiscontinuityMode" }),
);

export type HLSDiscontinuityMode = typeof HLSDiscontinuityMode.Type;

export const HLSDisplayFragmentTimestamp = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "HLSDisplayFragmentTimestamp" }),
);

export type HLSDisplayFragmentTimestamp =
  typeof HLSDisplayFragmentTimestamp.Type;

export const ImageSelectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageSelectorType" }),
);

export type ImageSelectorType = typeof ImageSelectorType.Type;

export const Format = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Format" }),
);

export type Format = typeof Format.Type;

export const FormatConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(1).annotate({
      expected: "a value with at most 1 entry",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "FormatConfig",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FormatConfig = typeof FormatConfig.Type;

export const Fragment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FragmentNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    FragmentSizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    ProducerTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ServerTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    FragmentLengthInMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Fragment" }),
);

export type Fragment = typeof Fragment.Type;

export const ClipFragmentSelectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClipFragmentSelectorType" }),
);

export type ClipFragmentSelectorType = typeof ClipFragmentSelectorType.Type;

export const ClipTimestampRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ClipTimestampRange" }),
);

export type ClipTimestampRange = typeof ClipTimestampRange.Type;

export const DASHFragmentSelectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DASHFragmentSelectorType" }),
);

export type DASHFragmentSelectorType = typeof DASHFragmentSelectorType.Type;

export const DASHTimestampRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DASHTimestampRange" }),
);

export type DASHTimestampRange = typeof DASHTimestampRange.Type;

export const HLSFragmentSelectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HLSFragmentSelectorType" }),
);

export type HLSFragmentSelectorType = typeof HLSFragmentSelectorType.Type;

export const HLSTimestampRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "HLSTimestampRange" }),
);

export type HLSTimestampRange = typeof HLSTimestampRange.Type;

export const ImageError = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageError" }),
);

export type ImageError = typeof ImageError.Type;

export const FragmentSelectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FragmentSelectorType" }),
);

export type FragmentSelectorType = typeof FragmentSelectorType.Type;

export const TimestampRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TimestampRange" }),
);

export type TimestampRange = typeof TimestampRange.Type;

export const GetImagesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    StreamARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    ImageSelectorType: ImageSelectorType,
    StartTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    SamplingInterval: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Format: Format,
    FormatConfig: Schema_optionalKey(optionalRestJsonMember(FormatConfig)),
    WidthPixels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(3840).annotate({
            expected: "a value less than or equal to 3840",
          }),
        ),
      ),
    ),
    HeightPixels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(2160).annotate({
            expected: "a value less than or equal to 2160",
          }),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type GetImagesInput = typeof GetImagesInput.Type;

export const ListFragmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Fragments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Fragment)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type ListFragmentsResponseContent =
  typeof ListFragmentsResponseContent.Type;

export const ClipFragmentSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FragmentSelectorType: ClipFragmentSelectorType,
    TimestampRange: ClipTimestampRange,
  }).annotate({ identifier: "ClipFragmentSelector" }),
);

export type ClipFragmentSelector = typeof ClipFragmentSelector.Type;

export const DASHFragmentSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FragmentSelectorType: Schema_optionalKey(
      optionalRestJsonMember(DASHFragmentSelectorType),
    ),
    TimestampRange: Schema_optionalKey(
      optionalRestJsonMember(DASHTimestampRange),
    ),
  }).annotate({ identifier: "DASHFragmentSelector" }),
);

export type DASHFragmentSelector = typeof DASHFragmentSelector.Type;

export const HLSFragmentSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FragmentSelectorType: Schema_optionalKey(
      optionalRestJsonMember(HLSFragmentSelectorType),
    ),
    TimestampRange: Schema_optionalKey(
      optionalRestJsonMember(HLSTimestampRange),
    ),
  }).annotate({ identifier: "HLSFragmentSelector" }),
);

export type HLSFragmentSelector = typeof HLSFragmentSelector.Type;

export const Image = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Error: Schema_optionalKey(optionalRestJsonMember(ImageError)),
    ImageContent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6291456),
        ),
      ),
    ),
  }).annotate({ identifier: "Image" }),
);

export type Image = typeof Image.Type;

export const FragmentSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FragmentSelectorType: FragmentSelectorType,
    TimestampRange: TimestampRange,
  }).annotate({ identifier: "FragmentSelector" }),
);

export type FragmentSelector = typeof FragmentSelector.Type;

export const GetClipInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    StreamARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    ClipFragmentSelector: ClipFragmentSelector,
  }),
);

export type GetClipInput = typeof GetClipInput.Type;

export const GetDASHStreamingSessionURLInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StreamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      StreamARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      PlaybackMode: Schema_optionalKey(
        optionalRestJsonMember(DASHPlaybackMode),
      ),
      DisplayFragmentTimestamp: Schema_optionalKey(
        optionalRestJsonMember(DASHDisplayFragmentTimestamp),
      ),
      DisplayFragmentNumber: Schema_optionalKey(
        optionalRestJsonMember(DASHDisplayFragmentNumber),
      ),
      DASHFragmentSelector: Schema_optionalKey(
        optionalRestJsonMember(DASHFragmentSelector),
      ),
      Expires: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(300).annotate({
              expected: "a value greater than or equal to 300",
            }),
            Schema_isLessThanOrEqualTo(43200).annotate({
              expected: "a value less than or equal to 43200",
            }),
          ),
        ),
      ),
      MaxManifestFragmentResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(5000).annotate({
              expected: "a value less than or equal to 5000",
            }),
          ),
        ),
      ),
    }),
);

export type GetDASHStreamingSessionURLInput =
  typeof GetDASHStreamingSessionURLInput.Type;

export const GetHLSStreamingSessionURLInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StreamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      StreamARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      PlaybackMode: Schema_optionalKey(optionalRestJsonMember(HLSPlaybackMode)),
      HLSFragmentSelector: Schema_optionalKey(
        optionalRestJsonMember(HLSFragmentSelector),
      ),
      ContainerFormat: Schema_optionalKey(
        optionalRestJsonMember(ContainerFormat),
      ),
      DiscontinuityMode: Schema_optionalKey(
        optionalRestJsonMember(HLSDiscontinuityMode),
      ),
      DisplayFragmentTimestamp: Schema_optionalKey(
        optionalRestJsonMember(HLSDisplayFragmentTimestamp),
      ),
      Expires: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(300).annotate({
              expected: "a value greater than or equal to 300",
            }),
            Schema_isLessThanOrEqualTo(43200).annotate({
              expected: "a value less than or equal to 43200",
            }),
          ),
        ),
      ),
      MaxMediaPlaylistFragmentResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(5000).annotate({
              expected: "a value less than or equal to 5000",
            }),
          ),
        ),
      ),
    }),
);

export type GetHLSStreamingSessionURLInput =
  typeof GetHLSStreamingSessionURLInput.Type;

export const GetImagesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Images: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Image))),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type GetImagesResponseContent = typeof GetImagesResponseContent.Type;

export const ListFragmentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    StreamARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_4,
        ),
      ),
    ),
    FragmentSelector: Schema_optionalKey(
      optionalRestJsonMember(FragmentSelector),
    ),
  }),
);

export type ListFragmentsInput = typeof ListFragmentsInput.Type;

// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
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
  Uint8Array as Schema_Uint8Array,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-._\\w]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^/].*)?$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-._\\p{L}\\p{N}]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn(:[a-z0-9]+([.-][a-z0-9]+)*):geo(:([a-z0-9]+([.-][a-z0-9]+)*))(:[0-9]+):((\\*)|([-a-z]+[/][*-._\\w]+))$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+-[0-9]+\\.pbf$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sprites(@2x)?\\.(png|json)$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\d+", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{3}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.,:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(geo|geo-routes|geo-places|geo-maps):\\w*\\*?$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "(^arn(:[a-z0-9]+([.-][a-z0-9]+)*):geo(:([a-z0-9]+([.-][a-z0-9]+)*))(:[0-9]+):((\\*)|([-a-z]+[/][*-._\\w]+))$)|(^arn(:[a-z0-9]+([.-][a-z0-9]+)*):(geo-routes|geo-places|geo-maps)(:((\\*)|([a-z0-9]+([.-][a-z0-9]+)*)))::((provider[\\/][*-._\\w]+))$)",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([\\w!$&()*+,./:;=?@\\u0060-]|%([\\dA-Fa-f]{2}|[\\dA-Fa-f]?\\*))+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[a-z]+)*:[a-z0-9-]+:[a-z0-9-]*:(\\d{12})?:[\\w/+=,.-]+|s3:\\/\\/[a-z0-9][a-z0-9._-]{2,254}(\\/[^/]+)*\\/?)$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[a-z]+)*:[a-z0-9-]+:[a-z0-9-]*:(\\d{12})?:[\\w/+=,.-]+|s3:\\/\\/[a-z0-9][a-z0-9._-]{2,254}(\\/[^/]+)*\\/)$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{3}$|^$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:(?:25[0-5]|(?:2[0-4]|1\\d|[0-9]|)\\d)\\.?\\b){4}$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([A-Za-z][A-Za-z\\d_]*\\.)+[A-Za-z][A-Za-z\\d_]*$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([A-Fa-f0-9]{2}:){19}[A-Fa-f0-9]{2}$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9\\-]+(\\.[A-Za-z0-9\\-]+)+$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$", "u"),
  ),
);

export const AssociateTrackerConsumerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrackerName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      ConsumerArn: Schema_String.check(
        Schema_isMaxCodePoints(1600),
        schemaPattern_2,
      ),
    }),
);

export type AssociateTrackerConsumerRequest =
  typeof AssociateTrackerConsumerRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const BatchDeleteDevicePositionHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrackerName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      DeviceIds: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    }),
  );

export type BatchDeleteDevicePositionHistoryRequest =
  typeof BatchDeleteDevicePositionHistoryRequest.Type;

export const BatchDeleteGeofenceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    GeofenceIds: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
  }),
);

export type BatchDeleteGeofenceRequest = typeof BatchDeleteGeofenceRequest.Type;

export const BatchGetDevicePositionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrackerName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      DeviceIds: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    }),
);

export type BatchGetDevicePositionRequest =
  typeof BatchGetDevicePositionRequest.Type;

export const CancelJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
  }),
);

export type CancelJobRequest = typeof CancelJobRequest.Type;

export const CreateGeofenceCollectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CollectionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      CollectionArn: Schema_String.check(
        Schema_isMaxCodePoints(1600),
        schemaPattern_2,
      ),
      CreateTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateGeofenceCollectionResponseContent =
  typeof CreateGeofenceCollectionResponseContent.Type;

export const CreateKeyResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.annotate({ format: "password" }).check(
      Schema_isMaxCodePoints(1000),
    ),
    KeyArn: Schema_String.check(Schema_isMaxCodePoints(1600), schemaPattern_2),
    KeyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    CreateTime: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type CreateKeyResponseContent = typeof CreateKeyResponseContent.Type;

export const CreateMapResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MapName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    MapArn: Schema_String.check(Schema_isMaxCodePoints(1600), schemaPattern_4),
    CreateTime: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type CreateMapResponseContent = typeof CreateMapResponseContent.Type;

export const CreatePlaceIndexResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IndexName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      IndexArn: Schema_String.check(
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      CreateTime: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type CreatePlaceIndexResponseContent =
  typeof CreatePlaceIndexResponseContent.Type;

export const CreateRouteCalculatorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CalculatorName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      CalculatorArn: Schema_String.check(
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      CreateTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateRouteCalculatorResponseContent =
  typeof CreateRouteCalculatorResponseContent.Type;

export const CreateTrackerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrackerName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      TrackerArn: Schema_String.check(
        Schema_isMaxCodePoints(1600),
        schemaPattern_2,
      ),
      CreateTime: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type CreateTrackerResponseContent =
  typeof CreateTrackerResponseContent.Type;

export const DeleteGeofenceCollectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CollectionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
    }),
);

export type DeleteGeofenceCollectionRequest =
  typeof DeleteGeofenceCollectionRequest.Type;

export const DeleteKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    ForceDelete: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type DeleteKeyRequest = typeof DeleteKeyRequest.Type;

export const DeleteMapRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MapName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
  }),
);

export type DeleteMapRequest = typeof DeleteMapRequest.Type;

export const DeletePlaceIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
  }),
);

export type DeletePlaceIndexRequest = typeof DeletePlaceIndexRequest.Type;

export const DeleteRouteCalculatorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CalculatorName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
    }),
);

export type DeleteRouteCalculatorRequest =
  typeof DeleteRouteCalculatorRequest.Type;

export const DeleteTrackerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrackerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
  }),
);

export type DeleteTrackerRequest = typeof DeleteTrackerRequest.Type;

export const DescribeGeofenceCollectionRequest =
  DeleteGeofenceCollectionRequest;

export type DescribeGeofenceCollectionRequest =
  typeof DescribeGeofenceCollectionRequest.Type;

export const DescribeKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
  }),
);

export type DescribeKeyRequest = typeof DescribeKeyRequest.Type;

export const DescribeMapRequest = DeleteMapRequest;

export type DescribeMapRequest = typeof DescribeMapRequest.Type;

export const DescribePlaceIndexRequest = DeletePlaceIndexRequest;

export type DescribePlaceIndexRequest = typeof DescribePlaceIndexRequest.Type;

export const DescribeRouteCalculatorRequest = DeleteRouteCalculatorRequest;

export type DescribeRouteCalculatorRequest =
  typeof DescribeRouteCalculatorRequest.Type;

export const DescribeTrackerRequest = DeleteTrackerRequest;

export type DescribeTrackerRequest = typeof DescribeTrackerRequest.Type;

export const DisassociateTrackerConsumerRequest =
  AssociateTrackerConsumerRequest;

export type DisassociateTrackerConsumerRequest =
  typeof DisassociateTrackerConsumerRequest.Type;

export const GetDevicePositionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrackerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    DeviceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
  }),
);

export type GetDevicePositionRequest = typeof GetDevicePositionRequest.Type;

export const GetDevicePositionHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrackerName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      DeviceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      StartTimeInclusive: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      EndTimeExclusive: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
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
    }),
);

export type GetDevicePositionHistoryRequest =
  typeof GetDevicePositionHistoryRequest.Type;

export const GetGeofenceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    GeofenceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
  }),
);

export type GetGeofenceRequest = typeof GetGeofenceRequest.Type;

export const GetJobRequest = CancelJobRequest;

export type GetJobRequest = typeof GetJobRequest.Type;

export const GetMapGlyphsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MapName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    FontStack: Schema_String,
    FontUnicodeRange: Schema_String.check(schemaPattern_5),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }),
);

export type GetMapGlyphsRequest = typeof GetMapGlyphsRequest.Type;

export const GetMapGlyphsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Blob: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    ContentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CacheControl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetMapGlyphsResponse = typeof GetMapGlyphsResponse.Type;

export const GetMapSpritesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MapName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    FileName: Schema_String.check(schemaPattern_6),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }),
);

export type GetMapSpritesRequest = typeof GetMapSpritesRequest.Type;

export const GetMapSpritesResponse = GetMapGlyphsResponse;

export type GetMapSpritesResponse = typeof GetMapSpritesResponse.Type;

export const GetMapStyleDescriptorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MapName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      Key: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
    }),
);

export type GetMapStyleDescriptorRequest =
  typeof GetMapStyleDescriptorRequest.Type;

export const GetMapStyleDescriptorResponse = GetMapGlyphsResponse;

export type GetMapStyleDescriptorResponse =
  typeof GetMapStyleDescriptorResponse.Type;

export const GetMapTileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MapName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    Z: Schema_String.annotate({ format: "password" }).check(schemaPattern_7),
    X: Schema_String.annotate({ format: "password" }).check(schemaPattern_7),
    Y: Schema_String.annotate({ format: "password" }).check(schemaPattern_7),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }),
);

export type GetMapTileRequest = typeof GetMapTileRequest.Type;

export const GetMapTileResponse = GetMapGlyphsResponse;

export type GetMapTileResponse = typeof GetMapTileResponse.Type;

export const GetPlaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    PlaceId: Schema_String.annotate({ format: "password" }),
    Language: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }),
);

export type GetPlaceRequest = typeof GetPlaceRequest.Type;

export const ListGeofenceCollectionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
);

export type ListGeofenceCollectionsRequest =
  typeof ListGeofenceCollectionsRequest.Type;

export const ListGeofencesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60000),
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
  }),
);

export type ListGeofencesRequest = typeof ListGeofencesRequest.Type;

export const ListMapsRequest = ListGeofenceCollectionsRequest;

export type ListMapsRequest = typeof ListMapsRequest.Type;

export const ListPlaceIndexesRequest = ListGeofenceCollectionsRequest;

export type ListPlaceIndexesRequest = typeof ListPlaceIndexesRequest.Type;

export const ListRouteCalculatorsRequest = ListGeofenceCollectionsRequest;

export type ListRouteCalculatorsRequest =
  typeof ListRouteCalculatorsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMaxCodePoints(1600),
      schemaPattern_2,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTrackerConsumersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrackerName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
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
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
);

export type ListTrackerConsumersRequest =
  typeof ListTrackerConsumersRequest.Type;

export const ListTrackerConsumersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConsumerArns: Schema_Array(
        Schema_String.check(Schema_isMaxCodePoints(1600), schemaPattern_2),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
  );

export type ListTrackerConsumersResponseContent =
  typeof ListTrackerConsumersResponseContent.Type;

export const ListTrackersRequest = ListGeofenceCollectionsRequest;

export type ListTrackersRequest = typeof ListTrackersRequest.Type;

export const PutGeofenceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeofenceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    CreateTime: Schema_String.annotate({ format: "date-time" }),
    UpdateTime: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type PutGeofenceResponseContent = typeof PutGeofenceResponseContent.Type;

export const SearchPlaceIndexForPositionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      Position: Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      )
        .annotate({ format: "password" })
        .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      Language: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(35),
          ),
        ),
      ),
      Key: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
    }),
  );

export type SearchPlaceIndexForPositionRequest =
  typeof SearchPlaceIndexForPositionRequest.Type;

export const SearchPlaceIndexForSuggestionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      Text: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
      ),
      BiasPosition: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
        ),
      ),
      FilterBBox: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
        ),
      ),
      FilterCountries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(3),
              Schema_isMaxCodePoints(3),
              schemaPattern_8,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(15).annotate({
              expected: "a value less than or equal to 15",
            }),
          ),
        ),
      ),
      Language: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(35),
          ),
        ),
      ),
      FilterCategories: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMaxCodePoints(35),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
        ),
      ),
      Key: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
    }),
  );

export type SearchPlaceIndexForSuggestionsRequest =
  typeof SearchPlaceIndexForSuggestionsRequest.Type;

export const SearchPlaceIndexForTextRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IndexName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      Text: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
      ),
      BiasPosition: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
        ),
      ),
      FilterBBox: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
        ),
      ),
      FilterCountries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(3),
              Schema_isMaxCodePoints(3),
              schemaPattern_8,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      Language: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(35),
          ),
        ),
      ),
      FilterCategories: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMaxCodePoints(35),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
        ),
      ),
      Key: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
    }),
);

export type SearchPlaceIndexForTextRequest =
  typeof SearchPlaceIndexForTextRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMaxCodePoints(1600),
      schemaPattern_2,
    ),
    TagKeys: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateGeofenceCollectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CollectionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      CollectionArn: Schema_String.check(
        Schema_isMaxCodePoints(1600),
        schemaPattern_2,
      ),
      UpdateTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateGeofenceCollectionResponseContent =
  typeof UpdateGeofenceCollectionResponseContent.Type;

export const UpdateKeyResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyArn: Schema_String.check(Schema_isMaxCodePoints(1600), schemaPattern_2),
    KeyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    UpdateTime: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type UpdateKeyResponseContent = typeof UpdateKeyResponseContent.Type;

export const UpdateMapResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MapName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    MapArn: Schema_String.check(Schema_isMaxCodePoints(1600), schemaPattern_4),
    UpdateTime: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type UpdateMapResponseContent = typeof UpdateMapResponseContent.Type;

export const UpdatePlaceIndexResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IndexName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      IndexArn: Schema_String.check(
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      UpdateTime: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type UpdatePlaceIndexResponseContent =
  typeof UpdatePlaceIndexResponseContent.Type;

export const UpdateRouteCalculatorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CalculatorName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      CalculatorArn: Schema_String.check(
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      UpdateTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateRouteCalculatorResponseContent =
  typeof UpdateRouteCalculatorResponseContent.Type;

export const UpdateTrackerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrackerName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      TrackerArn: Schema_String.check(
        Schema_isMaxCodePoints(1600),
        schemaPattern_2,
      ),
      UpdateTime: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type UpdateTrackerResponseContent =
  typeof UpdateTrackerResponseContent.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const BatchPutGeofenceSuccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeofenceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    CreateTime: Schema_String.annotate({ format: "date-time" }),
    UpdateTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "BatchPutGeofenceSuccess" }),
);

export type BatchPutGeofenceSuccess = typeof BatchPutGeofenceSuccess.Type;

export const TravelMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TravelMode" }),
);

export type TravelMode = typeof TravelMode.Type;

export const DistanceUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DistanceUnit" }),
);

export type DistanceUnit = typeof DistanceUnit.Type;

export const CalculateRouteCarModeOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AvoidFerries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      AvoidTolls: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
    }).annotate({ identifier: "CalculateRouteCarModeOptions" }),
);

export type CalculateRouteCarModeOptions =
  typeof CalculateRouteCarModeOptions.Type;

export const OptimizationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OptimizationMode" }),
);

export type OptimizationMode = typeof OptimizationMode.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const PricingPlan = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PricingPlan" }),
);

export type PricingPlan = typeof PricingPlan.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_10,
    ),
  ).check(
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_10,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const MapConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Style: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(3),
          schemaPattern_8,
        ),
      ),
    ),
    CustomLayers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern,
          ),
        ).check(Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "MapConfiguration" }),
);

export type MapConfiguration = typeof MapConfiguration.Type;

export const PositionFiltering = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PositionFiltering" }),
);

export type PositionFiltering = typeof PositionFiltering.Type;

export const ForecastGeofenceEventsDeviceState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Position: Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      )
        .annotate({ format: "password" })
        .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      Speed: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ForecastGeofenceEventsDeviceState" }),
  );

export type ForecastGeofenceEventsDeviceState =
  typeof ForecastGeofenceEventsDeviceState.Type;

export const SpeedUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SpeedUnit" }),
);

export type SpeedUnit = typeof SpeedUnit.Type;

export const PositionalAccuracy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Horizontal: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(10000000).annotate({
        expected: "a value less than or equal to 10000000",
      }),
    ),
  }).annotate({ identifier: "PositionalAccuracy" }),
);

export type PositionalAccuracy = typeof PositionalAccuracy.Type;

export const PositionPropertyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(150)),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(4).annotate({
        expected: "a value with at most 4 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(20)),
      ).annotate({
        identifier: "PositionPropertyMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type PositionPropertyMap = typeof PositionPropertyMap.Type;

export const PropertyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(40)),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(3).annotate({
        expected: "a value with at most 3 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(20)),
      ).annotate({
        identifier: "PropertyMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type PropertyMap = typeof PropertyMap.Type;

export const JobAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobAction" }),
);

export type JobAction = typeof JobAction.Type;

export const TrackingFilterGeometry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Polygon: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Array(
            Schema_Array(
              Schema_Number.annotate({ format: "double" }).check(
                Schema_isFinite(),
              ),
            )
              .annotate({ format: "password" })
              .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
          ).check(Schema_isMinLength(4)),
        ).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "TrackingFilterGeometry" }),
);

export type TrackingFilterGeometry = typeof TrackingFilterGeometry.Type;

export const SearchPlaceIndexForPositionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Position: Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      )
        .annotate({ format: "password" })
        .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      DataSource: Schema_String,
      Language: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(35),
          ),
        ),
      ),
    }).annotate({ identifier: "SearchPlaceIndexForPositionSummary" }),
  );

export type SearchPlaceIndexForPositionSummary =
  typeof SearchPlaceIndexForPositionSummary.Type;

export const SearchPlaceIndexForSuggestionsSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Text: Schema_String.annotate({ format: "password" }),
      BiasPosition: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
        ),
      ),
      FilterBBox: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
        ),
      ),
      FilterCountries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(3),
              Schema_isMaxCodePoints(3),
              schemaPattern_8,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      DataSource: Schema_String,
      Language: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(35),
          ),
        ),
      ),
      FilterCategories: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMaxCodePoints(35),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
        ),
      ),
    }).annotate({ identifier: "SearchPlaceIndexForSuggestionsSummary" }),
  );

export type SearchPlaceIndexForSuggestionsSummary =
  typeof SearchPlaceIndexForSuggestionsSummary.Type;

export const SearchForSuggestionsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_String.annotate({ format: "password" }),
    PlaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Categories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(35),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    SupplementalCategories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(35),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "SearchForSuggestionsResult" }),
);

export type SearchForSuggestionsResult = typeof SearchForSuggestionsResult.Type;

export const SearchPlaceIndexForTextSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Text: Schema_String.annotate({ format: "password" }),
      BiasPosition: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
        ),
      ),
      FilterBBox: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
        ),
      ),
      FilterCountries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(3),
              Schema_isMaxCodePoints(3),
              schemaPattern_8,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      ResultBBox: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
        ),
      ),
      DataSource: Schema_String,
      Language: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(35),
          ),
        ),
      ),
      FilterCategories: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMaxCodePoints(35),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
        ),
      ),
    }).annotate({ identifier: "SearchPlaceIndexForTextSummary" }),
);

export type SearchPlaceIndexForTextSummary =
  typeof SearchPlaceIndexForTextSummary.Type;

export const MapConfigurationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PoliticalView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3),
          schemaPattern_17,
        ),
      ),
    ),
    CustomLayers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern,
          ),
        ).check(Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "MapConfigurationUpdate" }),
);

export type MapConfigurationUpdate = typeof MapConfigurationUpdate.Type;

export const LegGeometry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LineString: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
        ).check(Schema_isMinLength(2)),
      ),
    ),
  }).annotate({ identifier: "LegGeometry" }),
);

export type LegGeometry = typeof LegGeometry.Type;

export const Step = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartPosition: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    EndPosition: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    Distance: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    DurationSeconds: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    GeometryOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Step" }),
);

export type Step = typeof Step.Type;

export const AndroidApp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Package: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_19,
    ),
    CertificateFingerprint: Schema_String.check(
      Schema_isMinCodePoints(59),
      Schema_isMaxCodePoints(59),
      schemaPattern_20,
    ),
  }).annotate({ identifier: "AndroidApp" }),
);

export type AndroidApp = typeof AndroidApp.Type;

export const AppleApp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BundleId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(155),
      schemaPattern_21,
    ),
  }).annotate({ identifier: "AppleApp" }),
);

export type AppleApp = typeof AppleApp.Type;

export const IntendedUse = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntendedUse" }),
);

export type IntendedUse = typeof IntendedUse.Type;

export const ForecastedGeofenceEventType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ForecastedGeofenceEventType" }),
);

export type ForecastedGeofenceEventType =
  typeof ForecastedGeofenceEventType.Type;

export const Circle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Center: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    Radius: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Circle", format: "password" }),
);

export type Circle = typeof Circle.Type;

export const JobErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobErrorCode" }),
);

export type JobErrorCode = typeof JobErrorCode.Type;

export const JobInputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobInputFormat" }),
);

export type JobInputFormat = typeof JobInputFormat.Type;

export const JobOutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobOutputFormat" }),
);

export type JobOutputFormat = typeof JobOutputFormat.Type;

export const PlaceGeometry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Point: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
  }).annotate({ identifier: "PlaceGeometry" }),
);

export type PlaceGeometry = typeof PlaceGeometry.Type;

export const TimeZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.annotate({ format: "password" }),
    Offset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TimeZone" }),
);

export type TimeZone = typeof TimeZone.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const WiFiAccessPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MacAddress: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(17),
      schemaPattern_22,
    ),
    Rss: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(-128).annotate({
        expected: "a value greater than or equal to -128",
      }),
      Schema_isLessThanOrEqualTo(0).annotate({
        expected: "a value less than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "WiFiAccessPoint" }),
);

export type WiFiAccessPoint = typeof WiFiAccessPoint.Type;

export const BatchItemErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchItemErrorCode" }),
);

export type BatchItemErrorCode = typeof BatchItemErrorCode.Type;

export const DimensionUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DimensionUnit" }),
);

export type DimensionUnit = typeof DimensionUnit.Type;

export const VehicleWeightUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VehicleWeightUnit" }),
);

export type VehicleWeightUnit = typeof VehicleWeightUnit.Type;

export const RouteMatrixErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteMatrixErrorCode" }),
);

export type RouteMatrixErrorCode = typeof RouteMatrixErrorCode.Type;

export const ValidateAddressAdditionalFeature =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ValidateAddressAdditionalFeature" }),
  );

export type ValidateAddressAdditionalFeature =
  typeof ValidateAddressAdditionalFeature.Type;

export const LteLocalId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Earfcn: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(262143).annotate({
        expected: "a value less than or equal to 262143",
      }),
    ),
    Pci: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(503).annotate({
        expected: "a value less than or equal to 503",
      }),
    ),
  }).annotate({ identifier: "LteLocalId" }),
);

export type LteLocalId = typeof LteLocalId.Type;

export const LteNetworkMeasurements = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Earfcn: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(262143).annotate({
        expected: "a value less than or equal to 262143",
      }),
    ),
    CellId: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(268435455).annotate({
        expected: "a value less than or equal to 268435455",
      }),
    ),
    Pci: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(503).annotate({
        expected: "a value less than or equal to 503",
      }),
    ),
    Rsrp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-140).annotate({
            expected: "a value greater than or equal to -140",
          }),
          Schema_isLessThanOrEqualTo(-44).annotate({
            expected: "a value less than or equal to -44",
          }),
        ),
      ),
    ),
    Rsrq: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-19.5).annotate({
            expected: "a value greater than or equal to -19.5",
          }),
          Schema_isLessThanOrEqualTo(-3).annotate({
            expected: "a value less than or equal to -3",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "LteNetworkMeasurements" }),
);

export type LteNetworkMeasurements = typeof LteNetworkMeasurements.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_Array(ValidationExceptionField),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CalculateRouteSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RouteBBox: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(4), Schema_isMaxLength(4)),
    DataSource: Schema_String,
    Distance: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    DurationSeconds: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    DistanceUnit: DistanceUnit,
  }).annotate({ identifier: "CalculateRouteSummary" }),
);

export type CalculateRouteSummary = typeof CalculateRouteSummary.Type;

export const CalculateRouteMatrixSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSource: Schema_String,
      RouteCount: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(160000).annotate({
          expected: "a value less than or equal to 160000",
        }),
      ),
      ErrorCount: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(160000).annotate({
          expected: "a value less than or equal to 160000",
        }),
      ),
      DistanceUnit: DistanceUnit,
    }).annotate({ identifier: "CalculateRouteMatrixSummary" }),
);

export type CalculateRouteMatrixSummary =
  typeof CalculateRouteMatrixSummary.Type;

export const CancelJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobArn: Schema_String.check(Schema_isMaxCodePoints(1600), schemaPattern_4),
    JobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
    Status: JobStatus,
  }),
);

export type CancelJobResponseContent = typeof CancelJobResponseContent.Type;

export const StartJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    JobArn: Schema_String.check(Schema_isMaxCodePoints(1600), schemaPattern_4),
    JobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
    Status: JobStatus,
  }),
);

export type StartJobResponseContent = typeof StartJobResponseContent.Type;

export const JobsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobStatus: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
  }).annotate({ identifier: "JobsFilter" }),
);

export type JobsFilter = typeof JobsFilter.Type;

export const UpdateGeofenceCollectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CollectionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
      PricingPlanDataSource: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
    }),
);

export type UpdateGeofenceCollectionRequest =
  typeof UpdateGeofenceCollectionRequest.Type;

export const UpdateRouteCalculatorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CalculatorName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
    }),
);

export type UpdateRouteCalculatorRequest =
  typeof UpdateRouteCalculatorRequest.Type;

export const ListGeofenceCollectionsResponseEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CollectionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      Description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
      PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
      PricingPlanDataSource: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      CreateTime: Schema_String.annotate({ format: "date-time" }),
      UpdateTime: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "ListGeofenceCollectionsResponseEntry" }),
  );

export type ListGeofenceCollectionsResponseEntry =
  typeof ListGeofenceCollectionsResponseEntry.Type;

export const ListMapsResponseEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MapName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    Description: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    DataSource: Schema_String,
    PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
    CreateTime: Schema_String.annotate({ format: "date-time" }),
    UpdateTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ListMapsResponseEntry" }),
);

export type ListMapsResponseEntry = typeof ListMapsResponseEntry.Type;

export const ListPlaceIndexesResponseEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IndexName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      Description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
      DataSource: Schema_String,
      PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
      CreateTime: Schema_String.annotate({ format: "date-time" }),
      UpdateTime: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "ListPlaceIndexesResponseEntry" }),
);

export type ListPlaceIndexesResponseEntry =
  typeof ListPlaceIndexesResponseEntry.Type;

export const ListRouteCalculatorsResponseEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CalculatorName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      Description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
      DataSource: Schema_String,
      PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
      CreateTime: Schema_String.annotate({ format: "date-time" }),
      UpdateTime: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "ListRouteCalculatorsResponseEntry" }),
  );

export type ListRouteCalculatorsResponseEntry =
  typeof ListRouteCalculatorsResponseEntry.Type;

export const ListTrackersResponseEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrackerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    Description: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
    PricingPlanDataSource: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    CreateTime: Schema_String.annotate({ format: "date-time" }),
    UpdateTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ListTrackersResponseEntry" }),
);

export type ListTrackersResponseEntry = typeof ListTrackersResponseEntry.Type;

export const CreateGeofenceCollectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CollectionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
      PricingPlanDataSource: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      KmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type CreateGeofenceCollectionRequest =
  typeof CreateGeofenceCollectionRequest.Type;

export const CreateRouteCalculatorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CalculatorName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      DataSource: Schema_String,
      PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateRouteCalculatorRequest =
  typeof CreateRouteCalculatorRequest.Type;

export const DescribeGeofenceCollectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CollectionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      CollectionArn: Schema_String.check(
        Schema_isMaxCodePoints(1600),
        schemaPattern_2,
      ),
      Description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
      PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
      PricingPlanDataSource: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      KmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      CreateTime: Schema_String.annotate({ format: "date-time" }),
      UpdateTime: Schema_String.annotate({ format: "date-time" }),
      GeofenceCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }),
  );

export type DescribeGeofenceCollectionResponseContent =
  typeof DescribeGeofenceCollectionResponseContent.Type;

export const DescribeRouteCalculatorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CalculatorName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      CalculatorArn: Schema_String.check(
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
      Description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
      CreateTime: Schema_String.annotate({ format: "date-time" }),
      UpdateTime: Schema_String.annotate({ format: "date-time" }),
      DataSource: Schema_String,
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type DescribeRouteCalculatorResponseContent =
  typeof DescribeRouteCalculatorResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMaxCodePoints(1600),
      schemaPattern_2,
    ),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateMapRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MapName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    Configuration: MapConfiguration,
    PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateMapRequest = typeof CreateMapRequest.Type;

export const DescribeMapResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MapName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    MapArn: Schema_String.check(Schema_isMaxCodePoints(1600), schemaPattern_4),
    PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
    DataSource: Schema_String,
    Configuration: MapConfiguration,
    Description: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    CreateTime: Schema_String.annotate({ format: "date-time" }),
    UpdateTime: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type DescribeMapResponseContent = typeof DescribeMapResponseContent.Type;

export const CreateTrackerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrackerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
    KmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    PricingPlanDataSource: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    PositionFiltering: Schema_optionalKey(
      optionalRestJsonMember(PositionFiltering),
    ),
    EventBridgeEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    KmsKeyEnableGeospatialQueries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type CreateTrackerRequest = typeof CreateTrackerRequest.Type;

export const DescribeTrackerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrackerName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      TrackerArn: Schema_String.check(
        Schema_isMaxCodePoints(1600),
        schemaPattern_2,
      ),
      Description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
      PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
      PricingPlanDataSource: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      CreateTime: Schema_String.annotate({ format: "date-time" }),
      UpdateTime: Schema_String.annotate({ format: "date-time" }),
      KmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      PositionFiltering: Schema_optionalKey(
        optionalRestJsonMember(PositionFiltering),
      ),
      EventBridgeEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      KmsKeyEnableGeospatialQueries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type DescribeTrackerResponseContent =
  typeof DescribeTrackerResponseContent.Type;

export const UpdateTrackerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrackerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
    PricingPlanDataSource: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    PositionFiltering: Schema_optionalKey(
      optionalRestJsonMember(PositionFiltering),
    ),
    EventBridgeEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    KmsKeyEnableGeospatialQueries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type UpdateTrackerRequest = typeof UpdateTrackerRequest.Type;

export const ForecastGeofenceEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CollectionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      DeviceState: ForecastGeofenceEventsDeviceState,
      TimeHorizonMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      DistanceUnit: Schema_optionalKey(optionalRestJsonMember(DistanceUnit)),
      SpeedUnit: Schema_optionalKey(optionalRestJsonMember(SpeedUnit)),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(60000),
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
            Schema_isLessThanOrEqualTo(20).annotate({
              expected: "a value less than or equal to 20",
            }),
          ),
        ),
      ),
    }),
);

export type ForecastGeofenceEventsRequest =
  typeof ForecastGeofenceEventsRequest.Type;

export const InferredState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Position: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    Accuracy: Schema_optionalKey(optionalRestJsonMember(PositionalAccuracy)),
    DeviationDistance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ProxyDetected: Schema_Boolean,
  }).annotate({ identifier: "InferredState" }),
);

export type InferredState = typeof InferredState.Type;

export const GetDevicePositionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeviceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_3,
          ),
        ),
      ),
      SampleTime: Schema_String.annotate({ format: "date-time" }),
      ReceivedTime: Schema_String.annotate({ format: "date-time" }),
      Position: Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      )
        .annotate({ format: "password" })
        .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      Accuracy: Schema_optionalKey(optionalRestJsonMember(PositionalAccuracy)),
      PositionProperties: Schema_optionalKey(
        optionalRestJsonMember(PositionPropertyMap),
      ),
    }),
  );

export type GetDevicePositionResponseContent =
  typeof GetDevicePositionResponseContent.Type;

export const DevicePositionUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    SampleTime: Schema_String.annotate({ format: "date-time" }),
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    Accuracy: Schema_optionalKey(optionalRestJsonMember(PositionalAccuracy)),
    PositionProperties: Schema_optionalKey(
      optionalRestJsonMember(PositionPropertyMap),
    ),
  }).annotate({ identifier: "DevicePositionUpdate" }),
);

export type DevicePositionUpdate = typeof DevicePositionUpdate.Type;

export const DevicePosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    SampleTime: Schema_String.annotate({ format: "date-time" }),
    ReceivedTime: Schema_String.annotate({ format: "date-time" }),
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    Accuracy: Schema_optionalKey(optionalRestJsonMember(PositionalAccuracy)),
    PositionProperties: Schema_optionalKey(
      optionalRestJsonMember(PositionPropertyMap),
    ),
  }).annotate({ identifier: "DevicePosition" }),
);

export type DevicePosition = typeof DevicePosition.Type;

export const ListDevicePositionsResponseEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeviceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      SampleTime: Schema_String.annotate({ format: "date-time" }),
      Position: Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      )
        .annotate({ format: "password" })
        .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      Accuracy: Schema_optionalKey(optionalRestJsonMember(PositionalAccuracy)),
      PositionProperties: Schema_optionalKey(
        optionalRestJsonMember(PositionPropertyMap),
      ),
    }).annotate({ identifier: "ListDevicePositionsResponseEntry" }),
  );

export type ListDevicePositionsResponseEntry =
  typeof ListDevicePositionsResponseEntry.Type;

export const ListDevicePositionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrackerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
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
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    FilterGeometry: Schema_optionalKey(
      optionalRestJsonMember(TrackingFilterGeometry),
    ),
  }),
);

export type ListDevicePositionsRequest = typeof ListDevicePositionsRequest.Type;

export const SearchPlaceIndexForSuggestionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Summary: SearchPlaceIndexForSuggestionsSummary,
      Results: Schema_Array(SearchForSuggestionsResult),
    }),
  );

export type SearchPlaceIndexForSuggestionsResponseContent =
  typeof SearchPlaceIndexForSuggestionsResponseContent.Type;

export const UpdateMapRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MapName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    ConfigurationUpdate: Schema_optionalKey(
      optionalRestJsonMember(MapConfigurationUpdate),
    ),
  }),
);

export type UpdateMapRequest = typeof UpdateMapRequest.Type;

export const Leg = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartPosition: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    EndPosition: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    Distance: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    DurationSeconds: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Geometry: Schema_optionalKey(optionalRestJsonMember(LegGeometry)),
    Steps: Schema_Array(Step),
  }).annotate({ identifier: "Leg" }),
);

export type Leg = typeof Leg.Type;

export const ApiKeyRestrictions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllowActions: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(200),
        schemaPattern_11,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(24)),
    AllowResources: Schema_Array(
      Schema_String.check(Schema_isMaxCodePoints(1600), schemaPattern_12),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(8)),
    AllowReferers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(253),
            schemaPattern_13,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
    ),
    AllowAndroidApps: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AndroidApp).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    AllowAppleApps: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AppleApp).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "ApiKeyRestrictions" }),
);

export type ApiKeyRestrictions = typeof ApiKeyRestrictions.Type;

export const DataSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IntendedUse: Schema_optionalKey(optionalRestJsonMember(IntendedUse)),
  }).annotate({ identifier: "DataSourceConfiguration" }),
);

export type DataSourceConfiguration = typeof DataSourceConfiguration.Type;

export const ForecastedEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventId: Schema_String.check(schemaPattern_14),
    GeofenceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    IsDeviceInGeofence: Schema_Boolean,
    NearestDistance: Schema_Number.annotate({
      format: "double",
      default: 0,
    }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    EventType: ForecastedGeofenceEventType,
    ForecastedBreachTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    GeofenceProperties: Schema_optionalKey(optionalRestJsonMember(PropertyMap)),
  }).annotate({ identifier: "ForecastedEvent" }),
);

export type ForecastedEvent = typeof ForecastedEvent.Type;

export const GeofenceGeometry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Polygon: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Array(
            Schema_Array(
              Schema_Number.annotate({ format: "double" }).check(
                Schema_isFinite(),
              ),
            )
              .annotate({ format: "password" })
              .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
          ).check(Schema_isMinLength(4)),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(250)),
      ),
    ),
    Circle: Schema_optionalKey(optionalRestJsonMember(Circle)),
    Geobuf: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(700000)),
      ),
    ),
    MultiPolygon: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Array(
            Schema_Array(
              Schema_Array(
                Schema_Number.annotate({ format: "double" }).check(
                  Schema_isFinite(),
                ),
              )
                .annotate({ format: "password" })
                .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
            ).check(Schema_isMinLength(4)),
          ).check(Schema_isMinLength(1)),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(250)),
      ),
    ),
  }).annotate({ identifier: "GeofenceGeometry" }),
);

export type GeofenceGeometry = typeof GeofenceGeometry.Type;

export const JobError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: JobErrorCode,
    Messages: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(4)),
      ),
    ),
  }).annotate({ identifier: "JobError" }),
);

export type JobError = typeof JobError.Type;

export const JobInputOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Location: Schema_String.check(
      Schema_isMaxCodePoints(300),
      schemaPattern_15,
    ),
    Format: JobInputFormat,
  }).annotate({ identifier: "JobInputOptions" }),
);

export type JobInputOptions = typeof JobInputOptions.Type;

export const JobOutputOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Format: JobOutputFormat,
    Location: Schema_String.check(
      Schema_isMaxCodePoints(300),
      schemaPattern_16,
    ),
  }).annotate({ identifier: "JobOutputOptions" }),
);

export type JobOutputOptions = typeof JobOutputOptions.Type;

export const Place = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Label: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Geometry: PlaceGeometry,
    AddressNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Street: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Neighborhood: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Municipality: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    SubRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Region: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Country: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    PostalCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Interpolated: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    TimeZone: Schema_optionalKey(optionalRestJsonMember(TimeZone)),
    UnitType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    UnitNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Categories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(35),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    SupplementalCategories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(35),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    SubMunicipality: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "Place" }),
);

export type Place = typeof Place.Type;

export const ApiKeyFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyStatus: Schema_optionalKey(optionalRestJsonMember(Status)),
  }).annotate({ identifier: "ApiKeyFilter" }),
);

export type ApiKeyFilter = typeof ApiKeyFilter.Type;

export const BatchItemError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(optionalRestJsonMember(BatchItemErrorCode)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BatchItemError" }),
);

export type BatchItemError = typeof BatchItemError.Type;

export const TruckDimensions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Length: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Height: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Width: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Unit: Schema_optionalKey(optionalRestJsonMember(DimensionUnit)),
  }).annotate({ identifier: "TruckDimensions" }),
);

export type TruckDimensions = typeof TruckDimensions.Type;

export const TruckWeight = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Total: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Unit: Schema_optionalKey(optionalRestJsonMember(VehicleWeightUnit)),
  }).annotate({ identifier: "TruckWeight" }),
);

export type TruckWeight = typeof TruckWeight.Type;

export const RouteMatrixEntryError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: RouteMatrixErrorCode,
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RouteMatrixEntryError" }),
);

export type RouteMatrixEntryError = typeof RouteMatrixEntryError.Type;

export const ValidateAddressActionOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AdditionalFeatures: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ValidateAddressAdditionalFeature).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ValidateAddressActionOptions" }),
);

export type ValidateAddressActionOptions =
  typeof ValidateAddressActionOptions.Type;

export const LteCellDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CellId: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(268435455).annotate({
        expected: "a value less than or equal to 268435455",
      }),
    ),
    Mcc: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(200).annotate({
        expected: "a value greater than or equal to 200",
      }),
      Schema_isLessThanOrEqualTo(999).annotate({
        expected: "a value less than or equal to 999",
      }),
    ),
    Mnc: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(999).annotate({
        expected: "a value less than or equal to 999",
      }),
    ),
    LocalId: Schema_optionalKey(optionalRestJsonMember(LteLocalId)),
    NetworkMeasurements: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LteNetworkMeasurements).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(32),
        ),
      ),
    ),
    TimingAdvance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1282).annotate({
            expected: "a value less than or equal to 1282",
          }),
        ),
      ),
    ),
    NrCapable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Rsrp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-140).annotate({
            expected: "a value greater than or equal to -140",
          }),
          Schema_isLessThanOrEqualTo(-44).annotate({
            expected: "a value less than or equal to -44",
          }),
        ),
      ),
    ),
    Rsrq: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-19.5).annotate({
            expected: "a value greater than or equal to -19.5",
          }),
          Schema_isLessThanOrEqualTo(-3).annotate({
            expected: "a value less than or equal to -3",
          }),
        ),
      ),
    ),
    Tac: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "LteCellDetails" }),
);

export type LteCellDetails = typeof LteCellDetails.Type;

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filter: Schema_optionalKey(optionalRestJsonMember(JobsFilter)),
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
          Schema_isMaxCodePoints(60000),
        ),
      ),
    ),
  }),
);

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const ListGeofenceCollectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Entries: Schema_Array(ListGeofenceCollectionsResponseEntry),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
  );

export type ListGeofenceCollectionsResponseContent =
  typeof ListGeofenceCollectionsResponseContent.Type;

export const ListMapsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entries: Schema_Array(ListMapsResponseEntry),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }),
);

export type ListMapsResponseContent = typeof ListMapsResponseContent.Type;

export const ListPlaceIndexesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Entries: Schema_Array(ListPlaceIndexesResponseEntry),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
);

export type ListPlaceIndexesResponseContent =
  typeof ListPlaceIndexesResponseContent.Type;

export const ListRouteCalculatorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Entries: Schema_Array(ListRouteCalculatorsResponseEntry),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
  );

export type ListRouteCalculatorsResponseContent =
  typeof ListRouteCalculatorsResponseContent.Type;

export const ListTrackersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Entries: Schema_Array(ListTrackersResponseEntry),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
);

export type ListTrackersResponseContent =
  typeof ListTrackersResponseContent.Type;

export const VerifyDevicePositionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InferredState: InferredState,
      DeviceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      SampleTime: Schema_String.annotate({ format: "date-time" }),
      ReceivedTime: Schema_String.annotate({ format: "date-time" }),
      DistanceUnit: DistanceUnit,
    }),
  );

export type VerifyDevicePositionResponseContent =
  typeof VerifyDevicePositionResponseContent.Type;

export const BatchEvaluateGeofencesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CollectionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      DevicePositionUpdates: Schema_Array(DevicePositionUpdate).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
);

export type BatchEvaluateGeofencesRequest =
  typeof BatchEvaluateGeofencesRequest.Type;

export const BatchUpdateDevicePositionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrackerName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      Updates: Schema_Array(DevicePositionUpdate).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
  );

export type BatchUpdateDevicePositionRequest =
  typeof BatchUpdateDevicePositionRequest.Type;

export const GetDevicePositionHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DevicePositions: Schema_Array(DevicePosition),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
  );

export type GetDevicePositionHistoryResponseContent =
  typeof GetDevicePositionHistoryResponseContent.Type;

export const ListDevicePositionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Entries: Schema_Array(ListDevicePositionsResponseEntry),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
  );

export type ListDevicePositionsResponseContent =
  typeof ListDevicePositionsResponseContent.Type;

export const CalculateRouteResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Legs: Schema_Array(Leg),
      Summary: CalculateRouteSummary,
    }),
);

export type CalculateRouteResponseContent =
  typeof CalculateRouteResponseContent.Type;

export const CreateKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    Restrictions: ApiKeyRestrictions,
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    ExpireTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    NoExpiry: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateKeyRequest = typeof CreateKeyRequest.Type;

export const DescribeKeyResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.annotate({ format: "password" }).check(
      Schema_isMaxCodePoints(1000),
    ),
    KeyArn: Schema_String.check(Schema_isMaxCodePoints(1600), schemaPattern_2),
    KeyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    Restrictions: ApiKeyRestrictions,
    CreateTime: Schema_String.annotate({ format: "date-time" }),
    ExpireTime: Schema_String.annotate({ format: "date-time" }),
    UpdateTime: Schema_String.annotate({ format: "date-time" }),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type DescribeKeyResponseContent = typeof DescribeKeyResponseContent.Type;

export const UpdateKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    ExpireTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    NoExpiry: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ForceUpdate: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Restrictions: Schema_optionalKey(
      optionalRestJsonMember(ApiKeyRestrictions),
    ),
  }),
);

export type UpdateKeyRequest = typeof UpdateKeyRequest.Type;

export const ListKeysResponseEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    ExpireTime: Schema_String.annotate({ format: "date-time" }),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    Restrictions: ApiKeyRestrictions,
    CreateTime: Schema_String.annotate({ format: "date-time" }),
    UpdateTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ListKeysResponseEntry" }),
);

export type ListKeysResponseEntry = typeof ListKeysResponseEntry.Type;

export const CreatePlaceIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    DataSource: Schema_String,
    PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    DataSourceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataSourceConfiguration),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreatePlaceIndexRequest = typeof CreatePlaceIndexRequest.Type;

export const DescribePlaceIndexResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      IndexArn: Schema_String.check(
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
      Description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
      CreateTime: Schema_String.annotate({ format: "date-time" }),
      UpdateTime: Schema_String.annotate({ format: "date-time" }),
      DataSource: Schema_String,
      DataSourceConfiguration: DataSourceConfiguration,
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type DescribePlaceIndexResponseContent =
  typeof DescribePlaceIndexResponseContent.Type;

export const UpdatePlaceIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    PricingPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    DataSourceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataSourceConfiguration),
    ),
  }),
);

export type UpdatePlaceIndexRequest = typeof UpdatePlaceIndexRequest.Type;

export const ForecastGeofenceEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ForecastedEvents: Schema_Array(ForecastedEvent),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(60000),
          ),
        ),
      ),
      DistanceUnit: DistanceUnit,
      SpeedUnit: SpeedUnit,
    }),
  );

export type ForecastGeofenceEventsResponseContent =
  typeof ForecastGeofenceEventsResponseContent.Type;

export const GetGeofenceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeofenceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    Geometry: GeofenceGeometry,
    Status: Schema_String,
    CreateTime: Schema_String.annotate({ format: "date-time" }),
    UpdateTime: Schema_String.annotate({ format: "date-time" }),
    GeofenceProperties: Schema_optionalKey(optionalRestJsonMember(PropertyMap)),
  }),
);

export type GetGeofenceResponseContent = typeof GetGeofenceResponseContent.Type;

export const PutGeofenceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    GeofenceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    Geometry: GeofenceGeometry,
    GeofenceProperties: Schema_optionalKey(optionalRestJsonMember(PropertyMap)),
  }),
);

export type PutGeofenceRequest = typeof PutGeofenceRequest.Type;

export const BatchPutGeofenceRequestEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GeofenceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      Geometry: GeofenceGeometry,
      GeofenceProperties: Schema_optionalKey(
        optionalRestJsonMember(PropertyMap),
      ),
    }).annotate({ identifier: "BatchPutGeofenceRequestEntry" }),
);

export type BatchPutGeofenceRequestEntry =
  typeof BatchPutGeofenceRequestEntry.Type;

export const ListGeofenceResponseEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeofenceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    Geometry: GeofenceGeometry,
    Status: Schema_String,
    CreateTime: Schema_String.annotate({ format: "date-time" }),
    UpdateTime: Schema_String.annotate({ format: "date-time" }),
    GeofenceProperties: Schema_optionalKey(optionalRestJsonMember(PropertyMap)),
  }).annotate({ identifier: "ListGeofenceResponseEntry" }),
);

export type ListGeofenceResponseEntry = typeof ListGeofenceResponseEntry.Type;

export const GetPlaceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Place: Place,
  }),
);

export type GetPlaceResponseContent = typeof GetPlaceResponseContent.Type;

export const SearchForPositionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Place: Place,
    Distance: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    PlaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "SearchForPositionResult" }),
);

export type SearchForPositionResult = typeof SearchForPositionResult.Type;

export const SearchForTextResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Place: Place,
    Distance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Relevance: Schema_optionalKey(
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
    PlaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "SearchForTextResult" }),
);

export type SearchForTextResult = typeof SearchForTextResult.Type;

export const ListKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    Filter: Schema_optionalKey(optionalRestJsonMember(ApiKeyFilter)),
  }),
);

export type ListKeysRequest = typeof ListKeysRequest.Type;

export const BatchDeleteDevicePositionHistoryError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeviceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      Error: BatchItemError,
    }).annotate({ identifier: "BatchDeleteDevicePositionHistoryError" }),
  );

export type BatchDeleteDevicePositionHistoryError =
  typeof BatchDeleteDevicePositionHistoryError.Type;

export const BatchDeleteGeofenceError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeofenceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    Error: BatchItemError,
  }).annotate({ identifier: "BatchDeleteGeofenceError" }),
);

export type BatchDeleteGeofenceError = typeof BatchDeleteGeofenceError.Type;

export const BatchEvaluateGeofencesError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeviceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      SampleTime: Schema_String.annotate({ format: "date-time" }),
      Error: BatchItemError,
    }).annotate({ identifier: "BatchEvaluateGeofencesError" }),
);

export type BatchEvaluateGeofencesError =
  typeof BatchEvaluateGeofencesError.Type;

export const BatchGetDevicePositionError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeviceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      Error: BatchItemError,
    }).annotate({ identifier: "BatchGetDevicePositionError" }),
);

export type BatchGetDevicePositionError =
  typeof BatchGetDevicePositionError.Type;

export const BatchPutGeofenceError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeofenceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    Error: BatchItemError,
  }).annotate({ identifier: "BatchPutGeofenceError" }),
);

export type BatchPutGeofenceError = typeof BatchPutGeofenceError.Type;

export const BatchUpdateDevicePositionError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeviceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      SampleTime: Schema_String.annotate({ format: "date-time" }),
      Error: BatchItemError,
    }).annotate({ identifier: "BatchUpdateDevicePositionError" }),
);

export type BatchUpdateDevicePositionError =
  typeof BatchUpdateDevicePositionError.Type;

export const CalculateRouteTruckModeOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AvoidFerries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      AvoidTolls: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      Dimensions: Schema_optionalKey(optionalRestJsonMember(TruckDimensions)),
      Weight: Schema_optionalKey(optionalRestJsonMember(TruckWeight)),
    }).annotate({ identifier: "CalculateRouteTruckModeOptions" }),
);

export type CalculateRouteTruckModeOptions =
  typeof CalculateRouteTruckModeOptions.Type;

export const RouteMatrixEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Distance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    DurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Error: Schema_optionalKey(optionalRestJsonMember(RouteMatrixEntryError)),
  }).annotate({ identifier: "RouteMatrixEntry" }),
);

export type RouteMatrixEntry = typeof RouteMatrixEntry.Type;

export const JobActionOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValidateAddress: Schema_optionalKey(
      optionalRestJsonMember(ValidateAddressActionOptions),
    ),
  }).annotate({ identifier: "JobActionOptions" }),
);

export type JobActionOptions = typeof JobActionOptions.Type;

export const CellSignals = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LteCellDetails: Schema_Array(LteCellDetails).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(16),
    ),
  }).annotate({ identifier: "CellSignals" }),
);

export type CellSignals = typeof CellSignals.Type;

export const ListKeysResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entries: Schema_Array(ListKeysResponseEntry),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }),
);

export type ListKeysResponseContent = typeof ListKeysResponseContent.Type;

export const BatchPutGeofenceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    Entries: Schema_Array(BatchPutGeofenceRequestEntry).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type BatchPutGeofenceRequest = typeof BatchPutGeofenceRequest.Type;

export const ListGeofencesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Entries: Schema_Array(ListGeofenceResponseEntry),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(60000),
          ),
        ),
      ),
    }),
);

export type ListGeofencesResponseContent =
  typeof ListGeofencesResponseContent.Type;

export const SearchPlaceIndexForPositionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Summary: SearchPlaceIndexForPositionSummary,
      Results: Schema_Array(SearchForPositionResult),
    }),
  );

export type SearchPlaceIndexForPositionResponseContent =
  typeof SearchPlaceIndexForPositionResponseContent.Type;

export const SearchPlaceIndexForTextResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Summary: SearchPlaceIndexForTextSummary,
      Results: Schema_Array(SearchForTextResult),
    }),
  );

export type SearchPlaceIndexForTextResponseContent =
  typeof SearchPlaceIndexForTextResponseContent.Type;

export const BatchDeleteDevicePositionHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Errors: Schema_Array(BatchDeleteDevicePositionHistoryError),
    }),
  );

export type BatchDeleteDevicePositionHistoryResponseContent =
  typeof BatchDeleteDevicePositionHistoryResponseContent.Type;

export const BatchDeleteGeofenceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Errors: Schema_Array(BatchDeleteGeofenceError),
    }),
  );

export type BatchDeleteGeofenceResponseContent =
  typeof BatchDeleteGeofenceResponseContent.Type;

export const BatchEvaluateGeofencesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Errors: Schema_Array(BatchEvaluateGeofencesError),
    }),
  );

export type BatchEvaluateGeofencesResponseContent =
  typeof BatchEvaluateGeofencesResponseContent.Type;

export const BatchGetDevicePositionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Errors: Schema_Array(BatchGetDevicePositionError),
      DevicePositions: Schema_Array(DevicePosition),
    }),
  );

export type BatchGetDevicePositionResponseContent =
  typeof BatchGetDevicePositionResponseContent.Type;

export const BatchPutGeofenceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Successes: Schema_Array(BatchPutGeofenceSuccess),
      Errors: Schema_Array(BatchPutGeofenceError),
    }),
);

export type BatchPutGeofenceResponseContent =
  typeof BatchPutGeofenceResponseContent.Type;

export const BatchUpdateDevicePositionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Errors: Schema_Array(BatchUpdateDevicePositionError),
    }),
  );

export type BatchUpdateDevicePositionResponseContent =
  typeof BatchUpdateDevicePositionResponseContent.Type;

export const CalculateRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CalculatorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    DeparturePosition: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    DestinationPosition: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    WaypointPositions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
        ).check(Schema_isMaxLength(23)),
      ),
    ),
    TravelMode: Schema_optionalKey(optionalRestJsonMember(TravelMode)),
    DepartureTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    DepartNow: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    DistanceUnit: Schema_optionalKey(optionalRestJsonMember(DistanceUnit)),
    IncludeLegGeometry: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
    ),
    CarModeOptions: Schema_optionalKey(
      optionalRestJsonMember(CalculateRouteCarModeOptions),
    ),
    TruckModeOptions: Schema_optionalKey(
      optionalRestJsonMember(CalculateRouteTruckModeOptions),
    ),
    ArrivalTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    OptimizeFor: Schema_optionalKey(optionalRestJsonMember(OptimizationMode)),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }),
);

export type CalculateRouteRequest = typeof CalculateRouteRequest.Type;

export const CalculateRouteMatrixRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CalculatorName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      DeparturePositions: Schema_Array(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(350)),
      DestinationPositions: Schema_Array(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(350)),
      TravelMode: Schema_optionalKey(optionalRestJsonMember(TravelMode)),
      DepartureTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      DepartNow: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ format: "password" })),
      ),
      DistanceUnit: Schema_optionalKey(optionalRestJsonMember(DistanceUnit)),
      CarModeOptions: Schema_optionalKey(
        optionalRestJsonMember(CalculateRouteCarModeOptions),
      ),
      TruckModeOptions: Schema_optionalKey(
        optionalRestJsonMember(CalculateRouteTruckModeOptions),
      ),
      Key: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
    }),
);

export type CalculateRouteMatrixRequest =
  typeof CalculateRouteMatrixRequest.Type;

export const CalculateRouteMatrixResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RouteMatrix: Schema_Array(Schema_Array(RouteMatrixEntry)),
      SnappedDeparturePositions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Array(
              Schema_Number.annotate({ format: "double" }).check(
                Schema_isFinite(),
              ),
            )
              .annotate({ format: "password" })
              .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(350)),
        ),
      ),
      SnappedDestinationPositions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Array(
              Schema_Number.annotate({ format: "double" }).check(
                Schema_isFinite(),
              ),
            )
              .annotate({ format: "password" })
              .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(350)),
        ),
      ),
      Summary: CalculateRouteMatrixSummary,
    }),
  );

export type CalculateRouteMatrixResponseContent =
  typeof CalculateRouteMatrixResponseContent.Type;

export const GetJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: JobAction,
    ActionOptions: Schema_optionalKey(optionalRestJsonMember(JobActionOptions)),
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    EndedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Error: Schema_optionalKey(optionalRestJsonMember(JobError)),
    ExecutionRoleArn: Schema_String,
    InputOptions: JobInputOptions,
    JobArn: Schema_String.check(Schema_isMaxCodePoints(1600), schemaPattern_4),
    JobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    OutputOptions: JobOutputOptions,
    Status: JobStatus,
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type GetJobResponseContent = typeof GetJobResponseContent.Type;

export const StartJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_9,
        ),
      ),
    ),
    Action: JobAction,
    ActionOptions: Schema_optionalKey(optionalRestJsonMember(JobActionOptions)),
    ExecutionRoleArn: Schema_String,
    InputOptions: JobInputOptions,
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    OutputOptions: JobOutputOptions,
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type StartJobRequest = typeof StartJobRequest.Type;

export const ListJobsResponseEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: JobAction,
    ActionOptions: Schema_optionalKey(optionalRestJsonMember(JobActionOptions)),
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    ExecutionRoleArn: Schema_String,
    EndedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Error: Schema_optionalKey(optionalRestJsonMember(JobError)),
    InputOptions: JobInputOptions,
    JobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
    JobArn: Schema_String.check(Schema_isMaxCodePoints(1600), schemaPattern_4),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    OutputOptions: JobOutputOptions,
    Status: JobStatus,
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ListJobsResponseEntry" }),
);

export type ListJobsResponseEntry = typeof ListJobsResponseEntry.Type;

export const DeviceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    SampleTime: Schema_String.annotate({ format: "date-time" }),
    Position: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    Accuracy: Schema_optionalKey(optionalRestJsonMember(PositionalAccuracy)),
    Ipv4Address: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    WiFiAccessPoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WiFiAccessPoint)),
    ),
    CellSignals: Schema_optionalKey(optionalRestJsonMember(CellSignals)),
  }).annotate({ identifier: "DeviceState" }),
);

export type DeviceState = typeof DeviceState.Type;

export const ListJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entries: Schema_Array(ListJobsResponseEntry),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60000),
        ),
      ),
    ),
  }),
);

export type ListJobsResponseContent = typeof ListJobsResponseContent.Type;

export const VerifyDevicePositionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrackerName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      DeviceState: DeviceState,
      DistanceUnit: Schema_optionalKey(optionalRestJsonMember(DistanceUnit)),
    }),
);

export type VerifyDevicePositionRequest =
  typeof VerifyDevicePositionRequest.Type;

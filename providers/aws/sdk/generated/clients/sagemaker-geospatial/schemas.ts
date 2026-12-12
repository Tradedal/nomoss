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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]{0,12}:sagemaker-geospatial:[a-z0-9-]{1,25}:[0-9]{12}:earth-observation-job\\/[a-z0-9]{12,}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]{0,12}:sagemaker-geospatial:[a-z0-9-]{1,25}:[0-9]{12}:vector-enrichment-job\\/[a-z0-9]{12,}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-z-]*):iam::([0-9]{12}):role\\/[a-zA-Z0-9+=,.@_/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]{0,12}:sagemaker-geospatial:[a-z0-9-]{1,25}:[0-9]{12}:raster-data-collection\\/(public|premium|user)\\/[a-z0-9]{12,}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s3:\\/\\/([^/]+)\\/?(.*)$", "u")),
);

export const DeleteEarthObservationJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(schemaPattern),
    }),
);

export type DeleteEarthObservationJobInput =
  typeof DeleteEarthObservationJobInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = ConflictException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = ConflictException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = ConflictException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteVectorEnrichmentJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(schemaPattern_2),
    }),
);

export type DeleteVectorEnrichmentJobInput =
  typeof DeleteVectorEnrichmentJobInput.Type;

export const ServiceQuotaExceededException = ConflictException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const GetEarthObservationJobInput = DeleteEarthObservationJobInput;

export type GetEarthObservationJobInput =
  typeof GetEarthObservationJobInput.Type;

export const GetRasterDataCollectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(schemaPattern_4),
    }),
);

export type GetRasterDataCollectionInput =
  typeof GetRasterDataCollectionInput.Type;

export const GetTileOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BinaryFile: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
  }),
);

export type GetTileOutput = typeof GetTileOutput.Type;

export const GetVectorEnrichmentJobInput = DeleteVectorEnrichmentJobInput;

export type GetVectorEnrichmentJobInput =
  typeof GetVectorEnrichmentJobInput.Type;

export const ListRasterDataCollectionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(8192),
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

export type ListRasterDataCollectionsInput =
  typeof ListRasterDataCollectionsInput.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StopEarthObservationJobInput = DeleteEarthObservationJobInput;

export type StopEarthObservationJobInput =
  typeof StopEarthObservationJobInput.Type;

export const StopVectorEnrichmentJobInput = DeleteVectorEnrichmentJobInput;

export type StopVectorEnrichmentJobInput =
  typeof StopVectorEnrichmentJobInput.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    TagKeys: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const EarthObservationJobExportStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "EarthObservationJobExportStatus" }),
);

export type EarthObservationJobExportStatus =
  typeof EarthObservationJobExportStatus.Type;

export const VectorEnrichmentJobExportStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "VectorEnrichmentJobExportStatus" }),
);

export type VectorEnrichmentJobExportStatus =
  typeof VectorEnrichmentJobExportStatus.Type;

export const EarthObservationJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EarthObservationJobStatus" }),
);

export type EarthObservationJobStatus = typeof EarthObservationJobStatus.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const DataCollectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataCollectionType" }),
);

export type DataCollectionType = typeof DataCollectionType.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Type: Schema_String,
    Minimum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    Maximum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const TargetOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetOptions" }),
);

export type TargetOptions = typeof TargetOptions.Type;

export const OutputType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputType" }),
);

export type OutputType = typeof OutputType.Type;

export const VectorEnrichmentJobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VectorEnrichmentJobType" }),
);

export type VectorEnrichmentJobType = typeof VectorEnrichmentJobType.Type;

export const VectorEnrichmentJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VectorEnrichmentJobStatus" }),
);

export type VectorEnrichmentJobStatus = typeof VectorEnrichmentJobStatus.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const ExportS3DataInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Uri: Schema_String.check(schemaPattern_5),
    KmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "ExportS3DataInput" }),
);

export type ExportS3DataInput = typeof ExportS3DataInput.Type;

export const VectorEnrichmentJobS3Data = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Uri: Schema_String.check(schemaPattern_5),
    KmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "VectorEnrichmentJobS3Data" }),
);

export type VectorEnrichmentJobS3Data = typeof VectorEnrichmentJobS3Data.Type;

export const CloudMaskingConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "CloudMaskingConfigInput" }),
);

export type CloudMaskingConfigInput = typeof CloudMaskingConfigInput.Type;

export const LandCoverSegmentationConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "LandCoverSegmentationConfigInput" }),
  );

export type LandCoverSegmentationConfigInput =
  typeof LandCoverSegmentationConfigInput.Type;

export const EarthObservationJobErrorType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EarthObservationJobErrorType" }),
);

export type EarthObservationJobErrorType =
  typeof EarthObservationJobErrorType.Type;

export const VectorEnrichmentJobDocumentType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "VectorEnrichmentJobDocumentType" }),
);

export type VectorEnrichmentJobDocumentType =
  typeof VectorEnrichmentJobDocumentType.Type;

export const ReverseGeocodingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    YAttributeName: Schema_String,
    XAttributeName: Schema_String,
  }).annotate({ identifier: "ReverseGeocodingConfig" }),
);

export type ReverseGeocodingConfig = typeof ReverseGeocodingConfig.Type;

export const MapMatchingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdAttributeName: Schema_String,
    YAttributeName: Schema_String,
    XAttributeName: Schema_String,
    TimestampAttributeName: Schema_String,
  }).annotate({ identifier: "MapMatchingConfig" }),
);

export type MapMatchingConfig = typeof MapMatchingConfig.Type;

export const VectorEnrichmentJobErrorType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "VectorEnrichmentJobErrorType" }),
);

export type VectorEnrichmentJobErrorType =
  typeof VectorEnrichmentJobErrorType.Type;

export const VectorEnrichmentJobExportErrorType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "VectorEnrichmentJobExportErrorType",
    }),
  );

export type VectorEnrichmentJobExportErrorType =
  typeof VectorEnrichmentJobExportErrorType.Type;

export const TimeRangeFilterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TimeRangeFilterInput", format: "password" }),
);

export type TimeRangeFilterInput = typeof TimeRangeFilterInput.Type;

export const Geometry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_String,
    Coordinates: Schema_Array(
      Schema_Array(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ).check(Schema_isMinLength(4)),
    ).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "Geometry" }),
);

export type Geometry = typeof Geometry.Type;

export const Properties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EoCloudCover: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    ViewOffNadir: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    ViewSunAzimuth: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    ViewSunElevation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    Platform: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LandsatCloudCoverLand: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Properties" }),
);

export type Properties = typeof Properties.Type;

export const TimeRangeFilterOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_String.annotate({ format: "date-time" }),
    EndTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "TimeRangeFilterOutput", format: "password" }),
);

export type TimeRangeFilterOutput = typeof TimeRangeFilterOutput.Type;

export const AlgorithmNameResampling = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AlgorithmNameResampling" }),
);

export type AlgorithmNameResampling = typeof AlgorithmNameResampling.Type;

export const GroupBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupBy" }),
);

export type GroupBy = typeof GroupBy.Type;

export const TemporalStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TemporalStatistics" }),
);

export type TemporalStatistics = typeof TemporalStatistics.Type;

export const AlgorithmNameCloudRemoval = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AlgorithmNameCloudRemoval" }),
);

export type AlgorithmNameCloudRemoval = typeof AlgorithmNameCloudRemoval.Type;

export const ZonalStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ZonalStatistics" }),
);

export type ZonalStatistics = typeof ZonalStatistics.Type;

export const AlgorithmNameGeoMosaic = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AlgorithmNameGeoMosaic" }),
);

export type AlgorithmNameGeoMosaic = typeof AlgorithmNameGeoMosaic.Type;

export const ExportErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportErrorType" }),
);

export type ExportErrorType = typeof ExportErrorType.Type;

export const LogicalOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogicalOperator" }),
);

export type LogicalOperator = typeof LogicalOperator.Type;

export const AssetValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Href: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssetValue" }),
);

export type AssetValue = typeof AssetValue.Type;

export const PredefinedResolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PredefinedResolution" }),
);

export type PredefinedResolution = typeof PredefinedResolution.Type;

export const PolygonGeometryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Coordinates: Schema_Array(
      Schema_Array(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ).check(Schema_isMinLength(4)),
    ).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "PolygonGeometryInput" }),
);

export type PolygonGeometryInput = typeof PolygonGeometryInput.Type;

export const MultiPolygonGeometryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Coordinates: Schema_Array(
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
  }).annotate({ identifier: "MultiPolygonGeometryInput" }),
);

export type MultiPolygonGeometryInput = typeof MultiPolygonGeometryInput.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Unit" }),
);

export type Unit = typeof Unit.Type;

export const EoCloudCoverInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LowerBound: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
    UpperBound: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "EoCloudCoverInput" }),
);

export type EoCloudCoverInput = typeof EoCloudCoverInput.Type;

export const ViewOffNadirInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LowerBound: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
    UpperBound: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ViewOffNadirInput" }),
);

export type ViewOffNadirInput = typeof ViewOffNadirInput.Type;

export const ViewSunAzimuthInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LowerBound: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
    UpperBound: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ViewSunAzimuthInput" }),
);

export type ViewSunAzimuthInput = typeof ViewSunAzimuthInput.Type;

export const ViewSunElevationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LowerBound: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
    UpperBound: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ViewSunElevationInput" }),
);

export type ViewSunElevationInput = typeof ViewSunElevationInput.Type;

export const LandsatCloudCoverLandInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LowerBound: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
    UpperBound: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "LandsatCloudCoverLandInput" }),
);

export type LandsatCloudCoverLandInput = typeof LandsatCloudCoverLandInput.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof ComparisonOperator.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListEarthObservationJobOutputConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String,
      Name: Schema_String,
      CreationTime: Schema_String.annotate({ format: "date-time" }),
      DurationInSeconds: Schema_Number.check(Schema_isFinite()),
      Status: EarthObservationJobStatus,
      OperationType: Schema_String,
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "ListEarthObservationJobOutputConfig" }),
  );

export type ListEarthObservationJobOutputConfig =
  typeof ListEarthObservationJobOutputConfig.Type;

export const GetRasterDataCollectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String,
      Arn: Schema_String.check(schemaPattern_4),
      Type: DataCollectionType,
      Description: Schema_String,
      DescriptionPageUrl: Schema_String,
      SupportedFilters: Schema_Array(Filter),
      ImageSourceBands: Schema_Array(Schema_String),
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type GetRasterDataCollectionResponseContent =
  typeof GetRasterDataCollectionResponseContent.Type;

export const RasterDataCollectionMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String,
      Arn: Schema_String.check(schemaPattern_4),
      Type: DataCollectionType,
      Description: Schema_String,
      DescriptionPageUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      SupportedFilters: Schema_Array(Filter),
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "RasterDataCollectionMetadata" }),
);

export type RasterDataCollectionMetadata =
  typeof RasterDataCollectionMetadata.Type;

export const GetTileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    x: Schema_Number.check(Schema_isFinite()),
    y: Schema_Number.check(Schema_isFinite()),
    z: Schema_Number.check(Schema_isFinite()),
    ImageAssets: Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    Target: TargetOptions,
    Arn: Schema_String.check(schemaPattern),
    ImageMask: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    OutputFormat: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TimeRangeFilter: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PropertyFilters: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OutputDataType: Schema_optionalKey(optionalRestJsonMember(OutputType)),
    ExecutionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type GetTileInput = typeof GetTileInput.Type;

export const OutputBand = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BandName: Schema_String,
    OutputDataType: OutputType,
  }).annotate({ identifier: "OutputBand" }),
);

export type OutputBand = typeof OutputBand.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Equation: Schema_String,
    OutputType: Schema_optionalKey(optionalRestJsonMember(OutputType)),
  }).annotate({ identifier: "Operation" }),
);

export type Operation = typeof Operation.Type;

export const ListVectorEnrichmentJobOutputConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String.check(schemaPattern_2),
      Name: Schema_String,
      Type: VectorEnrichmentJobType,
      CreationTime: Schema_String.annotate({ format: "date-time" }),
      DurationInSeconds: Schema_Number.check(Schema_isFinite()),
      Status: VectorEnrichmentJobStatus,
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "ListVectorEnrichmentJobOutputConfig" }),
  );

export type ListVectorEnrichmentJobOutputConfig =
  typeof ListVectorEnrichmentJobOutputConfig.Type;

export const ListEarthObservationJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StatusEquals: Schema_optionalKey(
        optionalRestJsonMember(EarthObservationJobStatus),
      ),
      SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
      SortBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(8192),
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

export type ListEarthObservationJobInput =
  typeof ListEarthObservationJobInput.Type;

export const ListVectorEnrichmentJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StatusEquals: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
      SortBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(8192),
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

export type ListVectorEnrichmentJobInput =
  typeof ListVectorEnrichmentJobInput.Type;

export const OutputConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Data: ExportS3DataInput,
  }).annotate({ identifier: "OutputConfigInput" }),
);

export type OutputConfigInput = typeof OutputConfigInput.Type;

export const ExportVectorEnrichmentJobOutputConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3Data: VectorEnrichmentJobS3Data,
    }).annotate({ identifier: "ExportVectorEnrichmentJobOutputConfig" }),
  );

export type ExportVectorEnrichmentJobOutputConfig =
  typeof ExportVectorEnrichmentJobOutputConfig.Type;

export const VectorEnrichmentJobDataSourceConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          S3Data: VectorEnrichmentJobS3Data,
        }).annotate({ title: "S3Data" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "VectorEnrichmentJobDataSourceConfigInput" }),
  );

export type VectorEnrichmentJobDataSourceConfigInput =
  typeof VectorEnrichmentJobDataSourceConfigInput.Type;

export const EarthObservationJobErrorDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Type: Schema_optionalKey(
        optionalRestJsonMember(EarthObservationJobErrorType),
      ),
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "EarthObservationJobErrorDetails" }),
);

export type EarthObservationJobErrorDetails =
  typeof EarthObservationJobErrorDetails.Type;

export const VectorEnrichmentJobConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        ReverseGeocodingConfig: ReverseGeocodingConfig,
      }).annotate({ title: "ReverseGeocodingConfig" }),
      Schema_Struct({
        MapMatchingConfig: MapMatchingConfig,
      }).annotate({ title: "MapMatchingConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "VectorEnrichmentJobConfig" }),
);

export type VectorEnrichmentJobConfig = typeof VectorEnrichmentJobConfig.Type;

export const VectorEnrichmentJobErrorDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ErrorType: Schema_optionalKey(
        optionalRestJsonMember(VectorEnrichmentJobErrorType),
      ),
      ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "VectorEnrichmentJobErrorDetails" }),
);

export type VectorEnrichmentJobErrorDetails =
  typeof VectorEnrichmentJobErrorDetails.Type;

export const VectorEnrichmentJobExportErrorDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(
        optionalRestJsonMember(VectorEnrichmentJobExportErrorType),
      ),
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "VectorEnrichmentJobExportErrorDetails" }),
  );

export type VectorEnrichmentJobExportErrorDetails =
  typeof VectorEnrichmentJobExportErrorDetails.Type;

export const TemporalStatisticsConfigInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GroupBy: Schema_optionalKey(optionalRestJsonMember(GroupBy)),
      Statistics: Schema_Array(TemporalStatistics).check(Schema_isMinLength(1)),
      TargetBands: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(Schema_isMinLength(1)),
        ),
      ),
    }).annotate({ identifier: "TemporalStatisticsConfigInput" }),
);

export type TemporalStatisticsConfigInput =
  typeof TemporalStatisticsConfigInput.Type;

export const CloudRemovalConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AlgorithmName: Schema_optionalKey(
      optionalRestJsonMember(AlgorithmNameCloudRemoval),
    ),
    InterpolationValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    TargetBands: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "CloudRemovalConfigInput" }),
);

export type CloudRemovalConfigInput = typeof CloudRemovalConfigInput.Type;

export const ZonalStatisticsConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ZoneS3Path: Schema_String.check(schemaPattern_5),
    Statistics: Schema_Array(ZonalStatistics).check(Schema_isMinLength(1)),
    TargetBands: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(Schema_isMinLength(1)),
      ),
    ),
    ZoneS3PathKmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "ZonalStatisticsConfigInput" }),
);

export type ZonalStatisticsConfigInput = typeof ZonalStatisticsConfigInput.Type;

export const GeoMosaicConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AlgorithmName: Schema_optionalKey(
      optionalRestJsonMember(AlgorithmNameGeoMosaic),
    ),
    TargetBands: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "GeoMosaicConfigInput" }),
);

export type GeoMosaicConfigInput = typeof GeoMosaicConfigInput.Type;

export const ExportErrorDetailsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(ExportErrorType)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ExportErrorDetailsOutput" }),
);

export type ExportErrorDetailsOutput = typeof ExportErrorDetailsOutput.Type;

export const AssetsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AssetValue).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AssetsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AssetsMap = typeof AssetsMap.Type;

export const AreaOfInterestGeometry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        PolygonGeometry: PolygonGeometryInput,
      }).annotate({ title: "PolygonGeometry" }),
      Schema_Struct({
        MultiPolygonGeometry: MultiPolygonGeometryInput,
      }).annotate({ title: "MultiPolygonGeometry" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AreaOfInterestGeometry" }),
);

export type AreaOfInterestGeometry = typeof AreaOfInterestGeometry.Type;

export const UserDefined = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    Unit: Unit,
  }).annotate({ identifier: "UserDefined" }),
);

export type UserDefined = typeof UserDefined.Type;

export const PlatformInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_String,
    ComparisonOperator: Schema_optionalKey(
      optionalRestJsonMember(ComparisonOperator),
    ),
  }).annotate({ identifier: "PlatformInput" }),
);

export type PlatformInput = typeof PlatformInput.Type;

export const ListEarthObservationJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EarthObservationJobSummaries: Schema_Array(
        ListEarthObservationJobOutputConfig,
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(8192),
          ),
        ),
      ),
    }),
  );

export type ListEarthObservationJobsResponseContent =
  typeof ListEarthObservationJobsResponseContent.Type;

export const ListRasterDataCollectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RasterDataCollectionSummaries: Schema_Array(RasterDataCollectionMetadata),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(8192),
          ),
        ),
      ),
    }),
  );

export type ListRasterDataCollectionsResponseContent =
  typeof ListRasterDataCollectionsResponseContent.Type;

export const CustomIndicesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Operations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Operation).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "CustomIndicesInput" }),
);

export type CustomIndicesInput = typeof CustomIndicesInput.Type;

export const ListVectorEnrichmentJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VectorEnrichmentJobSummaries: Schema_Array(
        ListVectorEnrichmentJobOutputConfig,
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(8192),
          ),
        ),
      ),
    }),
  );

export type ListVectorEnrichmentJobsResponseContent =
  typeof ListVectorEnrichmentJobsResponseContent.Type;

export const ExportEarthObservationJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(schemaPattern),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      ExecutionRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      OutputConfig: OutputConfigInput,
      ExportSourceImages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type ExportEarthObservationJobInput =
  typeof ExportEarthObservationJobInput.Type;

export const ExportEarthObservationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String.check(schemaPattern),
      CreationTime: Schema_String.annotate({ format: "date-time" }),
      ExportStatus: EarthObservationJobExportStatus,
      ExecutionRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      OutputConfig: OutputConfigInput,
      ExportSourceImages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type ExportEarthObservationJobResponseContent =
  typeof ExportEarthObservationJobResponseContent.Type;

export const ExportVectorEnrichmentJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(schemaPattern_2),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      ExecutionRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      OutputConfig: ExportVectorEnrichmentJobOutputConfig,
    }),
);

export type ExportVectorEnrichmentJobInput =
  typeof ExportVectorEnrichmentJobInput.Type;

export const ExportVectorEnrichmentJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String.check(schemaPattern_2),
      CreationTime: Schema_String.annotate({ format: "date-time" }),
      ExecutionRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      ExportStatus: VectorEnrichmentJobExportStatus,
      OutputConfig: ExportVectorEnrichmentJobOutputConfig,
    }),
  );

export type ExportVectorEnrichmentJobResponseContent =
  typeof ExportVectorEnrichmentJobResponseContent.Type;

export const VectorEnrichmentJobInputConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DocumentType: VectorEnrichmentJobDocumentType,
      DataSourceConfig: VectorEnrichmentJobDataSourceConfigInput,
    }).annotate({ identifier: "VectorEnrichmentJobInputConfig" }),
);

export type VectorEnrichmentJobInputConfig =
  typeof VectorEnrichmentJobInputConfig.Type;

export const ExportErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportResults: Schema_optionalKey(
      optionalRestJsonMember(ExportErrorDetailsOutput),
    ),
    ExportSourceImages: Schema_optionalKey(
      optionalRestJsonMember(ExportErrorDetailsOutput),
    ),
  }).annotate({ identifier: "ExportErrorDetails" }),
);

export type ExportErrorDetails = typeof ExportErrorDetails.Type;

export const ItemSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String,
    Geometry: Geometry,
    Assets: Schema_optionalKey(optionalRestJsonMember(AssetsMap)),
    DateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Properties: Schema_optionalKey(optionalRestJsonMember(Properties)),
  }).annotate({ identifier: "ItemSource" }),
);

export type ItemSource = typeof ItemSource.Type;

export const AreaOfInterest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        AreaOfInterestGeometry: AreaOfInterestGeometry,
      }).annotate({ title: "AreaOfInterestGeometry" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AreaOfInterest" }),
);

export type AreaOfInterest = typeof AreaOfInterest.Type;

export const OutputResolutionResamplingInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UserDefined: UserDefined,
    }).annotate({ identifier: "OutputResolutionResamplingInput" }),
);

export type OutputResolutionResamplingInput =
  typeof OutputResolutionResamplingInput.Type;

export const OutputResolutionStackInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Predefined: Schema_optionalKey(
      optionalRestJsonMember(PredefinedResolution),
    ),
    UserDefined: Schema_optionalKey(optionalRestJsonMember(UserDefined)),
  }).annotate({ identifier: "OutputResolutionStackInput" }),
);

export type OutputResolutionStackInput = typeof OutputResolutionStackInput.Type;

export const Property = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        EoCloudCover: EoCloudCoverInput,
      }).annotate({ title: "EoCloudCover" }),
      Schema_Struct({
        ViewOffNadir: ViewOffNadirInput,
      }).annotate({ title: "ViewOffNadir" }),
      Schema_Struct({
        ViewSunAzimuth: ViewSunAzimuthInput,
      }).annotate({ title: "ViewSunAzimuth" }),
      Schema_Struct({
        ViewSunElevation: ViewSunElevationInput,
      }).annotate({ title: "ViewSunElevation" }),
      Schema_Struct({
        Platform: PlatformInput,
      }).annotate({ title: "Platform" }),
      Schema_Struct({
        LandsatCloudCoverLand: LandsatCloudCoverLandInput,
      }).annotate({ title: "LandsatCloudCoverLand" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Property" }),
);

export type Property = typeof Property.Type;

export const BandMathConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PredefinedIndices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(Schema_isMinLength(1)),
      ),
    ),
    CustomIndices: Schema_optionalKey(
      optionalRestJsonMember(CustomIndicesInput),
    ),
  }).annotate({ identifier: "BandMathConfigInput" }),
);

export type BandMathConfigInput = typeof BandMathConfigInput.Type;

export const GetVectorEnrichmentJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String,
      Type: VectorEnrichmentJobType,
      Name: Schema_String,
      CreationTime: Schema_String.annotate({ format: "date-time" }),
      DurationInSeconds: Schema_Number.check(Schema_isFinite()),
      Status: VectorEnrichmentJobStatus,
      KmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      InputConfig: VectorEnrichmentJobInputConfig,
      JobConfig: VectorEnrichmentJobConfig,
      ExecutionRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      ErrorDetails: Schema_optionalKey(
        optionalRestJsonMember(VectorEnrichmentJobErrorDetails),
      ),
      ExportStatus: Schema_optionalKey(
        optionalRestJsonMember(VectorEnrichmentJobExportStatus),
      ),
      ExportErrorDetails: Schema_optionalKey(
        optionalRestJsonMember(VectorEnrichmentJobExportErrorDetails),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type GetVectorEnrichmentJobResponseContent =
  typeof GetVectorEnrichmentJobResponseContent.Type;

export const StartVectorEnrichmentJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(Schema_isMaxCodePoints(200)),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      KmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      InputConfig: VectorEnrichmentJobInputConfig,
      JobConfig: VectorEnrichmentJobConfig,
      ExecutionRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type StartVectorEnrichmentJobInput =
  typeof StartVectorEnrichmentJobInput.Type;

export const StartVectorEnrichmentJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String,
      Arn: Schema_String.check(schemaPattern_2),
      Type: VectorEnrichmentJobType,
      CreationTime: Schema_String.annotate({ format: "date-time" }),
      DurationInSeconds: Schema_Number.check(Schema_isFinite()),
      Status: VectorEnrichmentJobStatus,
      KmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      InputConfig: VectorEnrichmentJobInputConfig,
      JobConfig: VectorEnrichmentJobConfig,
      ExecutionRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type StartVectorEnrichmentJobResponseContent =
  typeof StartVectorEnrichmentJobResponseContent.Type;

export const SearchRasterDataCollectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApproximateResultCount: Schema_Number.check(Schema_isFinite()),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(8192),
          ),
        ),
      ),
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ItemSource)),
      ),
    }),
  );

export type SearchRasterDataCollectionResponseContent =
  typeof SearchRasterDataCollectionResponseContent.Type;

export const ResamplingConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutputResolution: OutputResolutionResamplingInput,
    AlgorithmName: Schema_optionalKey(
      optionalRestJsonMember(AlgorithmNameResampling),
    ),
    TargetBands: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "ResamplingConfigInput" }),
);

export type ResamplingConfigInput = typeof ResamplingConfigInput.Type;

export const StackConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutputResolution: Schema_optionalKey(
      optionalRestJsonMember(OutputResolutionStackInput),
    ),
    TargetBands: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "StackConfigInput" }),
);

export type StackConfigInput = typeof StackConfigInput.Type;

export const PropertyFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Property: Property,
  }).annotate({ identifier: "PropertyFilter" }),
);

export type PropertyFilter = typeof PropertyFilter.Type;

export const JobConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        BandMathConfig: BandMathConfigInput,
      }).annotate({ title: "BandMathConfig" }),
      Schema_Struct({
        ResamplingConfig: ResamplingConfigInput,
      }).annotate({ title: "ResamplingConfig" }),
      Schema_Struct({
        TemporalStatisticsConfig: TemporalStatisticsConfigInput,
      }).annotate({ title: "TemporalStatisticsConfig" }),
      Schema_Struct({
        CloudRemovalConfig: CloudRemovalConfigInput,
      }).annotate({ title: "CloudRemovalConfig" }),
      Schema_Struct({
        ZonalStatisticsConfig: ZonalStatisticsConfigInput,
      }).annotate({ title: "ZonalStatisticsConfig" }),
      Schema_Struct({
        GeoMosaicConfig: GeoMosaicConfigInput,
      }).annotate({ title: "GeoMosaicConfig" }),
      Schema_Struct({
        StackConfig: StackConfigInput,
      }).annotate({ title: "StackConfig" }),
      Schema_Struct({
        CloudMaskingConfig: CloudMaskingConfigInput,
      }).annotate({ title: "CloudMaskingConfig" }),
      Schema_Struct({
        LandCoverSegmentationConfig: LandCoverSegmentationConfigInput,
      }).annotate({ title: "LandCoverSegmentationConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "JobConfigInput" }),
);

export type JobConfigInput = typeof JobConfigInput.Type;

export const PropertyFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Properties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PropertyFilter)),
    ),
    LogicalOperator: Schema_optionalKey(
      optionalRestJsonMember(LogicalOperator),
    ),
  }).annotate({ identifier: "PropertyFilters" }),
);

export type PropertyFilters = typeof PropertyFilters.Type;

export const RasterDataCollectionQueryWithBandFilterInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TimeRangeFilter: TimeRangeFilterInput,
      AreaOfInterest: Schema_optionalKey(
        optionalRestJsonMember(AreaOfInterest),
      ),
      PropertyFilters: Schema_optionalKey(
        optionalRestJsonMember(PropertyFilters),
      ),
      BandFilter: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(Schema_isMinLength(1)),
        ),
      ),
    }).annotate({ identifier: "RasterDataCollectionQueryWithBandFilterInput" }),
  );

export type RasterDataCollectionQueryWithBandFilterInput =
  typeof RasterDataCollectionQueryWithBandFilterInput.Type;

export const RasterDataCollectionQueryOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RasterDataCollectionArn: Schema_String.check(schemaPattern_4),
      RasterDataCollectionName: Schema_String,
      TimeRangeFilter: TimeRangeFilterOutput,
      AreaOfInterest: Schema_optionalKey(
        optionalRestJsonMember(AreaOfInterest),
      ),
      PropertyFilters: Schema_optionalKey(
        optionalRestJsonMember(PropertyFilters),
      ),
    }).annotate({ identifier: "RasterDataCollectionQueryOutput" }),
);

export type RasterDataCollectionQueryOutput =
  typeof RasterDataCollectionQueryOutput.Type;

export const RasterDataCollectionQueryInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RasterDataCollectionArn: Schema_String.check(schemaPattern_4),
      TimeRangeFilter: TimeRangeFilterInput,
      AreaOfInterest: Schema_optionalKey(
        optionalRestJsonMember(AreaOfInterest),
      ),
      PropertyFilters: Schema_optionalKey(
        optionalRestJsonMember(PropertyFilters),
      ),
    }).annotate({ identifier: "RasterDataCollectionQueryInput" }),
);

export type RasterDataCollectionQueryInput =
  typeof RasterDataCollectionQueryInput.Type;

export const SearchRasterDataCollectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(schemaPattern_4),
      RasterDataCollectionQuery: RasterDataCollectionQueryWithBandFilterInput,
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(8192),
          ),
        ),
      ),
    }),
);

export type SearchRasterDataCollectionInput =
  typeof SearchRasterDataCollectionInput.Type;

export const InputConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PreviousEarthObservationJobArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    RasterDataCollectionQuery: Schema_optionalKey(
      optionalRestJsonMember(RasterDataCollectionQueryOutput),
    ),
  }).annotate({ identifier: "InputConfigOutput" }),
);

export type InputConfigOutput = typeof InputConfigOutput.Type;

export const InputConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PreviousEarthObservationJobArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    RasterDataCollectionQuery: Schema_optionalKey(
      optionalRestJsonMember(RasterDataCollectionQueryInput),
    ),
  }).annotate({ identifier: "InputConfigInput" }),
);

export type InputConfigInput = typeof InputConfigInput.Type;

export const GetEarthObservationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String,
      Name: Schema_String,
      CreationTime: Schema_String.annotate({ format: "date-time" }),
      DurationInSeconds: Schema_Number.check(Schema_isFinite()),
      Status: EarthObservationJobStatus,
      KmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      InputConfig: InputConfigOutput,
      JobConfig: JobConfigInput,
      OutputBands: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(OutputBand)),
      ),
      ExecutionRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      ErrorDetails: Schema_optionalKey(
        optionalRestJsonMember(EarthObservationJobErrorDetails),
      ),
      ExportStatus: Schema_optionalKey(
        optionalRestJsonMember(EarthObservationJobExportStatus),
      ),
      ExportErrorDetails: Schema_optionalKey(
        optionalRestJsonMember(ExportErrorDetails),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type GetEarthObservationJobResponseContent =
  typeof GetEarthObservationJobResponseContent.Type;

export const StartEarthObservationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String,
      Arn: Schema_String,
      CreationTime: Schema_String.annotate({ format: "date-time" }),
      DurationInSeconds: Schema_Number.check(Schema_isFinite()),
      Status: EarthObservationJobStatus,
      KmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      InputConfig: Schema_optionalKey(
        optionalRestJsonMember(InputConfigOutput),
      ),
      JobConfig: JobConfigInput,
      ExecutionRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type StartEarthObservationJobResponseContent =
  typeof StartEarthObservationJobResponseContent.Type;

export const StartEarthObservationJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(Schema_isMaxCodePoints(200)),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      KmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      InputConfig: InputConfigInput,
      JobConfig: JobConfigInput,
      ExecutionRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type StartEarthObservationJobInput =
  typeof StartEarthObservationJobInput.Type;

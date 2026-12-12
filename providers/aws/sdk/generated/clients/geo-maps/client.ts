import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobBody } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { encodeToWithHeaders as HttpApiSchema_encodeToWithHeaders } from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  toCodecStringTree as FxSchema_toCodecStringTree,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
  renameKeys as FxStruct_renameKeys,
} from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  GetGlyphsRequest as Schemas_GetGlyphsRequest,
  GetGlyphsResponse as Schemas_GetGlyphsResponse,
  GetSpritesRequest as Schemas_GetSpritesRequest,
  GetSpritesResponse as Schemas_GetSpritesResponse,
  GetStaticMapRequest as Schemas_GetStaticMapRequest,
  GetStaticMapResponse as Schemas_GetStaticMapResponse,
  GetStyleDescriptorRequest as Schemas_GetStyleDescriptorRequest,
  GetStyleDescriptorResponse as Schemas_GetStyleDescriptorResponse,
  GetTileRequest as Schemas_GetTileRequest,
  GetTileResponse as Schemas_GetTileResponse,
  InternalServerException as Schemas_InternalServerException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const geoMapsService: AwsServiceDefinition = {
  service: "com.amazonaws.geomaps#MapsService",
  version: "2020-11-19",
  protocol: "restJson1",
  signingName: "geo-maps",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://maps.geo.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo-maps.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo-maps.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo-maps.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo-maps.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo-maps.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://maps.geo-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo-maps-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo-maps-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo-maps-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo-maps-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo-maps-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://maps.geo.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo-maps.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo-maps.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo-maps.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo-maps.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo-maps.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://maps.geo-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo-maps-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo-maps-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo-maps-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo-maps-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo-maps-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const geoMapsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const geoMapsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const geoMapsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const geoMapsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const geoMapsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const getGlyphsOperation = () =>
  ({
    name: "GetGlyphs",
    method: "GET",
    path: "/v2/glyphs/:FontStack/:FontUnicodeRange",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGlyphsRequest.mapFields(
        FxStruct_pick(["FontStack", "FontUnicodeRange"]),
      ),
    },
    input: Schemas_GetGlyphsRequest,
    output: Schemas_GetGlyphsResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Blob", "application/octet-stream"),
          headers: {
            "content-type": FxSchema_toCodecStringTree(
              Schemas_GetGlyphsResponse.fields.ContentType,
            ),
            "cache-control": FxSchema_toCodecStringTree(
              Schemas_GetGlyphsResponse.fields.CacheControl,
            ),
            etag: FxSchema_toCodecStringTree(
              Schemas_GetGlyphsResponse.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "content-type": "ContentType",
                "cache-control": "CacheControl",
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Blob"]),
            headers: FxStruct_renameKeys(value, {
              ContentType: "content-type",
              CacheControl: "cache-control",
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [],
  }) as const;

const getSpritesOperation = () =>
  ({
    name: "GetSprites",
    method: "GET",
    path: "/v2/styles/:Style/:ColorScheme/:Variant/sprites/:FileName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSpritesRequest.mapFields(
        FxStruct_pick(["Variant", "FileName", "ColorScheme", "Style"]),
      ),
    },
    input: Schemas_GetSpritesRequest,
    output: Schemas_GetSpritesResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Blob", "application/octet-stream"),
          headers: {
            "content-type": FxSchema_toCodecStringTree(
              Schemas_GetSpritesResponse.fields.ContentType,
            ),
            "cache-control": FxSchema_toCodecStringTree(
              Schemas_GetSpritesResponse.fields.CacheControl,
            ),
            etag: FxSchema_toCodecStringTree(
              Schemas_GetSpritesResponse.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "content-type": "ContentType",
                "cache-control": "CacheControl",
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Blob"]),
            headers: FxStruct_renameKeys(value, {
              ContentType: "content-type",
              CacheControl: "cache-control",
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [],
  }) as const;

const getStaticMapOperation = () =>
  ({
    name: "GetStaticMap",
    method: "GET",
    path: "/v2/static/:FileName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetStaticMapRequest.mapFields(
        FxStruct_pick(["FileName"]),
      ),
      query: Schemas_GetStaticMapRequest.mapFields(
        FxStruct_pick([
          "CompactOverlay",
          "Radius",
          "Center",
          "PointsOfInterests",
          "BoundedPositions",
          "ColorScheme",
          "CropLabels",
          "LabelSize",
          "ScaleBarUnit",
          "Language",
          "BoundingBox",
          "PoliticalView",
          "GeoJsonOverlay",
          "Padding",
          "Style",
          "Zoom",
          "Height",
          "Width",
          "Key",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          CompactOverlay: "compact-overlay",
          Radius: "radius",
          Center: "center",
          PointsOfInterests: "pois",
          BoundedPositions: "bounded-positions",
          ColorScheme: "color-scheme",
          CropLabels: "crop-labels",
          LabelSize: "label-size",
          ScaleBarUnit: "scale-unit",
          Language: "lang",
          BoundingBox: "bounding-box",
          PoliticalView: "political-view",
          GeoJsonOverlay: "geojson-overlay",
          Padding: "padding",
          Style: "style",
          Zoom: "zoom",
          Height: "height",
          Width: "width",
          Key: "key",
        }),
      ),
    },
    input: Schemas_GetStaticMapRequest,
    output: Schemas_GetStaticMapResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Blob", "application/octet-stream"),
          headers: {
            "content-type": FxSchema_toCodecStringTree(
              Schemas_GetStaticMapResponse.fields.ContentType,
            ),
            "cache-control": FxSchema_toCodecStringTree(
              Schemas_GetStaticMapResponse.fields.CacheControl,
            ),
            etag: FxSchema_toCodecStringTree(
              Schemas_GetStaticMapResponse.fields.ETag,
            ),
            "x-amz-geo-pricing-bucket": FxSchema_toCodecStringTree(
              Schemas_GetStaticMapResponse.fields.PricingBucket,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "content-type": "ContentType",
                "cache-control": "CacheControl",
                etag: "ETag",
                "x-amz-geo-pricing-bucket": "PricingBucket",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Blob"]),
            headers: FxStruct_renameKeys(value, {
              ContentType: "content-type",
              CacheControl: "cache-control",
              ETag: "etag",
              PricingBucket: "x-amz-geo-pricing-bucket",
            }),
          }),
        },
      ),
    ),
    errors: [
      geoMapsErrorAccessDeniedException,
      geoMapsErrorInternalServerException,
      geoMapsErrorThrottlingException,
      geoMapsErrorValidationException,
    ],
  }) as const;

const getStyleDescriptorOperation = () =>
  ({
    name: "GetStyleDescriptor",
    method: "GET",
    path: "/v2/styles/:Style/descriptor",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetStyleDescriptorRequest.mapFields(
        FxStruct_pick(["Style"]),
      ),
      query: Schemas_GetStyleDescriptorRequest.mapFields(
        FxStruct_pick([
          "Terrain",
          "ContourDensity",
          "Buildings",
          "Traffic",
          "ColorScheme",
          "PoliticalView",
          "PoiCategories",
          "PoiDensity",
          "Key",
          "TravelModes",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          Terrain: "terrain",
          ContourDensity: "contour-density",
          Buildings: "buildings",
          Traffic: "traffic",
          ColorScheme: "color-scheme",
          PoliticalView: "political-view",
          PoiCategories: "poi-categories",
          PoiDensity: "poi-density",
          Key: "key",
          TravelModes: "travel-modes",
        }),
      ),
    },
    input: Schemas_GetStyleDescriptorRequest,
    output: Schemas_GetStyleDescriptorResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Blob", "application/octet-stream"),
          headers: {
            "content-type": FxSchema_toCodecStringTree(
              Schemas_GetStyleDescriptorResponse.fields.ContentType,
            ),
            "cache-control": FxSchema_toCodecStringTree(
              Schemas_GetStyleDescriptorResponse.fields.CacheControl,
            ),
            etag: FxSchema_toCodecStringTree(
              Schemas_GetStyleDescriptorResponse.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "content-type": "ContentType",
                "cache-control": "CacheControl",
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Blob"]),
            headers: FxStruct_renameKeys(value, {
              ContentType: "content-type",
              CacheControl: "cache-control",
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [],
  }) as const;

const getTileOperation = () =>
  ({
    name: "GetTile",
    method: "GET",
    path: "/v2/tiles/:Tileset/:Z/:X/:Y",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTileRequest.mapFields(
        FxStruct_pick(["X", "Y", "Z", "Tileset"]),
      ),
      query: Schemas_GetTileRequest.mapFields(
        FxStruct_pick(["AdditionalFeatures", "Key"]),
      ).pipe(
        FxSchema_encodeKeys({
          AdditionalFeatures: "additional-features",
          Key: "key",
        }),
      ),
    },
    input: Schemas_GetTileRequest,
    output: Schemas_GetTileResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Blob", "application/octet-stream"),
          headers: {
            "content-type": FxSchema_toCodecStringTree(
              Schemas_GetTileResponse.fields.ContentType,
            ),
            "cache-control": FxSchema_toCodecStringTree(
              Schemas_GetTileResponse.fields.CacheControl,
            ),
            etag: FxSchema_toCodecStringTree(
              Schemas_GetTileResponse.fields.ETag,
            ),
            "x-amz-geo-pricing-bucket": FxSchema_toCodecStringTree(
              Schemas_GetTileResponse.fields.PricingBucket,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "content-type": "ContentType",
                "cache-control": "CacheControl",
                etag: "ETag",
                "x-amz-geo-pricing-bucket": "PricingBucket",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Blob"]),
            headers: FxStruct_renameKeys(value, {
              ContentType: "content-type",
              CacheControl: "cache-control",
              ETag: "etag",
              PricingBucket: "x-amz-geo-pricing-bucket",
            }),
          }),
        },
      ),
    ),
    errors: [
      geoMapsErrorAccessDeniedException,
      geoMapsErrorInternalServerException,
      geoMapsErrorResourceNotFoundException,
      geoMapsErrorThrottlingException,
      geoMapsErrorValidationException,
    ],
  }) as const;

/** GetGlyphs returns the map's glyphs. */
export const makeGetGlyphs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoMapsService)(getGlyphsOperation()),
  );

/** GetSprites returns the map's sprites. */
export const makeGetSprites = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoMapsService)(getSpritesOperation()),
  );

/** GetStaticMap provides high-quality static map images with customizable options. You can modify the map's appearance and overlay additional information. It's an ideal solution for applications requiring tailored static map snapshots. Not supported in ap-southeast-1 and ap-southeast-5 regions for GrabMaps customers. */
export const makeGetStaticMap = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoMapsService)(getStaticMapOperation()),
  );

/** GetStyleDescriptor returns information about the style. */
export const makeGetStyleDescriptor = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoMapsService)(getStyleDescriptorOperation()),
  );

/** GetTile returns a tile. Map tiles are used by clients to render a map. They're addressed using a grid arrangement with an X coordinate, Y coordinate, and Z (zoom) level. */
export const makeGetTile = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoMapsService)(getTileOperation()),
  );

/** The makeGeoMapsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGeoMapsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(geoMapsService);
    return {
      /** GetGlyphs returns the map's glyphs. */
      getGlyphs: bindOperation(getGlyphsOperation()),
      /** GetSprites returns the map's sprites. */
      getSprites: bindOperation(getSpritesOperation()),
      /** GetStaticMap provides high-quality static map images with customizable options. You can modify the map's appearance and overlay additional information. It's an ideal solution for applications requiring tailored static map snapshots. Not supported in ap-southeast-1 and ap-southeast-5 regions for GrabMaps customers. */
      getStaticMap: bindOperation(getStaticMapOperation()),
      /** GetStyleDescriptor returns information about the style. */
      getStyleDescriptor: bindOperation(getStyleDescriptorOperation()),
      /** GetTile returns a tile. Map tiles are used by clients to render a map. They're addressed using a grid arrangement with an X coordinate, Y coordinate, and Z (zoom) level. */
      getTile: bindOperation(getTileOperation()),
    };
  },
);

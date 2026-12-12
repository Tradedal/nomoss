import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AutocompleteRequest as Schemas_AutocompleteRequest,
  AutocompleteResponseContent as Schemas_AutocompleteResponseContent,
  GeocodeRequest as Schemas_GeocodeRequest,
  GeocodeResponseContent as Schemas_GeocodeResponseContent,
  GetPlaceRequest as Schemas_GetPlaceRequest,
  GetPlaceResponseContent as Schemas_GetPlaceResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ReverseGeocodeRequest as Schemas_ReverseGeocodeRequest,
  ReverseGeocodeResponseContent as Schemas_ReverseGeocodeResponseContent,
  SearchNearbyRequest as Schemas_SearchNearbyRequest,
  SearchNearbyResponseContent as Schemas_SearchNearbyResponseContent,
  SearchTextRequest as Schemas_SearchTextRequest,
  SearchTextResponseContent as Schemas_SearchTextResponseContent,
  SuggestRequest as Schemas_SuggestRequest,
  SuggestResponseContent as Schemas_SuggestResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const geoPlacesService: AwsServiceDefinition = {
  service: "com.amazonaws.geoplaces#PlacesService",
  version: "2020-11-19",
  protocol: "restJson1",
  signingName: "geo-places",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://places.geo.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo-places.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo-places.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo-places.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo-places.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo-places.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://places.geo-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo-places-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo-places-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo-places-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo-places-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo-places-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://places.geo.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo-places.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo-places.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo-places.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo-places.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo-places.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://places.geo-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://geo-places-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://geo-places-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://geo-places-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://geo-places-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://geo-places-fips.{region}.api.amazonwebservices.eu",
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

const geoPlacesErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const geoPlacesErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const geoPlacesErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const geoPlacesErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const autocompleteOperation = () =>
  ({
    name: "Autocomplete",
    method: "POST",
    path: "/v2/autocomplete",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_AutocompleteRequest.mapFields(FxStruct_pick(["Key"])).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_AutocompleteRequest.mapFields(
        FxStruct_pick([
          "PostalCodeMode",
          "IntendedUse",
          "AdditionalFeatures",
          "Language",
          "Filter",
          "MaxResults",
          "PoliticalView",
          "QueryText",
          "BiasPosition",
        ]),
      ),
    },
    input: Schemas_AutocompleteRequest,
    output: Schemas_AutocompleteResponseContent,
    errors: [
      geoPlacesErrorAccessDeniedException,
      geoPlacesErrorInternalServerException,
      geoPlacesErrorThrottlingException,
      geoPlacesErrorValidationException,
    ],
  }) as const;

const geocodeOperation = () =>
  ({
    name: "Geocode",
    method: "POST",
    path: "/v2/geocode",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GeocodeRequest.mapFields(FxStruct_pick(["Key"])).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_GeocodeRequest.mapFields(
        FxStruct_pick([
          "PostalCodeMode",
          "AdditionalFeatures",
          "MaxResults",
          "AddressNamesMode",
          "QueryText",
          "AddressTranslations",
          "QueryComponents",
          "IntendedUse",
          "Language",
          "Filter",
          "PoliticalView",
          "BiasPosition",
        ]),
      ),
    },
    input: Schemas_GeocodeRequest,
    output: Schemas_GeocodeResponseContent,
    errors: [
      geoPlacesErrorAccessDeniedException,
      geoPlacesErrorInternalServerException,
      geoPlacesErrorThrottlingException,
      geoPlacesErrorValidationException,
    ],
  }) as const;

const getPlaceOperation = () =>
  ({
    name: "GetPlace",
    method: "GET",
    path: "/v2/place/:PlaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPlaceRequest.mapFields(FxStruct_pick(["PlaceId"])),
      query: Schemas_GetPlaceRequest.mapFields(
        FxStruct_pick([
          "IntendedUse",
          "AdditionalFeatures",
          "Language",
          "AddressNamesMode",
          "PoliticalView",
          "Key",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          IntendedUse: "intended-use",
          AdditionalFeatures: "additional-features",
          Language: "language",
          AddressNamesMode: "address-names-mode",
          PoliticalView: "political-view",
          Key: "key",
        }),
      ),
    },
    input: Schemas_GetPlaceRequest,
    output: Schemas_GetPlaceResponseContent,
    errors: [
      geoPlacesErrorAccessDeniedException,
      geoPlacesErrorInternalServerException,
      geoPlacesErrorThrottlingException,
      geoPlacesErrorValidationException,
    ],
  }) as const;

const reverseGeocodeOperation = () =>
  ({
    name: "ReverseGeocode",
    method: "POST",
    path: "/v2/reverse-geocode",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ReverseGeocodeRequest.mapFields(
        FxStruct_pick(["Key"]),
      ).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_ReverseGeocodeRequest.mapFields(
        FxStruct_pick([
          "QueryRadius",
          "IntendedUse",
          "Heading",
          "AdditionalFeatures",
          "Language",
          "Filter",
          "MaxResults",
          "AddressNamesMode",
          "QueryPosition",
          "PoliticalView",
        ]),
      ),
    },
    input: Schemas_ReverseGeocodeRequest,
    output: Schemas_ReverseGeocodeResponseContent,
    errors: [
      geoPlacesErrorAccessDeniedException,
      geoPlacesErrorInternalServerException,
      geoPlacesErrorThrottlingException,
      geoPlacesErrorValidationException,
    ],
  }) as const;

const searchNearbyOperation = () =>
  ({
    name: "SearchNearby",
    method: "POST",
    path: "/v2/search-nearby",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_SearchNearbyRequest.mapFields(FxStruct_pick(["Key"])).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_SearchNearbyRequest.mapFields(
        FxStruct_pick([
          "QueryRadius",
          "IntendedUse",
          "AdditionalFeatures",
          "Language",
          "NextToken",
          "Filter",
          "MaxResults",
          "QueryPosition",
          "PoliticalView",
        ]),
      ),
    },
    input: Schemas_SearchNearbyRequest,
    output: Schemas_SearchNearbyResponseContent,
    errors: [
      geoPlacesErrorAccessDeniedException,
      geoPlacesErrorInternalServerException,
      geoPlacesErrorThrottlingException,
      geoPlacesErrorValidationException,
    ],
  }) as const;

const searchTextOperation = () =>
  ({
    name: "SearchText",
    method: "POST",
    path: "/v2/search-text",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_SearchTextRequest.mapFields(FxStruct_pick(["Key"])).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_SearchTextRequest.mapFields(
        FxStruct_pick([
          "IntendedUse",
          "AdditionalFeatures",
          "Language",
          "NextToken",
          "Filter",
          "QueryId",
          "MaxResults",
          "PoliticalView",
          "QueryText",
          "BiasPosition",
          "TravelMode",
        ]),
      ),
    },
    input: Schemas_SearchTextRequest,
    output: Schemas_SearchTextResponseContent,
    errors: [
      geoPlacesErrorAccessDeniedException,
      geoPlacesErrorInternalServerException,
      geoPlacesErrorThrottlingException,
      geoPlacesErrorValidationException,
    ],
  }) as const;

const suggestOperation = () =>
  ({
    name: "Suggest",
    method: "POST",
    path: "/v2/suggest",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_SuggestRequest.mapFields(FxStruct_pick(["Key"])).pipe(
        FxSchema_encodeKeys({
          Key: "key",
        }),
      ),
      payload: Schemas_SuggestRequest.mapFields(
        FxStruct_pick([
          "MaxQueryRefinements",
          "IntendedUse",
          "AdditionalFeatures",
          "Language",
          "Filter",
          "MaxResults",
          "PoliticalView",
          "QueryText",
          "BiasPosition",
          "TravelMode",
        ]),
      ),
    },
    input: Schemas_SuggestRequest,
    output: Schemas_SuggestResponseContent,
    errors: [
      geoPlacesErrorAccessDeniedException,
      geoPlacesErrorInternalServerException,
      geoPlacesErrorThrottlingException,
      geoPlacesErrorValidationException,
    ],
  }) as const;

/** Autocomplete completes potential places and addresses as the user types, based on the partial input. The API enhances the efficiency and accuracy of address by completing query based on a few entered keystrokes. It helps you by completing partial queries with valid address completion. Also, the API supports the filtering of results based on geographic location, country, or specific place types, and can be tailored using optional parameters like language and political views. Not supported in ap-southeast-1 and ap-southeast-5 regions for GrabMaps customers. */
export const makeAutocomplete = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoPlacesService)(autocompleteOperation()),
  );

/** Geocode converts a textual address or place into geographic coordinates. You can obtain geographic coordinates, address component, and other related information. It supports flexible queries, including free-form text or structured queries with components like street names, postal codes, and regions. The Geocode API can also provide additional features such as time zone information and the inclusion of political views. Not supported in ap-southeast-1 and ap-southeast-5 regions for GrabMaps customers. */
export const makeGeocode = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoPlacesService)(geocodeOperation()),
  );

/** GetPlace finds a place by its unique ID. A PlaceId is returned by other place operations. */
export const makeGetPlace = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoPlacesService)(getPlaceOperation()),
  );

/** ReverseGeocode converts geographic coordinates into a human-readable address or place. You can obtain address component, and other related information such as place type, category, street information. The Reverse Geocode API supports filtering to on place type so that you can refine result based on your need. Also, The Reverse Geocode API can also provide additional features such as time zone information and the inclusion of political views. */
export const makeReverseGeocode = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoPlacesService)(reverseGeocodeOperation()),
  );

/** SearchNearby queries for points of interest within a radius from a central coordinates, returning place results with optional filters such as categories, business chains, food types and more. The API returns details such as a place name, address, phone, category, food type, contact, opening hours. Also, the API can return phonemes, time zones and more based on requested parameters. Not supported in ap-southeast-1 and ap-southeast-5 regions for GrabMaps customers. */
export const makeSearchNearby = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoPlacesService)(searchNearbyOperation()),
  );

/** SearchText searches for geocode and place information. You can then complete a follow-up query suggested from the Suggest API via a query id. */
export const makeSearchText = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoPlacesService)(searchTextOperation()),
  );

/** Suggest provides intelligent predictions or recommendations based on the user's input or context, such as relevant places, points of interest, query terms or search category. It is designed to help users find places or point of interests candidates or identify a follow on query based on incomplete or misspelled queries. It returns a list of possible matches or refinements that can be used to formulate a more accurate query. Users can select the most appropriate suggestion and use it for further searching. The API provides options for filtering results by location and other attributes, and allows for additional features like phonemes and timezones. The response includes refined query terms and detailed place information. */
export const makeSuggest = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(geoPlacesService)(suggestOperation()),
  );

/** The makeGeoPlacesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGeoPlacesClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(geoPlacesService);
    return {
      /** Autocomplete completes potential places and addresses as the user types, based on the partial input. The API enhances the efficiency and accuracy of address by completing query based on a few entered keystrokes. It helps you by completing partial queries with valid address completion. Also, the API supports the filtering of results based on geographic location, country, or specific place types, and can be tailored using optional parameters like language and political views. Not supported in ap-southeast-1 and ap-southeast-5 regions for GrabMaps customers. */
      autocomplete: bindOperation(autocompleteOperation()),
      /** Geocode converts a textual address or place into geographic coordinates. You can obtain geographic coordinates, address component, and other related information. It supports flexible queries, including free-form text or structured queries with components like street names, postal codes, and regions. The Geocode API can also provide additional features such as time zone information and the inclusion of political views. Not supported in ap-southeast-1 and ap-southeast-5 regions for GrabMaps customers. */
      geocode: bindOperation(geocodeOperation()),
      /** GetPlace finds a place by its unique ID. A PlaceId is returned by other place operations. */
      getPlace: bindOperation(getPlaceOperation()),
      /** ReverseGeocode converts geographic coordinates into a human-readable address or place. You can obtain address component, and other related information such as place type, category, street information. The Reverse Geocode API supports filtering to on place type so that you can refine result based on your need. Also, The Reverse Geocode API can also provide additional features such as time zone information and the inclusion of political views. */
      reverseGeocode: bindOperation(reverseGeocodeOperation()),
      /** SearchNearby queries for points of interest within a radius from a central coordinates, returning place results with optional filters such as categories, business chains, food types and more. The API returns details such as a place name, address, phone, category, food type, contact, opening hours. Also, the API can return phonemes, time zones and more based on requested parameters. Not supported in ap-southeast-1 and ap-southeast-5 regions for GrabMaps customers. */
      searchNearby: bindOperation(searchNearbyOperation()),
      /** SearchText searches for geocode and place information. You can then complete a follow-up query suggested from the Suggest API via a query id. */
      searchText: bindOperation(searchTextOperation()),
      /** Suggest provides intelligent predictions or recommendations based on the user's input or context, such as relevant places, points of interest, query terms or search category. It is designed to help users find places or point of interests candidates or identify a follow on query based on incomplete or misspelled queries. It returns a list of possible matches or refinements that can be used to formulate a more accurate query. Users can select the most appropriate suggestion and use it for further searching. The API provides options for filtering results by location and other attributes, and allows for additional features like phonemes and timezones. The response includes refined query terms and detailed place information. */
      suggest: bindOperation(suggestOperation()),
    };
  },
);

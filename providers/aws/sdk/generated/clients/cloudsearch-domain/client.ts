import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobRequest } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { StreamUint8Array as HttpApiSchema_StreamUint8Array } from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  Uint8Array as FxSchema_Uint8Array,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
} from "effect/Struct";
import {
  DocumentServiceException as Schemas_DocumentServiceException,
  SearchException as Schemas_SearchException,
  SearchRequest as Schemas_SearchRequest,
  SearchResponseContent as Schemas_SearchResponseContent,
  SuggestRequest as Schemas_SuggestRequest,
  SuggestResponseContent as Schemas_SuggestResponseContent,
  UploadDocumentsRequest as Schemas_UploadDocumentsRequest,
  UploadDocumentsResponseContent as Schemas_UploadDocumentsResponseContent,
} from "./schemas.js";

export const cloudSearchDomainService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudsearchdomain#AmazonCloudSearch2013",
  version: "2013-01-01",
  protocol: "restJson1",
  signingName: "cloudsearch",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudsearchdomain.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudsearchdomain.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudsearchdomain.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudsearchdomain.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudsearchdomain.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudsearchdomain.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudsearchdomain-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudsearchdomain-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudsearchdomain-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudsearchdomain-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudsearchdomain-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudsearchdomain-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudsearchdomain.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudsearchdomain.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudsearchdomain.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudsearchdomain.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudsearchdomain.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudsearchdomain.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudsearchdomain-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudsearchdomain-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudsearchdomain-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudsearchdomain-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudsearchdomain-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudsearchdomain-fips.{region}.api.amazonwebservices.eu",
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

const cloudSearchDomainErrorSearchException = {
  name: "SearchException",
  retryable: null,
  schema: Schemas_SearchException,
};

const cloudSearchDomainErrorDocumentServiceException = {
  name: "DocumentServiceException",
  retryable: null,
  schema: Schemas_DocumentServiceException,
};

const searchOperation = () =>
  ({
    name: "Search",
    method: "GET",
    path: "/2013-01-01/search?format=sdk&pretty=true",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_SearchRequest.mapFields(
        FxStruct_pick([
          "cursor",
          "queryOptions",
          "query",
          "start",
          "sort",
          "queryParser",
          "highlight",
          "size",
          "stats",
          "expr",
          "facet",
          "partial",
          "return",
          "filterQuery",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          queryOptions: "q.options",
          query: "q",
          queryParser: "q.parser",
          filterQuery: "fq",
        }),
      ),
    },
    input: Schemas_SearchRequest,
    output: Schemas_SearchResponseContent,
    errors: [cloudSearchDomainErrorSearchException],
  }) as const;

const suggestOperation = () =>
  ({
    name: "Suggest",
    method: "GET",
    path: "/2013-01-01/suggest?format=sdk&pretty=true",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_SuggestRequest.mapFields(
        FxStruct_pick(["suggester", "size", "query"]),
      ).pipe(
        FxSchema_encodeKeys({
          query: "q",
        }),
      ),
    },
    input: Schemas_SuggestRequest,
    output: Schemas_SuggestResponseContent,
    errors: [cloudSearchDomainErrorSearchException],
  }) as const;

const uploadDocumentsOperation = () =>
  ({
    name: "UploadDocuments",
    method: "POST",
    path: "/2013-01-01/documents/batch?format=sdk",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UploadDocumentsRequest.mapFields(
        FxStruct_pick(["contentType"]),
      ).pipe(
        FxSchema_encodeKeys({
          contentType: "Content-Type",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_UploadDocumentsRequest.mapFields(
          FxStruct_assign({ documents: FxSchema_Uint8Array }),
        ),
        (value) => value.documents,
        "application/octet-stream",
      ),
      streamPayload: {
        member: "documents",
        input: Schemas_UploadDocumentsRequest,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/octet-stream",
        }),
      },
    },
    input: Schemas_UploadDocumentsRequest,
    output: Schemas_UploadDocumentsResponseContent,
    errors: [cloudSearchDomainErrorDocumentServiceException],
  }) as const;

/** Retrieves a list of documents that match the specified search criteria. How you specify the search criteria depends on which query parser you use. Amazon CloudSearch supports four query parsers: */
export const makeSearch = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchDomainService)(searchOperation()),
  );

/** Retrieves autocomplete suggestions for a partial query string. You can use suggestions enable you to display likely matches before users finish typing. In Amazon CloudSearch, suggestions are based on the contents of a particular text field. When you request suggestions, Amazon CloudSearch finds all of the documents whose values in the suggester field start with the specified query string. The beginning of the field must match the query string to be considered a match. */
export const makeSuggest = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchDomainService)(suggestOperation()),
  );

/** Posts a batch of documents to a search domain for indexing. A document batch is a collection of add and delete operations that represent the documents you want to add, update, or delete from your domain. Batches can be described in either JSON or XML. Each item that you want Amazon CloudSearch to return as a search result (such as a product) is represented as a document. Every document has a unique ID and one or more fields that contain the data that you want to search and return in results. Individual documents cannot contain more than 1 MB of data. The entire batch cannot exceed 5 MB. To get the best possible upload performance, group add and delete operations in batches that are close the 5 MB limit. Submitting a large volume of single-document batches can overload a domain's document service. */
export const makeUploadDocuments = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchDomainService)(uploadDocumentsOperation()),
  );

/** The makeCloudSearchDomainClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudSearchDomainClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloudSearchDomainService);
    return {
      /** Retrieves a list of documents that match the specified search criteria. How you specify the search criteria depends on which query parser you use. Amazon CloudSearch supports four query parsers: */
      search: bindOperation(searchOperation()),
      /** Retrieves autocomplete suggestions for a partial query string. You can use suggestions enable you to display likely matches before users finish typing. In Amazon CloudSearch, suggestions are based on the contents of a particular text field. When you request suggestions, Amazon CloudSearch finds all of the documents whose values in the suggester field start with the specified query string. The beginning of the field must match the query string to be considered a match. */
      suggest: bindOperation(suggestOperation()),
      /** Posts a batch of documents to a search domain for indexing. A document batch is a collection of add and delete operations that represent the documents you want to add, update, or delete from your domain. Batches can be described in either JSON or XML. Each item that you want Amazon CloudSearch to return as a search result (such as a product) is represented as a document. Every document has a unique ID and one or more fields that contain the data that you want to search and return in results. Individual documents cannot contain more than 1 MB of data. The entire batch cannot exceed 5 MB. To get the best possible upload performance, group add and delete operations in batches that are close the 5 MB limit. Submitting a large volume of single-document batches can overload a domain's document service. */
      uploadDocuments: bindOperation(uploadDocumentsOperation()),
    };
  },
);

import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  GetControlRequest as Schemas_GetControlRequest,
  GetControlResponseContent as Schemas_GetControlResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListCommonControlsRequest as Schemas_ListCommonControlsRequest,
  ListCommonControlsResponseContent as Schemas_ListCommonControlsResponseContent,
  ListControlMappingsRequest as Schemas_ListControlMappingsRequest,
  ListControlMappingsResponseContent as Schemas_ListControlMappingsResponseContent,
  ListControlsRequest as Schemas_ListControlsRequest,
  ListControlsResponseContent as Schemas_ListControlsResponseContent,
  ListDomainsRequest as Schemas_ListDomainsRequest,
  ListDomainsResponseContent as Schemas_ListDomainsResponseContent,
  ListObjectivesRequest as Schemas_ListObjectivesRequest,
  ListObjectivesResponseContent as Schemas_ListObjectivesResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const controlCatalogService: AwsServiceDefinition = {
  service: "com.amazonaws.controlcatalog#ControlCatalog",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "controlcatalog",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controlcatalog.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://controlcatalog.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controlcatalog.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controlcatalog.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controlcatalog.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controlcatalog.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controlcatalog-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://controlcatalog-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controlcatalog-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controlcatalog-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controlcatalog-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controlcatalog-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controlcatalog.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://controlcatalog.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controlcatalog.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controlcatalog.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controlcatalog.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controlcatalog.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controlcatalog-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://controlcatalog-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controlcatalog-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controlcatalog-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controlcatalog-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controlcatalog-fips.{region}.api.amazonwebservices.eu",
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

const controlCatalogErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const controlCatalogErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const controlCatalogErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const controlCatalogErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const controlCatalogErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const getControlOperation = () =>
  ({
    name: "GetControl",
    method: "POST",
    path: "/get-control",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetControlRequest.mapFields(
        FxStruct_pick(["ControlArn"]),
      ),
    },
    input: Schemas_GetControlRequest,
    output: Schemas_GetControlResponseContent,
    errors: [
      controlCatalogErrorAccessDeniedException,
      controlCatalogErrorInternalServerException,
      controlCatalogErrorResourceNotFoundException,
      controlCatalogErrorThrottlingException,
      controlCatalogErrorValidationException,
    ],
  }) as const;

const listCommonControlsOperation = () =>
  ({
    name: "ListCommonControls",
    method: "POST",
    path: "/common-controls",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCommonControlsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: Schemas_ListCommonControlsRequest.mapFields(
        FxStruct_pick(["CommonControlFilter"]),
      ),
    },
    input: Schemas_ListCommonControlsRequest,
    output: Schemas_ListCommonControlsResponseContent,
    errors: [
      controlCatalogErrorAccessDeniedException,
      controlCatalogErrorInternalServerException,
      controlCatalogErrorThrottlingException,
      controlCatalogErrorValidationException,
    ],
  }) as const;

const listControlMappingsOperation = () =>
  ({
    name: "ListControlMappings",
    method: "POST",
    path: "/list-control-mappings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListControlMappingsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: Schemas_ListControlMappingsRequest.mapFields(
        FxStruct_pick(["Filter"]),
      ),
    },
    input: Schemas_ListControlMappingsRequest,
    output: Schemas_ListControlMappingsResponseContent,
    errors: [
      controlCatalogErrorAccessDeniedException,
      controlCatalogErrorInternalServerException,
      controlCatalogErrorThrottlingException,
      controlCatalogErrorValidationException,
    ],
  }) as const;

const listControlsOperation = () =>
  ({
    name: "ListControls",
    method: "POST",
    path: "/list-controls",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListControlsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: Schemas_ListControlsRequest.mapFields(FxStruct_pick(["Filter"])),
    },
    input: Schemas_ListControlsRequest,
    output: Schemas_ListControlsResponseContent,
    errors: [
      controlCatalogErrorAccessDeniedException,
      controlCatalogErrorInternalServerException,
      controlCatalogErrorThrottlingException,
      controlCatalogErrorValidationException,
    ],
  }) as const;

const listDomainsOperation = () =>
  ({
    name: "ListDomains",
    method: "POST",
    path: "/domains",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDomainsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListDomainsRequest,
    output: Schemas_ListDomainsResponseContent,
    errors: [
      controlCatalogErrorAccessDeniedException,
      controlCatalogErrorInternalServerException,
      controlCatalogErrorThrottlingException,
      controlCatalogErrorValidationException,
    ],
  }) as const;

const listObjectivesOperation = () =>
  ({
    name: "ListObjectives",
    method: "POST",
    path: "/objectives",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListObjectivesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: Schemas_ListObjectivesRequest.mapFields(
        FxStruct_pick(["ObjectiveFilter"]),
      ),
    },
    input: Schemas_ListObjectivesRequest,
    output: Schemas_ListObjectivesResponseContent,
    errors: [
      controlCatalogErrorAccessDeniedException,
      controlCatalogErrorInternalServerException,
      controlCatalogErrorThrottlingException,
      controlCatalogErrorValidationException,
    ],
  }) as const;

/** Returns details about a specific control, most notably a list of Amazon Web Services Regions where this control is supported. Input a value for the ControlArn parameter, in ARN form. GetControl accepts controltower or controlcatalog control ARNs as input. Returns a controlcatalog ARN format. */
export const makeGetControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlCatalogService)(getControlOperation()),
  );

/** Returns a paginated list of common controls from the Amazon Web Services Control Catalog. This call returns one page. Use listCommonControlsPages to read subsequent pages. */
export const makeListCommonControls = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlCatalogService)(listCommonControlsOperation()),
  );

/** Returns a paginated list of control mappings from the Control Catalog. Control mappings show relationships between controls and other entities, such as common controls or compliance frameworks. This call returns one page. Use listControlMappingsPages to read subsequent pages. */
export const makeListControlMappings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlCatalogService)(listControlMappingsOperation()),
  );

/** Returns a paginated list of all available controls in the Control Catalog library. Allows you to discover available controls. The list of controls is given as structures of type controlSummary. The ARN is returned in the global controlcatalog format, as shown in the examples. This call returns one page. Use listControlsPages to read subsequent pages. */
export const makeListControls = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlCatalogService)(listControlsOperation()),
  );

/** Returns a paginated list of domains from the Control Catalog. This call returns one page. Use listDomainsPages to read subsequent pages. */
export const makeListDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlCatalogService)(listDomainsOperation()),
  );

/** Returns a paginated list of objectives from the Control Catalog. This call returns one page. Use listObjectivesPages to read subsequent pages. */
export const makeListObjectives = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlCatalogService)(listObjectivesOperation()),
  );

/** The makeControlCatalogClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeControlCatalogClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(controlCatalogService);
    const bindOperationPages = aws.bindOperationPages(controlCatalogService);
    const listCommonControlsOperationDefinition = listCommonControlsOperation();
    const listControlMappingsOperationDefinition =
      listControlMappingsOperation();
    const listControlsOperationDefinition = listControlsOperation();
    const listDomainsOperationDefinition = listDomainsOperation();
    const listObjectivesOperationDefinition = listObjectivesOperation();
    return {
      /** Returns details about a specific control, most notably a list of Amazon Web Services Regions where this control is supported. Input a value for the ControlArn parameter, in ARN form. GetControl accepts controltower or controlcatalog control ARNs as input. Returns a controlcatalog ARN format. */
      getControl: bindOperation(getControlOperation()),
      /** Returns a paginated list of common controls from the Amazon Web Services Control Catalog. This call returns one page. Use listCommonControlsPages to read subsequent pages. */
      listCommonControls: bindOperation(listCommonControlsOperationDefinition),
      /** Returns a paginated list of control mappings from the Control Catalog. Control mappings show relationships between controls and other entities, such as common controls or compliance frameworks. This call returns one page. Use listControlMappingsPages to read subsequent pages. */
      listControlMappings: bindOperation(
        listControlMappingsOperationDefinition,
      ),
      /** Returns a paginated list of all available controls in the Control Catalog library. Allows you to discover available controls. The list of controls is given as structures of type controlSummary. The ARN is returned in the global controlcatalog format, as shown in the examples. This call returns one page. Use listControlsPages to read subsequent pages. */
      listControls: bindOperation(listControlsOperationDefinition),
      /** Returns a paginated list of domains from the Control Catalog. This call returns one page. Use listDomainsPages to read subsequent pages. */
      listDomains: bindOperation(listDomainsOperationDefinition),
      /** Returns a paginated list of objectives from the Control Catalog. This call returns one page. Use listObjectivesPages to read subsequent pages. */
      listObjectives: bindOperation(listObjectivesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCommonControlsPages: bindOperationPages(
        listCommonControlsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listControlMappingsPages: bindOperationPages(
        listControlMappingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listControlsPages: bindOperationPages(listControlsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainsPages: bindOperationPages(listDomainsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listObjectivesPages: bindOperationPages(
        listObjectivesOperationDefinition,
      ),
    };
  },
);

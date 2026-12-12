import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  DescribeAffectedAccountsForOrganizationRequest as Schemas_DescribeAffectedAccountsForOrganizationRequest,
  DescribeAffectedAccountsForOrganizationResponse as Schemas_DescribeAffectedAccountsForOrganizationResponse,
  DescribeAffectedEntitiesForOrganizationRequest as Schemas_DescribeAffectedEntitiesForOrganizationRequest,
  DescribeAffectedEntitiesForOrganizationResponse as Schemas_DescribeAffectedEntitiesForOrganizationResponse,
  DescribeAffectedEntitiesRequest as Schemas_DescribeAffectedEntitiesRequest,
  DescribeAffectedEntitiesResponse as Schemas_DescribeAffectedEntitiesResponse,
  DescribeEntityAggregatesForOrganizationRequest as Schemas_DescribeEntityAggregatesForOrganizationRequest,
  DescribeEntityAggregatesForOrganizationResponse as Schemas_DescribeEntityAggregatesForOrganizationResponse,
  DescribeEntityAggregatesRequest as Schemas_DescribeEntityAggregatesRequest,
  DescribeEntityAggregatesResponse as Schemas_DescribeEntityAggregatesResponse,
  DescribeEventAggregatesRequest as Schemas_DescribeEventAggregatesRequest,
  DescribeEventAggregatesResponse as Schemas_DescribeEventAggregatesResponse,
  DescribeEventDetailsForOrganizationRequest as Schemas_DescribeEventDetailsForOrganizationRequest,
  DescribeEventDetailsForOrganizationResponse as Schemas_DescribeEventDetailsForOrganizationResponse,
  DescribeEventDetailsRequest as Schemas_DescribeEventDetailsRequest,
  DescribeEventDetailsResponse as Schemas_DescribeEventDetailsResponse,
  DescribeEventsForOrganizationRequest as Schemas_DescribeEventsForOrganizationRequest,
  DescribeEventsForOrganizationResponse as Schemas_DescribeEventsForOrganizationResponse,
  DescribeEventsRequest as Schemas_DescribeEventsRequest,
  DescribeEventsResponse as Schemas_DescribeEventsResponse,
  DescribeEventTypesRequest as Schemas_DescribeEventTypesRequest,
  DescribeEventTypesResponse as Schemas_DescribeEventTypesResponse,
  DescribeHealthServiceStatusForOrganizationResponse as Schemas_DescribeHealthServiceStatusForOrganizationResponse,
  DescribeServiceLifecycleRequest as Schemas_DescribeServiceLifecycleRequest,
  DescribeServiceLifecycleResponse as Schemas_DescribeServiceLifecycleResponse,
  InvalidPaginationToken as Schemas_InvalidPaginationToken,
  Unit as Schemas_Unit,
  UnsupportedLocale as Schemas_UnsupportedLocale,
} from "./schemas.js";

export const healthService: AwsServiceDefinition = {
  service: "com.amazonaws.health#AWSHealth_20160804",
  version: "2016-08-04",
  protocol: "awsJson1_1",
  signingName: "health",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://health.{region}.amazonaws.com",
      },
      {
        locations: ["aws-global"],
        url: "https://global.health.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://health.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-cn-global"],
        url: "https://global.health.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["aws-iso"],
        url: "https://health.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://health.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://health.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://health.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://health-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://health-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://health-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://health-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://health-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://health-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://health.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://health.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://health.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://health.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://health.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://health.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://health-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://health-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://health-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://health-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://health-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://health-fips.{region}.api.amazonwebservices.eu",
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

const healthErrorInvalidPaginationToken = {
  name: "InvalidPaginationToken",
  retryable: null,
  schema: Schemas_InvalidPaginationToken,
};

const healthErrorUnsupportedLocale = {
  name: "UnsupportedLocale",
  retryable: null,
  schema: Schemas_UnsupportedLocale,
};

const healthErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const describeAffectedAccountsForOrganizationOperation = () =>
  ({
    name: "DescribeAffectedAccountsForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSHealth_20160804.DescribeAffectedAccountsForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeAffectedAccountsForOrganizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAffectedAccountsForOrganizationRequest,
    output: Schemas_DescribeAffectedAccountsForOrganizationResponse,
    errors: [healthErrorInvalidPaginationToken],
  }) as const;

const describeAffectedEntitiesOperation = () =>
  ({
    name: "DescribeAffectedEntities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DescribeAffectedEntities",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeAffectedEntitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAffectedEntitiesRequest,
    output: Schemas_DescribeAffectedEntitiesResponse,
    errors: [healthErrorInvalidPaginationToken, healthErrorUnsupportedLocale],
  }) as const;

const describeAffectedEntitiesForOrganizationOperation = () =>
  ({
    name: "DescribeAffectedEntitiesForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSHealth_20160804.DescribeAffectedEntitiesForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeAffectedEntitiesForOrganizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAffectedEntitiesForOrganizationRequest,
    output: Schemas_DescribeAffectedEntitiesForOrganizationResponse,
    errors: [healthErrorInvalidPaginationToken, healthErrorUnsupportedLocale],
  }) as const;

const describeEntityAggregatesOperation = () =>
  ({
    name: "DescribeEntityAggregates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DescribeEntityAggregates",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEntityAggregatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEntityAggregatesRequest,
    output: Schemas_DescribeEntityAggregatesResponse,
    errors: [],
  }) as const;

const describeEntityAggregatesForOrganizationOperation = () =>
  ({
    name: "DescribeEntityAggregatesForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSHealth_20160804.DescribeEntityAggregatesForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEntityAggregatesForOrganizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEntityAggregatesForOrganizationRequest,
    output: Schemas_DescribeEntityAggregatesForOrganizationResponse,
    errors: [],
  }) as const;

const describeEventAggregatesOperation = () =>
  ({
    name: "DescribeEventAggregates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DescribeEventAggregates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeEventAggregatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventAggregatesRequest,
    output: Schemas_DescribeEventAggregatesResponse,
    errors: [healthErrorInvalidPaginationToken],
  }) as const;

const describeEventDetailsOperation = () =>
  ({
    name: "DescribeEventDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DescribeEventDetails",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEventDetailsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventDetailsRequest,
    output: Schemas_DescribeEventDetailsResponse,
    errors: [healthErrorUnsupportedLocale],
  }) as const;

const describeEventDetailsForOrganizationOperation = () =>
  ({
    name: "DescribeEventDetailsForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DescribeEventDetailsForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEventDetailsForOrganizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventDetailsForOrganizationRequest,
    output: Schemas_DescribeEventDetailsForOrganizationResponse,
    errors: [healthErrorUnsupportedLocale],
  }) as const;

const describeEventTypesOperation = () =>
  ({
    name: "DescribeEventTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DescribeEventTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeEventTypesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventTypesRequest,
    output: Schemas_DescribeEventTypesResponse,
    errors: [healthErrorInvalidPaginationToken, healthErrorUnsupportedLocale],
  }) as const;

const describeEventsOperation = () =>
  ({
    name: "DescribeEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DescribeEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeEventsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventsRequest,
    output: Schemas_DescribeEventsResponse,
    errors: [healthErrorInvalidPaginationToken, healthErrorUnsupportedLocale],
  }) as const;

const describeEventsForOrganizationOperation = () =>
  ({
    name: "DescribeEventsForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DescribeEventsForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeEventsForOrganizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventsForOrganizationRequest,
    output: Schemas_DescribeEventsForOrganizationResponse,
    errors: [healthErrorInvalidPaginationToken, healthErrorUnsupportedLocale],
  }) as const;

const describeHealthServiceStatusForOrganizationOperation = () =>
  ({
    name: "DescribeHealthServiceStatusForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSHealth_20160804.DescribeHealthServiceStatusForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_Unit.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_Unit,
    output: Schemas_DescribeHealthServiceStatusForOrganizationResponse,
    errors: [],
  }) as const;

const describeServiceLifecycleOperation = () =>
  ({
    name: "DescribeServiceLifecycle",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DescribeServiceLifecycle",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeServiceLifecycleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeServiceLifecycleRequest,
    output: Schemas_DescribeServiceLifecycleResponse,
    errors: [healthErrorInvalidPaginationToken],
  }) as const;

const disableHealthServiceAccessForOrganizationOperation = () =>
  ({
    name: "DisableHealthServiceAccessForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSHealth_20160804.DisableHealthServiceAccessForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_Unit.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_Unit,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [healthErrorConcurrentModificationException],
  }) as const;

const enableHealthServiceAccessForOrganizationOperation = () =>
  ({
    name: "EnableHealthServiceAccessForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSHealth_20160804.EnableHealthServiceAccessForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_Unit.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_Unit,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [healthErrorConcurrentModificationException],
  }) as const;

/** Returns a list of accounts in the organization from Organizations that are affected by the provided event. For more information about the different types of Health events, see Event. This call returns one page. Use describeAffectedAccountsForOrganizationPages to read subsequent pages. */
export const makeDescribeAffectedAccountsForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      describeAffectedAccountsForOrganizationOperation(),
    ),
  );

/** Returns a list of entities that have been affected by the specified events, based on the specified filter criteria. Entities can refer to individual customer resources, groups of customer resources, or any other construct, depending on the Amazon Web Services service. Events that have impact beyond that of the affected entities, or where the extent of impact is unknown, include at least one entity indicating this. This call returns one page. Use describeAffectedEntitiesPages to read subsequent pages. */
export const makeDescribeAffectedEntities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeAffectedEntitiesOperation()),
  );

/** Returns a list of entities that have been affected by one or more events for one or more accounts in your organization in Organizations, based on the filter criteria. Entities can refer to individual customer resources, groups of customer resources, or any other construct, depending on the Amazon Web Services service. This call returns one page. Use describeAffectedEntitiesForOrganizationPages to read subsequent pages. */
export const makeDescribeAffectedEntitiesForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      describeAffectedEntitiesForOrganizationOperation(),
    ),
  );

/** Returns the number of entities that are affected by each of the specified events. */
export const makeDescribeEntityAggregates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeEntityAggregatesOperation()),
  );

/** Returns a list of entity aggregates for your Organizations that are affected by each of the specified events. */
export const makeDescribeEntityAggregatesForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      describeEntityAggregatesForOrganizationOperation(),
    ),
  );

/** Returns the number of events of each event type (issue, scheduled change, and account notification). If no filter is specified, the counts of all events in each category are returned. This call returns one page. Use describeEventAggregatesPages to read subsequent pages. */
export const makeDescribeEventAggregates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeEventAggregatesOperation()),
  );

/** Returns detailed information about one or more specified events. Information includes standard event data (Amazon Web Services Region, service, and so on, as returned by DescribeEvents), a detailed event description, and possible additional metadata that depends upon the nature of the event. Affected entities are not included. To retrieve the entities, use the DescribeAffectedEntities operation. */
export const makeDescribeEventDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeEventDetailsOperation()),
  );

/** Returns detailed information about one or more specified events for one or more Amazon Web Services accounts in your organization. This information includes standard event data (such as the Amazon Web Services Region and service), an event description, and (depending on the event) possible metadata. This operation doesn't return affected entities, such as the resources related to the event. To return affected entities, use the DescribeAffectedEntitiesForOrganization operation. */
export const makeDescribeEventDetailsForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      describeEventDetailsForOrganizationOperation(),
    ),
  );

/** Returns the event types that meet the specified filter criteria. You can use this API operation to find information about the Health event, such as the category, Amazon Web Services service, and event code. The metadata for each event appears in the EventType object. This call returns one page. Use describeEventTypesPages to read subsequent pages. */
export const makeDescribeEventTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeEventTypesOperation()),
  );

/** Returns information about events that meet the specified filter criteria. Events are returned in a summary form and do not include the detailed description, any additional metadata that depends on the event type, or any affected resources. To retrieve that information, use the DescribeEventDetails and DescribeAffectedEntities operations. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeEventsOperation()),
  );

/** Returns information about events across your organization in Organizations. You can use thefilters parameter to specify the events that you want to return. Events are returned in a summary form and don't include the affected accounts, detailed description, any additional metadata that depends on the event type, or any affected resources. To retrieve that information, use the following operations: This call returns one page. Use describeEventsForOrganizationPages to read subsequent pages. */
export const makeDescribeEventsForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeEventsForOrganizationOperation()),
  );

/** This operation provides status information on enabling or disabling Health to work with your organization. To call this operation, you must use the organization's management account. */
export const makeDescribeHealthServiceStatusForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      describeHealthServiceStatusForOrganizationOperation(),
    ),
  );

/** Returns lifecycle information for Amazon Web Services services, including end-of-life dates, version recommendations, and lifecycle events. This call returns one page. Use describeServiceLifecyclePages to read subsequent pages. */
export const makeDescribeServiceLifecycle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeServiceLifecycleOperation()),
  );

/** Disables Health from working with Organizations. To call this operation, you must sign in to the organization's management account. For more information, see Aggregating Health events in the Health User Guide. Success means AWS accepted the request. */
export const makeDisableHealthServiceAccessForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      disableHealthServiceAccessForOrganizationOperation(),
    ),
  );

/** Enables Health to work with Organizations. You can use the organizational view feature to aggregate events from all Amazon Web Services accounts in your organization in a centralized location. Success means AWS accepted the request. */
export const makeEnableHealthServiceAccessForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      enableHealthServiceAccessForOrganizationOperation(),
    ),
  );

/** The makeHealthClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeHealthClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(healthService);
    const bindOperationPages = aws.bindOperationPages(healthService);
    const describeAffectedAccountsForOrganizationOperationDefinition =
      describeAffectedAccountsForOrganizationOperation();
    const describeAffectedEntitiesOperationDefinition =
      describeAffectedEntitiesOperation();
    const describeAffectedEntitiesForOrganizationOperationDefinition =
      describeAffectedEntitiesForOrganizationOperation();
    const describeEventAggregatesOperationDefinition =
      describeEventAggregatesOperation();
    const describeEventTypesOperationDefinition = describeEventTypesOperation();
    const describeEventsOperationDefinition = describeEventsOperation();
    const describeEventsForOrganizationOperationDefinition =
      describeEventsForOrganizationOperation();
    const describeServiceLifecycleOperationDefinition =
      describeServiceLifecycleOperation();
    return {
      /** Returns a list of accounts in the organization from Organizations that are affected by the provided event. For more information about the different types of Health events, see Event. This call returns one page. Use describeAffectedAccountsForOrganizationPages to read subsequent pages. */
      describeAffectedAccountsForOrganization: bindOperation(
        describeAffectedAccountsForOrganizationOperationDefinition,
      ),
      /** Returns a list of entities that have been affected by the specified events, based on the specified filter criteria. Entities can refer to individual customer resources, groups of customer resources, or any other construct, depending on the Amazon Web Services service. Events that have impact beyond that of the affected entities, or where the extent of impact is unknown, include at least one entity indicating this. This call returns one page. Use describeAffectedEntitiesPages to read subsequent pages. */
      describeAffectedEntities: bindOperation(
        describeAffectedEntitiesOperationDefinition,
      ),
      /** Returns a list of entities that have been affected by one or more events for one or more accounts in your organization in Organizations, based on the filter criteria. Entities can refer to individual customer resources, groups of customer resources, or any other construct, depending on the Amazon Web Services service. This call returns one page. Use describeAffectedEntitiesForOrganizationPages to read subsequent pages. */
      describeAffectedEntitiesForOrganization: bindOperation(
        describeAffectedEntitiesForOrganizationOperationDefinition,
      ),
      /** Returns the number of entities that are affected by each of the specified events. */
      describeEntityAggregates: bindOperation(
        describeEntityAggregatesOperation(),
      ),
      /** Returns a list of entity aggregates for your Organizations that are affected by each of the specified events. */
      describeEntityAggregatesForOrganization: bindOperation(
        describeEntityAggregatesForOrganizationOperation(),
      ),
      /** Returns the number of events of each event type (issue, scheduled change, and account notification). If no filter is specified, the counts of all events in each category are returned. This call returns one page. Use describeEventAggregatesPages to read subsequent pages. */
      describeEventAggregates: bindOperation(
        describeEventAggregatesOperationDefinition,
      ),
      /** Returns detailed information about one or more specified events. Information includes standard event data (Amazon Web Services Region, service, and so on, as returned by DescribeEvents), a detailed event description, and possible additional metadata that depends upon the nature of the event. Affected entities are not included. To retrieve the entities, use the DescribeAffectedEntities operation. */
      describeEventDetails: bindOperation(describeEventDetailsOperation()),
      /** Returns detailed information about one or more specified events for one or more Amazon Web Services accounts in your organization. This information includes standard event data (such as the Amazon Web Services Region and service), an event description, and (depending on the event) possible metadata. This operation doesn't return affected entities, such as the resources related to the event. To return affected entities, use the DescribeAffectedEntitiesForOrganization operation. */
      describeEventDetailsForOrganization: bindOperation(
        describeEventDetailsForOrganizationOperation(),
      ),
      /** Returns the event types that meet the specified filter criteria. You can use this API operation to find information about the Health event, such as the category, Amazon Web Services service, and event code. The metadata for each event appears in the EventType object. This call returns one page. Use describeEventTypesPages to read subsequent pages. */
      describeEventTypes: bindOperation(describeEventTypesOperationDefinition),
      /** Returns information about events that meet the specified filter criteria. Events are returned in a summary form and do not include the detailed description, any additional metadata that depends on the event type, or any affected resources. To retrieve that information, use the DescribeEventDetails and DescribeAffectedEntities operations. This call returns one page. Use describeEventsPages to read subsequent pages. */
      describeEvents: bindOperation(describeEventsOperationDefinition),
      /** Returns information about events across your organization in Organizations. You can use thefilters parameter to specify the events that you want to return. Events are returned in a summary form and don't include the affected accounts, detailed description, any additional metadata that depends on the event type, or any affected resources. To retrieve that information, use the following operations: This call returns one page. Use describeEventsForOrganizationPages to read subsequent pages. */
      describeEventsForOrganization: bindOperation(
        describeEventsForOrganizationOperationDefinition,
      ),
      /** This operation provides status information on enabling or disabling Health to work with your organization. To call this operation, you must use the organization's management account. */
      describeHealthServiceStatusForOrganization: bindOperation(
        describeHealthServiceStatusForOrganizationOperation(),
      ),
      /** Returns lifecycle information for Amazon Web Services services, including end-of-life dates, version recommendations, and lifecycle events. This call returns one page. Use describeServiceLifecyclePages to read subsequent pages. */
      describeServiceLifecycle: bindOperation(
        describeServiceLifecycleOperationDefinition,
      ),
      /** Disables Health from working with Organizations. To call this operation, you must sign in to the organization's management account. For more information, see Aggregating Health events in the Health User Guide. Success means AWS accepted the request. */
      disableHealthServiceAccessForOrganization: bindOperation(
        disableHealthServiceAccessForOrganizationOperation(),
      ),
      /** Enables Health to work with Organizations. You can use the organizational view feature to aggregate events from all Amazon Web Services accounts in your organization in a centralized location. Success means AWS accepted the request. */
      enableHealthServiceAccessForOrganization: bindOperation(
        enableHealthServiceAccessForOrganizationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeAffectedAccountsForOrganizationPages: bindOperationPages(
        describeAffectedAccountsForOrganizationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeAffectedEntitiesPages: bindOperationPages(
        describeAffectedEntitiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeAffectedEntitiesForOrganizationPages: bindOperationPages(
        describeAffectedEntitiesForOrganizationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEventAggregatesPages: bindOperationPages(
        describeEventAggregatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEventTypesPages: bindOperationPages(
        describeEventTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEventsPages: bindOperationPages(
        describeEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEventsForOrganizationPages: bindOperationPages(
        describeEventsForOrganizationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeServiceLifecyclePages: bindOperationPages(
        describeServiceLifecycleOperationDefinition,
      ),
    };
  },
);

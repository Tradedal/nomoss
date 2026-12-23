import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  ConcurrentModificationException,
  ConfigureTagsForOrganizationRequest,
  ConfigureTagsForOrganizationResponse,
  ConfigureTagsRequest,
  ConfigureTagsResponse,
  DescribeAffectedAccountsForOrganizationRequest,
  DescribeAffectedAccountsForOrganizationResponse,
  DescribeAffectedEntitiesForOrganizationRequest,
  DescribeAffectedEntitiesForOrganizationResponse,
  DescribeAffectedEntitiesRequest,
  DescribeAffectedEntitiesResponse,
  DescribeEntityAggregatesForOrganizationRequest,
  DescribeEntityAggregatesForOrganizationResponse,
  DescribeEntityAggregatesRequest,
  DescribeEntityAggregatesResponse,
  DescribeEventAggregatesRequest,
  DescribeEventAggregatesResponse,
  DescribeEventDetailsForOrganizationRequest,
  DescribeEventDetailsForOrganizationResponse,
  DescribeEventDetailsRequest,
  DescribeEventDetailsResponse,
  DescribeEventsForOrganizationRequest,
  DescribeEventsForOrganizationResponse,
  DescribeEventsRequest,
  DescribeEventsResponse,
  DescribeEventTypesRequest,
  DescribeEventTypesResponse,
  DescribeHealthServiceStatusForOrganizationResponse,
  DescribeServiceLifecycleRequest,
  DescribeServiceLifecycleResponse,
  DescribeTagKeysForOrganizationResponse,
  DescribeTagKeysResponse,
  DescribeTagsForOrganizationRequest,
  DescribeTagsForOrganizationResponse,
  DescribeTagsOnboardingStatusForOrganizationResponse,
  DescribeTagsOnboardingStatusResponse,
  DescribeTagsRequest,
  DescribeTagsResponse,
  InvalidPaginationToken,
  Unit,
  UnsupportedLocale,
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
  schema: InvalidPaginationToken,
};

const healthErrorUnsupportedLocale = {
  name: "UnsupportedLocale",
  retryable: null,
  schema: UnsupportedLocale,
};

const healthErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: ConcurrentModificationException,
};

const configureTagsOperation = () =>
  ({
    name: "ConfigureTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.ConfigureTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ConfigureTagsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ConfigureTagsRequest,
    output: ConfigureTagsResponse,
    errors: [],
  }) as const;

const configureTagsForOrganizationOperation = () =>
  ({
    name: "ConfigureTagsForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.ConfigureTagsForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ConfigureTagsForOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ConfigureTagsForOrganizationRequest,
    output: ConfigureTagsForOrganizationResponse,
    errors: [],
  }) as const;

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
      payload: DescribeAffectedAccountsForOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAffectedAccountsForOrganizationRequest,
    output: DescribeAffectedAccountsForOrganizationResponse,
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
      payload: DescribeAffectedEntitiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAffectedEntitiesRequest,
    output: DescribeAffectedEntitiesResponse,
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
      payload: DescribeAffectedEntitiesForOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAffectedEntitiesForOrganizationRequest,
    output: DescribeAffectedEntitiesForOrganizationResponse,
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
      payload: DescribeEntityAggregatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEntityAggregatesRequest,
    output: DescribeEntityAggregatesResponse,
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
      payload: DescribeEntityAggregatesForOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEntityAggregatesForOrganizationRequest,
    output: DescribeEntityAggregatesForOrganizationResponse,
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
      payload: DescribeEventAggregatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEventAggregatesRequest,
    output: DescribeEventAggregatesResponse,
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
      payload: DescribeEventDetailsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEventDetailsRequest,
    output: DescribeEventDetailsResponse,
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
      payload: DescribeEventDetailsForOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEventDetailsForOrganizationRequest,
    output: DescribeEventDetailsForOrganizationResponse,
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
      payload: DescribeEventTypesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEventTypesRequest,
    output: DescribeEventTypesResponse,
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
      payload: DescribeEventsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEventsRequest,
    output: DescribeEventsResponse,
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
      payload: DescribeEventsForOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEventsForOrganizationRequest,
    output: DescribeEventsForOrganizationResponse,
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
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: DescribeHealthServiceStatusForOrganizationResponse,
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
      payload: DescribeServiceLifecycleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeServiceLifecycleRequest,
    output: DescribeServiceLifecycleResponse,
    errors: [healthErrorInvalidPaginationToken],
  }) as const;

const describeTagKeysOperation = () =>
  ({
    name: "DescribeTagKeys",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DescribeTagKeys",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: DescribeTagKeysResponse,
    errors: [],
  }) as const;

const describeTagKeysForOrganizationOperation = () =>
  ({
    name: "DescribeTagKeysForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DescribeTagKeysForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: DescribeTagKeysForOrganizationResponse,
    errors: [],
  }) as const;

const describeTagsOperation = () =>
  ({
    name: "DescribeTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DescribeTags",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: DescribeTagsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTagsRequest,
    output: DescribeTagsResponse,
    errors: [healthErrorInvalidPaginationToken],
  }) as const;

const describeTagsForOrganizationOperation = () =>
  ({
    name: "DescribeTagsForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DescribeTagsForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: DescribeTagsForOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTagsForOrganizationRequest,
    output: DescribeTagsForOrganizationResponse,
    errors: [healthErrorInvalidPaginationToken],
  }) as const;

const describeTagsOnboardingStatusOperation = () =>
  ({
    name: "DescribeTagsOnboardingStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DescribeTagsOnboardingStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: DescribeTagsOnboardingStatusResponse,
    errors: [],
  }) as const;

const describeTagsOnboardingStatusForOrganizationOperation = () =>
  ({
    name: "DescribeTagsOnboardingStatusForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSHealth_20160804.DescribeTagsOnboardingStatusForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: DescribeTagsOnboardingStatusForOrganizationResponse,
    errors: [],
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
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [healthErrorConcurrentModificationException],
  }) as const;

const disableTagsOperation = () =>
  ({
    name: "DisableTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DisableTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const disableTagsForOrganizationOperation = () =>
  ({
    name: "DisableTagsForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.DisableTagsForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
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
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [healthErrorConcurrentModificationException],
  }) as const;

const enableTagsOperation = () =>
  ({
    name: "EnableTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.EnableTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const enableTagsForOrganizationOperation = () =>
  ({
    name: "EnableTagsForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHealth_20160804.EnableTagsForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

/** Configures which resource tag keys are tracked by Health for your account. This operation replaces the existing configuration with the specified tag keys. Only configured tag keys will appear in Health event data. */
export const makeConfigureTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(configureTagsOperation()),
  );

/** Configures which tag keys are tracked by Health for all accounts in your organization. This operation replaces the existing configuration with the specified tag keys. Only configured tag keys will appear in Health event data across the organization. */
export const makeConfigureTagsForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(configureTagsForOrganizationOperation()),
  );

/** Returns a list of accounts in the organization from Organizations that are affected by the provided event. For more information about the different types of Health events, see Event. This call returns one page. Use describeAffectedAccountsForOrganizationPages to read subsequent pages. */
export const makeDescribeAffectedAccountsForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      describeAffectedAccountsForOrganizationOperation(),
    ),
  );

/** Returns a list of entities that have been affected by the specified events, based on the specified filter criteria. Entities can refer to individual customer resources, groups of customer resources, or any other construct, depending on the Amazon Web Services service. Events that have impact beyond that of the affected entities, or where the extent of impact is unknown, include at least one entity indicating this. This call returns one page. Use describeAffectedEntitiesPages to read subsequent pages. */
export const makeDescribeAffectedEntities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeAffectedEntitiesOperation()),
  );

/** Returns a list of entities that have been affected by one or more events for one or more accounts in your organization in Organizations, based on the filter criteria. Entities can refer to individual customer resources, groups of customer resources, or any other construct, depending on the Amazon Web Services service. This call returns one page. Use describeAffectedEntitiesForOrganizationPages to read subsequent pages. */
export const makeDescribeAffectedEntitiesForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      describeAffectedEntitiesForOrganizationOperation(),
    ),
  );

/** Returns the number of entities that are affected by each of the specified events. */
export const makeDescribeEntityAggregates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeEntityAggregatesOperation()),
  );

/** Returns a list of entity aggregates for your Organizations that are affected by each of the specified events. */
export const makeDescribeEntityAggregatesForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      describeEntityAggregatesForOrganizationOperation(),
    ),
  );

/** Returns the number of events of each event type (issue, scheduled change, and account notification). If no filter is specified, the counts of all events in each category are returned. This call returns one page. Use describeEventAggregatesPages to read subsequent pages. */
export const makeDescribeEventAggregates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeEventAggregatesOperation()),
  );

/** Returns detailed information about one or more specified events. Information includes standard event data (Amazon Web Services Region, service, and so on, as returned by DescribeEvents), a detailed event description, and possible additional metadata that depends upon the nature of the event. Affected entities are not included. To retrieve the entities, use the DescribeAffectedEntities operation. */
export const makeDescribeEventDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeEventDetailsOperation()),
  );

/** Returns detailed information about one or more specified events for one or more Amazon Web Services accounts in your organization. This information includes standard event data (such as the Amazon Web Services Region and service), an event description, and (depending on the event) possible metadata. This operation doesn't return affected entities, such as the resources related to the event. To return affected entities, use the DescribeAffectedEntitiesForOrganization operation. */
export const makeDescribeEventDetailsForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      describeEventDetailsForOrganizationOperation(),
    ),
  );

/** Returns the event types that meet the specified filter criteria. You can use this API operation to find information about the Health event, such as the category, Amazon Web Services service, and event code. The metadata for each event appears in the EventType object. This call returns one page. Use describeEventTypesPages to read subsequent pages. */
export const makeDescribeEventTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeEventTypesOperation()),
  );

/** Returns information about events that meet the specified filter criteria. Events are returned in a summary form and do not include the detailed description, any additional metadata that depends on the event type, or any affected resources. To retrieve that information, use the DescribeEventDetails and DescribeAffectedEntities operations. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeEventsOperation()),
  );

/** Returns information about events across your organization in Organizations. You can use thefilters parameter to specify the events that you want to return. Events are returned in a summary form and don't include the affected accounts, detailed description, any additional metadata that depends on the event type, or any affected resources. To retrieve that information, use the following operations: This call returns one page. Use describeEventsForOrganizationPages to read subsequent pages. */
export const makeDescribeEventsForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeEventsForOrganizationOperation()),
  );

/** This operation provides status information on enabling or disabling Health to work with your organization. To call this operation, you must use the organization's management account. */
export const makeDescribeHealthServiceStatusForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      describeHealthServiceStatusForOrganizationOperation(),
    ),
  );

/** Returns lifecycle information for Amazon Web Services services, including end-of-life dates, version recommendations, and lifecycle events. This call returns one page. Use describeServiceLifecyclePages to read subsequent pages. */
export const makeDescribeServiceLifecycle = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeServiceLifecycleOperation()),
  );

/** Returns the list of resource tag keys configured for Health event tracking in your account. */
export const makeDescribeTagKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeTagKeysOperation()),
  );

/** Returns the list of tag keys configured for Health event tracking across your organization. */
export const makeDescribeTagKeysForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeTagKeysForOrganizationOperation()),
  );

/** Returns the resource tags associated with Health events for your account. Use this operation to retrieve the actual tag key-value pairs attached to affected entities. This call returns one page. Use describeTagsPages to read subsequent pages. */
export const makeDescribeTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeTagsOperation()),
  );

/** Returns the tags associated with Health events across all accounts in your organization. This call returns one page. Use describeTagsForOrganizationPages to read subsequent pages. */
export const makeDescribeTagsForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeTagsForOrganizationOperation()),
  );

/** Returns the current onboarding status of the Health tags feature for your account. */
export const makeDescribeTagsOnboardingStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(describeTagsOnboardingStatusOperation()),
  );

/** Returns the current onboarding status of the Health tags feature for your organization. */
export const makeDescribeTagsOnboardingStatusForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      describeTagsOnboardingStatusForOrganizationOperation(),
    ),
  );

/** Disables Health from working with Organizations. To call this operation, you must sign in to the organization's management account. For more information, see Aggregating Health events in the Health User Guide. Success means AWS accepted the request. */
export const makeDisableHealthServiceAccessForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      disableHealthServiceAccessForOrganizationOperation(),
    ),
  );

/** Disables the Health tags feature for your account. After disabling, Health events will no longer include resource tag information. Previously configured tag keys are discarded. Success means AWS accepted the request. */
export const makeDisableTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(disableTagsOperation()),
  );

/** Disables the Health tags feature for all accounts in your organization. Success means AWS accepted the request. */
export const makeDisableTagsForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(disableTagsForOrganizationOperation()),
  );

/** Enables Health to work with Organizations. You can use the organizational view feature to aggregate events from all Amazon Web Services accounts in your organization in a centralized location. Success means AWS accepted the request. */
export const makeEnableHealthServiceAccessForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(
      enableHealthServiceAccessForOrganizationOperation(),
    ),
  );

/** Enables the Health tags feature for your account. Once enabled, Health events will include resource tag information for affected entities. If the feature is already enabled, this operation has no effect. Success means AWS accepted the request. */
export const makeEnableTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(enableTagsOperation()),
  );

/** Enables the Health tags feature for all accounts in your organization. Once enabled, Health events will include resource tag information for affected entities across your organization. Success means AWS accepted the request. */
export const makeEnableTagsForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthService)(enableTagsForOrganizationOperation()),
  );

/** The makeHealthClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeHealthClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const describeTagsOperationDefinition = describeTagsOperation();
  const describeTagsForOrganizationOperationDefinition =
    describeTagsForOrganizationOperation();
  return {
    /** Configures which resource tag keys are tracked by Health for your account. This operation replaces the existing configuration with the specified tag keys. Only configured tag keys will appear in Health event data. */
    configureTags: bindOperation(configureTagsOperation()),
    /** Configures which tag keys are tracked by Health for all accounts in your organization. This operation replaces the existing configuration with the specified tag keys. Only configured tag keys will appear in Health event data across the organization. */
    configureTagsForOrganization: bindOperation(
      configureTagsForOrganizationOperation(),
    ),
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
    /** Returns the list of resource tag keys configured for Health event tracking in your account. */
    describeTagKeys: bindOperation(describeTagKeysOperation()),
    /** Returns the list of tag keys configured for Health event tracking across your organization. */
    describeTagKeysForOrganization: bindOperation(
      describeTagKeysForOrganizationOperation(),
    ),
    /** Returns the resource tags associated with Health events for your account. Use this operation to retrieve the actual tag key-value pairs attached to affected entities. This call returns one page. Use describeTagsPages to read subsequent pages. */
    describeTags: bindOperation(describeTagsOperationDefinition),
    /** Returns the tags associated with Health events across all accounts in your organization. This call returns one page. Use describeTagsForOrganizationPages to read subsequent pages. */
    describeTagsForOrganization: bindOperation(
      describeTagsForOrganizationOperationDefinition,
    ),
    /** Returns the current onboarding status of the Health tags feature for your account. */
    describeTagsOnboardingStatus: bindOperation(
      describeTagsOnboardingStatusOperation(),
    ),
    /** Returns the current onboarding status of the Health tags feature for your organization. */
    describeTagsOnboardingStatusForOrganization: bindOperation(
      describeTagsOnboardingStatusForOrganizationOperation(),
    ),
    /** Disables Health from working with Organizations. To call this operation, you must sign in to the organization's management account. For more information, see Aggregating Health events in the Health User Guide. Success means AWS accepted the request. */
    disableHealthServiceAccessForOrganization: bindOperation(
      disableHealthServiceAccessForOrganizationOperation(),
    ),
    /** Disables the Health tags feature for your account. After disabling, Health events will no longer include resource tag information. Previously configured tag keys are discarded. Success means AWS accepted the request. */
    disableTags: bindOperation(disableTagsOperation()),
    /** Disables the Health tags feature for all accounts in your organization. Success means AWS accepted the request. */
    disableTagsForOrganization: bindOperation(
      disableTagsForOrganizationOperation(),
    ),
    /** Enables Health to work with Organizations. You can use the organizational view feature to aggregate events from all Amazon Web Services accounts in your organization in a centralized location. Success means AWS accepted the request. */
    enableHealthServiceAccessForOrganization: bindOperation(
      enableHealthServiceAccessForOrganizationOperation(),
    ),
    /** Enables the Health tags feature for your account. Once enabled, Health events will include resource tag information for affected entities. If the feature is already enabled, this operation has no effect. Success means AWS accepted the request. */
    enableTags: bindOperation(enableTagsOperation()),
    /** Enables the Health tags feature for all accounts in your organization. Once enabled, Health events will include resource tag information for affected entities across your organization. Success means AWS accepted the request. */
    enableTagsForOrganization: bindOperation(
      enableTagsForOrganizationOperation(),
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
    describeEventsPages: bindOperationPages(describeEventsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEventsForOrganizationPages: bindOperationPages(
      describeEventsForOrganizationOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeServiceLifecyclePages: bindOperationPages(
      describeServiceLifecycleOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTagsPages: bindOperationPages(describeTagsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTagsForOrganizationPages: bindOperationPages(
      describeTagsForOrganizationOperationDefinition,
    ),
  };
});

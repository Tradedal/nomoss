import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import {
  awsQueryOperationClient as AwsClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { map as FxEffect_map } from "effect/Effect";
import {
  BaseException as Schemas_BaseException,
  BuildSuggestersRequest as Schemas_BuildSuggestersRequest,
  BuildSuggestersResponse as Schemas_BuildSuggestersResponse,
  CreateDomainRequest as Schemas_CreateDomainRequest,
  CreateDomainResponse as Schemas_CreateDomainResponse,
  DefineAnalysisSchemeRequest as Schemas_DefineAnalysisSchemeRequest,
  DefineAnalysisSchemeResponse as Schemas_DefineAnalysisSchemeResponse,
  DefineExpressionRequest as Schemas_DefineExpressionRequest,
  DefineExpressionResponse as Schemas_DefineExpressionResponse,
  DefineIndexFieldRequest as Schemas_DefineIndexFieldRequest,
  DefineIndexFieldResponse as Schemas_DefineIndexFieldResponse,
  DefineSuggesterRequest as Schemas_DefineSuggesterRequest,
  DefineSuggesterResponse as Schemas_DefineSuggesterResponse,
  DeleteAnalysisSchemeRequest as Schemas_DeleteAnalysisSchemeRequest,
  DeleteAnalysisSchemeResponse as Schemas_DeleteAnalysisSchemeResponse,
  DeleteDomainRequest as Schemas_DeleteDomainRequest,
  DeleteDomainResponse as Schemas_DeleteDomainResponse,
  DeleteExpressionRequest as Schemas_DeleteExpressionRequest,
  DeleteExpressionResponse as Schemas_DeleteExpressionResponse,
  DeleteIndexFieldRequest as Schemas_DeleteIndexFieldRequest,
  DeleteIndexFieldResponse as Schemas_DeleteIndexFieldResponse,
  DeleteSuggesterRequest as Schemas_DeleteSuggesterRequest,
  DeleteSuggesterResponse as Schemas_DeleteSuggesterResponse,
  DescribeAnalysisSchemesRequest as Schemas_DescribeAnalysisSchemesRequest,
  DescribeAnalysisSchemesResponse as Schemas_DescribeAnalysisSchemesResponse,
  DescribeAvailabilityOptionsRequest as Schemas_DescribeAvailabilityOptionsRequest,
  DescribeAvailabilityOptionsResponse as Schemas_DescribeAvailabilityOptionsResponse,
  DescribeDomainEndpointOptionsRequest as Schemas_DescribeDomainEndpointOptionsRequest,
  DescribeDomainEndpointOptionsResponse as Schemas_DescribeDomainEndpointOptionsResponse,
  DescribeDomainsRequest as Schemas_DescribeDomainsRequest,
  DescribeDomainsResponse as Schemas_DescribeDomainsResponse,
  DescribeExpressionsRequest as Schemas_DescribeExpressionsRequest,
  DescribeExpressionsResponse as Schemas_DescribeExpressionsResponse,
  DescribeIndexFieldsRequest as Schemas_DescribeIndexFieldsRequest,
  DescribeIndexFieldsResponse as Schemas_DescribeIndexFieldsResponse,
  DescribeScalingParametersRequest as Schemas_DescribeScalingParametersRequest,
  DescribeScalingParametersResponse as Schemas_DescribeScalingParametersResponse,
  DescribeServiceAccessPoliciesRequest as Schemas_DescribeServiceAccessPoliciesRequest,
  DescribeServiceAccessPoliciesResponse as Schemas_DescribeServiceAccessPoliciesResponse,
  DescribeSuggestersRequest as Schemas_DescribeSuggestersRequest,
  DescribeSuggestersResponse as Schemas_DescribeSuggestersResponse,
  DisabledOperationException as Schemas_DisabledOperationException,
  IndexDocumentsRequest as Schemas_IndexDocumentsRequest,
  IndexDocumentsResponse as Schemas_IndexDocumentsResponse,
  InternalException as Schemas_InternalException,
  InvalidTypeException as Schemas_InvalidTypeException,
  LimitExceededException as Schemas_LimitExceededException,
  ListDomainNamesResponse as Schemas_ListDomainNamesResponse,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  Unit as Schemas_Unit,
  UpdateAvailabilityOptionsRequest as Schemas_UpdateAvailabilityOptionsRequest,
  UpdateAvailabilityOptionsResponse as Schemas_UpdateAvailabilityOptionsResponse,
  UpdateDomainEndpointOptionsRequest as Schemas_UpdateDomainEndpointOptionsRequest,
  UpdateDomainEndpointOptionsResponse as Schemas_UpdateDomainEndpointOptionsResponse,
  UpdateScalingParametersRequest as Schemas_UpdateScalingParametersRequest,
  UpdateScalingParametersResponse as Schemas_UpdateScalingParametersResponse,
  UpdateServiceAccessPoliciesRequest as Schemas_UpdateServiceAccessPoliciesRequest,
  UpdateServiceAccessPoliciesResponse as Schemas_UpdateServiceAccessPoliciesResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const cloudSearchService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudsearch#A9SearchCloudConfigService2013",
  version: "2013-01-01",
  protocol: "awsQuery",
  signingName: "cloudsearch",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudsearch.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudsearch.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudsearch.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudsearch.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudsearch.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudsearch.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudsearch-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudsearch-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudsearch-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudsearch-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudsearch-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudsearch-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudsearch.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudsearch.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudsearch.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudsearch.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudsearch.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudsearch.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudsearch-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudsearch-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudsearch-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudsearch-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudsearch-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudsearch-fips.{region}.api.amazonwebservices.eu",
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
  xmlNamespace: "http://cloudsearch.amazonaws.com/doc/2013-01-01/",
};

const cloudSearchErrorBaseException = {
  name: "BaseException",
  retryable: null,
  schema: Schemas_BaseException,
};

const cloudSearchErrorInternalException = {
  name: "InternalException",
  code: "InternalException",
  retryable: null,
  schema: Schemas_InternalException,
};

const cloudSearchErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFound",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const cloudSearchErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const cloudSearchErrorLimitExceededException = {
  name: "LimitExceededException",
  code: "LimitExceeded",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const cloudSearchErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  code: "ResourceAlreadyExists",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const cloudSearchErrorInvalidTypeException = {
  name: "InvalidTypeException",
  code: "InvalidType",
  retryable: null,
  schema: Schemas_InvalidTypeException,
};

const cloudSearchErrorDisabledOperationException = {
  name: "DisabledOperationException",
  code: "DisabledAction",
  retryable: null,
  schema: Schemas_DisabledOperationException,
};

const buildSuggestersOperation = () =>
  queryOperation({
    name: "BuildSuggesters",
    input: Schemas_BuildSuggestersRequest,
    output: Schemas_BuildSuggestersResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorResourceNotFoundException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const createDomainOperation = () =>
  queryOperation({
    name: "CreateDomain",
    input: Schemas_CreateDomainRequest,
    output: Schemas_CreateDomainResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorLimitExceededException,
      cloudSearchErrorResourceAlreadyExistsException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const defineAnalysisSchemeOperation = () =>
  queryOperation({
    name: "DefineAnalysisScheme",
    input: Schemas_DefineAnalysisSchemeRequest,
    output: Schemas_DefineAnalysisSchemeResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorInvalidTypeException,
      cloudSearchErrorLimitExceededException,
      cloudSearchErrorResourceNotFoundException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const defineExpressionOperation = () =>
  queryOperation({
    name: "DefineExpression",
    input: Schemas_DefineExpressionRequest,
    output: Schemas_DefineExpressionResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorInvalidTypeException,
      cloudSearchErrorLimitExceededException,
      cloudSearchErrorResourceNotFoundException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const defineIndexFieldOperation = () =>
  queryOperation({
    name: "DefineIndexField",
    input: Schemas_DefineIndexFieldRequest,
    output: Schemas_DefineIndexFieldResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorInvalidTypeException,
      cloudSearchErrorLimitExceededException,
      cloudSearchErrorResourceNotFoundException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const defineSuggesterOperation = () =>
  queryOperation({
    name: "DefineSuggester",
    input: Schemas_DefineSuggesterRequest,
    output: Schemas_DefineSuggesterResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorInvalidTypeException,
      cloudSearchErrorLimitExceededException,
      cloudSearchErrorResourceNotFoundException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const deleteAnalysisSchemeOperation = () =>
  queryOperation({
    name: "DeleteAnalysisScheme",
    input: Schemas_DeleteAnalysisSchemeRequest,
    output: Schemas_DeleteAnalysisSchemeResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorInvalidTypeException,
      cloudSearchErrorResourceNotFoundException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const deleteDomainOperation = () =>
  queryOperation({
    name: "DeleteDomain",
    input: Schemas_DeleteDomainRequest,
    output: Schemas_DeleteDomainResponse,
    errors: [cloudSearchErrorBaseException, cloudSearchErrorInternalException],
  } as const);

const deleteExpressionOperation = () =>
  queryOperation({
    name: "DeleteExpression",
    input: Schemas_DeleteExpressionRequest,
    output: Schemas_DeleteExpressionResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorInvalidTypeException,
      cloudSearchErrorResourceNotFoundException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const deleteIndexFieldOperation = () =>
  queryOperation({
    name: "DeleteIndexField",
    input: Schemas_DeleteIndexFieldRequest,
    output: Schemas_DeleteIndexFieldResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorInvalidTypeException,
      cloudSearchErrorResourceNotFoundException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const deleteSuggesterOperation = () =>
  queryOperation({
    name: "DeleteSuggester",
    input: Schemas_DeleteSuggesterRequest,
    output: Schemas_DeleteSuggesterResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorInvalidTypeException,
      cloudSearchErrorResourceNotFoundException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const describeAnalysisSchemesOperation = () =>
  queryOperation({
    name: "DescribeAnalysisSchemes",
    input: Schemas_DescribeAnalysisSchemesRequest,
    output: Schemas_DescribeAnalysisSchemesResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorResourceNotFoundException,
    ],
  } as const);

const describeAvailabilityOptionsOperation = () =>
  queryOperation({
    name: "DescribeAvailabilityOptions",
    input: Schemas_DescribeAvailabilityOptionsRequest,
    output: Schemas_DescribeAvailabilityOptionsResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorDisabledOperationException,
      cloudSearchErrorInternalException,
      cloudSearchErrorInvalidTypeException,
      cloudSearchErrorLimitExceededException,
      cloudSearchErrorResourceNotFoundException,
    ],
  } as const);

const describeDomainEndpointOptionsOperation = () =>
  queryOperation({
    name: "DescribeDomainEndpointOptions",
    input: Schemas_DescribeDomainEndpointOptionsRequest,
    output: Schemas_DescribeDomainEndpointOptionsResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorDisabledOperationException,
      cloudSearchErrorInternalException,
      cloudSearchErrorLimitExceededException,
      cloudSearchErrorResourceNotFoundException,
    ],
  } as const);

const describeDomainsOperation = () =>
  queryOperation({
    name: "DescribeDomains",
    input: Schemas_DescribeDomainsRequest,
    output: Schemas_DescribeDomainsResponse,
    errors: [cloudSearchErrorBaseException, cloudSearchErrorInternalException],
  } as const);

const describeExpressionsOperation = () =>
  queryOperation({
    name: "DescribeExpressions",
    input: Schemas_DescribeExpressionsRequest,
    output: Schemas_DescribeExpressionsResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorResourceNotFoundException,
    ],
  } as const);

const describeIndexFieldsOperation = () =>
  queryOperation({
    name: "DescribeIndexFields",
    input: Schemas_DescribeIndexFieldsRequest,
    output: Schemas_DescribeIndexFieldsResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorResourceNotFoundException,
    ],
  } as const);

const describeScalingParametersOperation = () =>
  queryOperation({
    name: "DescribeScalingParameters",
    input: Schemas_DescribeScalingParametersRequest,
    output: Schemas_DescribeScalingParametersResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorResourceNotFoundException,
    ],
  } as const);

const describeServiceAccessPoliciesOperation = () =>
  queryOperation({
    name: "DescribeServiceAccessPolicies",
    input: Schemas_DescribeServiceAccessPoliciesRequest,
    output: Schemas_DescribeServiceAccessPoliciesResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorResourceNotFoundException,
    ],
  } as const);

const describeSuggestersOperation = () =>
  queryOperation({
    name: "DescribeSuggesters",
    input: Schemas_DescribeSuggestersRequest,
    output: Schemas_DescribeSuggestersResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorResourceNotFoundException,
    ],
  } as const);

const indexDocumentsOperation = () =>
  queryOperation({
    name: "IndexDocuments",
    input: Schemas_IndexDocumentsRequest,
    output: Schemas_IndexDocumentsResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorResourceNotFoundException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const listDomainNamesOperation = () =>
  queryOperation({
    name: "ListDomainNames",
    input: Schemas_Unit,
    output: Schemas_ListDomainNamesResponse,
    errors: [cloudSearchErrorBaseException],
  } as const);

const updateAvailabilityOptionsOperation = () =>
  queryOperation({
    name: "UpdateAvailabilityOptions",
    input: Schemas_UpdateAvailabilityOptionsRequest,
    output: Schemas_UpdateAvailabilityOptionsResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorDisabledOperationException,
      cloudSearchErrorInternalException,
      cloudSearchErrorInvalidTypeException,
      cloudSearchErrorLimitExceededException,
      cloudSearchErrorResourceNotFoundException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const updateDomainEndpointOptionsOperation = () =>
  queryOperation({
    name: "UpdateDomainEndpointOptions",
    input: Schemas_UpdateDomainEndpointOptionsRequest,
    output: Schemas_UpdateDomainEndpointOptionsResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorDisabledOperationException,
      cloudSearchErrorInternalException,
      cloudSearchErrorInvalidTypeException,
      cloudSearchErrorLimitExceededException,
      cloudSearchErrorResourceNotFoundException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const updateScalingParametersOperation = () =>
  queryOperation({
    name: "UpdateScalingParameters",
    input: Schemas_UpdateScalingParametersRequest,
    output: Schemas_UpdateScalingParametersResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorInvalidTypeException,
      cloudSearchErrorLimitExceededException,
      cloudSearchErrorResourceNotFoundException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const updateServiceAccessPoliciesOperation = () =>
  queryOperation({
    name: "UpdateServiceAccessPolicies",
    input: Schemas_UpdateServiceAccessPoliciesRequest,
    output: Schemas_UpdateServiceAccessPoliciesResponse,
    errors: [
      cloudSearchErrorBaseException,
      cloudSearchErrorInternalException,
      cloudSearchErrorInvalidTypeException,
      cloudSearchErrorLimitExceededException,
      cloudSearchErrorResourceNotFoundException,
      cloudSearchErrorValidationException,
    ],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(
  cloudSearchService.version,
);

/** Indexes the search suggestions. For more information, see Configuring Suggesters in the Amazon CloudSearch Developer Guide. */
export const makeBuildSuggesters = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(buildSuggestersOperation()),
  );

/** Creates a new search domain. For more information, see Creating a Search Domain in the Amazon CloudSearch Developer Guide. */
export const makeCreateDomain = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(createDomainOperation()),
  );

/** Configures an analysis scheme that can be applied to a text or text-array field to define language-specific text processing options. For more information, see Configuring Analysis Schemes in the Amazon CloudSearch Developer Guide. */
export const makeDefineAnalysisScheme = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(defineAnalysisSchemeOperation()),
  );

/** Configures an Expression for the search domain. Used to create new expressions and modify existing ones. If the expression exists, the new configuration replaces the old one. For more information, see Configuring Expressions in the Amazon CloudSearch Developer Guide. */
export const makeDefineExpression = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(defineExpressionOperation()),
  );

/** Configures an IndexField for the search domain. Used to create new fields and modify existing ones. You must specify the name of the domain you are configuring and an index field configuration. The index field configuration specifies a unique name, the index field type, and the options you want to configure for the field. The options you can specify depend on the IndexFieldType. If the field exists, the new configuration replaces the old one. For more information, see Configuring Index Fields in the Amazon CloudSearch Developer Guide. */
export const makeDefineIndexField = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(defineIndexFieldOperation()),
  );

/** Configures a suggester for a domain. A suggester enables you to display possible matches before users finish typing their queries. When you configure a suggester, you must specify the name of the text field you want to search for possible matches and a unique name for the suggester. For more information, see Getting Search Suggestions in the Amazon CloudSearch Developer Guide. */
export const makeDefineSuggester = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(defineSuggesterOperation()),
  );

/** Deletes an analysis scheme. For more information, see Configuring Analysis Schemes in the Amazon CloudSearch Developer Guide. */
export const makeDeleteAnalysisScheme = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(deleteAnalysisSchemeOperation()),
  );

/** Permanently deletes a search domain and all of its data. Once a domain has been deleted, it cannot be recovered. For more information, see Deleting a Search Domain in the Amazon CloudSearch Developer Guide. */
export const makeDeleteDomain = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(deleteDomainOperation()),
  );

/** Removes an Expression from the search domain. For more information, see Configuring Expressions in the Amazon CloudSearch Developer Guide. */
export const makeDeleteExpression = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(deleteExpressionOperation()),
  );

/** Removes an IndexField from the search domain. For more information, see Configuring Index Fields in the Amazon CloudSearch Developer Guide. */
export const makeDeleteIndexField = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(deleteIndexFieldOperation()),
  );

/** Deletes a suggester. For more information, see Getting Search Suggestions in the Amazon CloudSearch Developer Guide. */
export const makeDeleteSuggester = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(deleteSuggesterOperation()),
  );

/** Gets the analysis schemes configured for a domain. An analysis scheme defines language-specific text processing options for a text field. Can be limited to specific analysis schemes by name. By default, shows all analysis schemes and includes any pending changes to the configuration. Set the Deployed option to true to show the active configuration and exclude pending changes. For more information, see Configuring Analysis Schemes in the Amazon CloudSearch Developer Guide. */
export const makeDescribeAnalysisSchemes = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(describeAnalysisSchemesOperation()),
  );

/** Gets the availability options configured for a domain. By default, shows the configuration with any pending changes. Set the Deployed option to true to show the active configuration and exclude pending changes. For more information, see Configuring Availability Options in the Amazon CloudSearch Developer Guide. */
export const makeDescribeAvailabilityOptions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(
      describeAvailabilityOptionsOperation(),
    ),
  );

/** Returns the domain's endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see Configuring Domain Endpoint Options in the Amazon CloudSearch Developer Guide. */
export const makeDescribeDomainEndpointOptions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(
      describeDomainEndpointOptionsOperation(),
    ),
  );

/** Gets information about the search domains owned by this account. Can be limited to specific domains. Shows all domains by default. To get the number of searchable documents in a domain, use the console or submit a matchall request to your domain's search endpoint: q=matchall&amp;q.parser=structured&amp;size=0. For more information, see Getting Information about a Search Domain in the Amazon CloudSearch Developer Guide. */
export const makeDescribeDomains = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(describeDomainsOperation()),
  );

/** Gets the expressions configured for the search domain. Can be limited to specific expressions by name. By default, shows all expressions and includes any pending changes to the configuration. Set the Deployed option to true to show the active configuration and exclude pending changes. For more information, see Configuring Expressions in the Amazon CloudSearch Developer Guide. */
export const makeDescribeExpressions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(describeExpressionsOperation()),
  );

/** Gets information about the index fields configured for the search domain. Can be limited to specific fields by name. By default, shows all fields and includes any pending changes to the configuration. Set the Deployed option to true to show the active configuration and exclude pending changes. For more information, see Getting Domain Information in the Amazon CloudSearch Developer Guide. */
export const makeDescribeIndexFields = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(describeIndexFieldsOperation()),
  );

/** Gets the scaling parameters configured for a domain. A domain's scaling parameters specify the desired search instance type and replication count. For more information, see Configuring Scaling Options in the Amazon CloudSearch Developer Guide. */
export const makeDescribeScalingParameters = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(describeScalingParametersOperation()),
  );

/** Gets information about the access policies that control access to the domain's document and search endpoints. By default, shows the configuration with any pending changes. Set the Deployed option to true to show the active configuration and exclude pending changes. For more information, see Configuring Access for a Search Domain in the Amazon CloudSearch Developer Guide. */
export const makeDescribeServiceAccessPolicies = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(
      describeServiceAccessPoliciesOperation(),
    ),
  );

/** Gets the suggesters configured for a domain. A suggester enables you to display possible matches before users finish typing their queries. Can be limited to specific suggesters by name. By default, shows all suggesters and includes any pending changes to the configuration. Set the Deployed option to true to show the active configuration and exclude pending changes. For more information, see Getting Search Suggestions in the Amazon CloudSearch Developer Guide. */
export const makeDescribeSuggesters = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(describeSuggestersOperation()),
  );

/** Tells the search domain to start indexing its documents using the latest indexing options. This operation must be invoked to activate options whose OptionStatus is RequiresIndexDocuments. */
export const makeIndexDocuments = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(indexDocumentsOperation()),
  );

/** Lists all search domains owned by an account. */
export const makeListDomainNames = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(listDomainNamesOperation()),
  );

/** Configures the availability options for a domain. Enabling the Multi-AZ option expands an Amazon CloudSearch domain to an additional Availability Zone in the same Region to increase fault tolerance in the event of a service disruption. Changes to the Multi-AZ option can take about half an hour to become active. For more information, see Configuring Availability Options in the Amazon CloudSearch Developer Guide. */
export const makeUpdateAvailabilityOptions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(updateAvailabilityOptionsOperation()),
  );

/** Updates the domain's endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see Configuring Domain Endpoint Options in the Amazon CloudSearch Developer Guide. */
export const makeUpdateDomainEndpointOptions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(
      updateDomainEndpointOptionsOperation(),
    ),
  );

/** Configures scaling parameters for a domain. A domain's scaling parameters specify the desired search instance type and replication count. Amazon CloudSearch will still automatically scale your domain based on the volume of data and traffic, but not below the desired instance type and replication count. If the Multi-AZ option is enabled, these values control the resources used per Availability Zone. For more information, see Configuring Scaling Options in the Amazon CloudSearch Developer Guide. */
export const makeUpdateScalingParameters = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(updateScalingParametersOperation()),
  );

/** Configures the access rules that control access to the domain's document and search endpoints. For more information, see Configuring Access for an Amazon CloudSearch Domain. */
export const makeUpdateServiceAccessPolicies = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudSearchService)(
      updateServiceAccessPoliciesOperation(),
    ),
  );

/** The makeCloudSearchClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudSearchClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloudSearchService);
    return {
      /** Indexes the search suggestions. For more information, see Configuring Suggesters in the Amazon CloudSearch Developer Guide. */
      buildSuggesters: bindOperation(buildSuggestersOperation()),
      /** Creates a new search domain. For more information, see Creating a Search Domain in the Amazon CloudSearch Developer Guide. */
      createDomain: bindOperation(createDomainOperation()),
      /** Configures an analysis scheme that can be applied to a text or text-array field to define language-specific text processing options. For more information, see Configuring Analysis Schemes in the Amazon CloudSearch Developer Guide. */
      defineAnalysisScheme: bindOperation(defineAnalysisSchemeOperation()),
      /** Configures an Expression for the search domain. Used to create new expressions and modify existing ones. If the expression exists, the new configuration replaces the old one. For more information, see Configuring Expressions in the Amazon CloudSearch Developer Guide. */
      defineExpression: bindOperation(defineExpressionOperation()),
      /** Configures an IndexField for the search domain. Used to create new fields and modify existing ones. You must specify the name of the domain you are configuring and an index field configuration. The index field configuration specifies a unique name, the index field type, and the options you want to configure for the field. The options you can specify depend on the IndexFieldType. If the field exists, the new configuration replaces the old one. For more information, see Configuring Index Fields in the Amazon CloudSearch Developer Guide. */
      defineIndexField: bindOperation(defineIndexFieldOperation()),
      /** Configures a suggester for a domain. A suggester enables you to display possible matches before users finish typing their queries. When you configure a suggester, you must specify the name of the text field you want to search for possible matches and a unique name for the suggester. For more information, see Getting Search Suggestions in the Amazon CloudSearch Developer Guide. */
      defineSuggester: bindOperation(defineSuggesterOperation()),
      /** Deletes an analysis scheme. For more information, see Configuring Analysis Schemes in the Amazon CloudSearch Developer Guide. */
      deleteAnalysisScheme: bindOperation(deleteAnalysisSchemeOperation()),
      /** Permanently deletes a search domain and all of its data. Once a domain has been deleted, it cannot be recovered. For more information, see Deleting a Search Domain in the Amazon CloudSearch Developer Guide. */
      deleteDomain: bindOperation(deleteDomainOperation()),
      /** Removes an Expression from the search domain. For more information, see Configuring Expressions in the Amazon CloudSearch Developer Guide. */
      deleteExpression: bindOperation(deleteExpressionOperation()),
      /** Removes an IndexField from the search domain. For more information, see Configuring Index Fields in the Amazon CloudSearch Developer Guide. */
      deleteIndexField: bindOperation(deleteIndexFieldOperation()),
      /** Deletes a suggester. For more information, see Getting Search Suggestions in the Amazon CloudSearch Developer Guide. */
      deleteSuggester: bindOperation(deleteSuggesterOperation()),
      /** Gets the analysis schemes configured for a domain. An analysis scheme defines language-specific text processing options for a text field. Can be limited to specific analysis schemes by name. By default, shows all analysis schemes and includes any pending changes to the configuration. Set the Deployed option to true to show the active configuration and exclude pending changes. For more information, see Configuring Analysis Schemes in the Amazon CloudSearch Developer Guide. */
      describeAnalysisSchemes: bindOperation(
        describeAnalysisSchemesOperation(),
      ),
      /** Gets the availability options configured for a domain. By default, shows the configuration with any pending changes. Set the Deployed option to true to show the active configuration and exclude pending changes. For more information, see Configuring Availability Options in the Amazon CloudSearch Developer Guide. */
      describeAvailabilityOptions: bindOperation(
        describeAvailabilityOptionsOperation(),
      ),
      /** Returns the domain's endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see Configuring Domain Endpoint Options in the Amazon CloudSearch Developer Guide. */
      describeDomainEndpointOptions: bindOperation(
        describeDomainEndpointOptionsOperation(),
      ),
      /** Gets information about the search domains owned by this account. Can be limited to specific domains. Shows all domains by default. To get the number of searchable documents in a domain, use the console or submit a matchall request to your domain's search endpoint: q=matchall&amp;q.parser=structured&amp;size=0. For more information, see Getting Information about a Search Domain in the Amazon CloudSearch Developer Guide. */
      describeDomains: bindOperation(describeDomainsOperation()),
      /** Gets the expressions configured for the search domain. Can be limited to specific expressions by name. By default, shows all expressions and includes any pending changes to the configuration. Set the Deployed option to true to show the active configuration and exclude pending changes. For more information, see Configuring Expressions in the Amazon CloudSearch Developer Guide. */
      describeExpressions: bindOperation(describeExpressionsOperation()),
      /** Gets information about the index fields configured for the search domain. Can be limited to specific fields by name. By default, shows all fields and includes any pending changes to the configuration. Set the Deployed option to true to show the active configuration and exclude pending changes. For more information, see Getting Domain Information in the Amazon CloudSearch Developer Guide. */
      describeIndexFields: bindOperation(describeIndexFieldsOperation()),
      /** Gets the scaling parameters configured for a domain. A domain's scaling parameters specify the desired search instance type and replication count. For more information, see Configuring Scaling Options in the Amazon CloudSearch Developer Guide. */
      describeScalingParameters: bindOperation(
        describeScalingParametersOperation(),
      ),
      /** Gets information about the access policies that control access to the domain's document and search endpoints. By default, shows the configuration with any pending changes. Set the Deployed option to true to show the active configuration and exclude pending changes. For more information, see Configuring Access for a Search Domain in the Amazon CloudSearch Developer Guide. */
      describeServiceAccessPolicies: bindOperation(
        describeServiceAccessPoliciesOperation(),
      ),
      /** Gets the suggesters configured for a domain. A suggester enables you to display possible matches before users finish typing their queries. Can be limited to specific suggesters by name. By default, shows all suggesters and includes any pending changes to the configuration. Set the Deployed option to true to show the active configuration and exclude pending changes. For more information, see Getting Search Suggestions in the Amazon CloudSearch Developer Guide. */
      describeSuggesters: bindOperation(describeSuggestersOperation()),
      /** Tells the search domain to start indexing its documents using the latest indexing options. This operation must be invoked to activate options whose OptionStatus is RequiresIndexDocuments. */
      indexDocuments: bindOperation(indexDocumentsOperation()),
      /** Lists all search domains owned by an account. */
      listDomainNames: bindOperation(listDomainNamesOperation()),
      /** Configures the availability options for a domain. Enabling the Multi-AZ option expands an Amazon CloudSearch domain to an additional Availability Zone in the same Region to increase fault tolerance in the event of a service disruption. Changes to the Multi-AZ option can take about half an hour to become active. For more information, see Configuring Availability Options in the Amazon CloudSearch Developer Guide. */
      updateAvailabilityOptions: bindOperation(
        updateAvailabilityOptionsOperation(),
      ),
      /** Updates the domain's endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see Configuring Domain Endpoint Options in the Amazon CloudSearch Developer Guide. */
      updateDomainEndpointOptions: bindOperation(
        updateDomainEndpointOptionsOperation(),
      ),
      /** Configures scaling parameters for a domain. A domain's scaling parameters specify the desired search instance type and replication count. Amazon CloudSearch will still automatically scale your domain based on the volume of data and traffic, but not below the desired instance type and replication count. If the Multi-AZ option is enabled, these values control the resources used per Availability Zone. For more information, see Configuring Scaling Options in the Amazon CloudSearch Developer Guide. */
      updateScalingParameters: bindOperation(
        updateScalingParametersOperation(),
      ),
      /** Configures the access rules that control access to the domain's document and search endpoints. For more information, see Configuring Access for an Amazon CloudSearch Domain. */
      updateServiceAccessPolicies: bindOperation(
        updateServiceAccessPoliciesOperation(),
      ),
    };
  },
);

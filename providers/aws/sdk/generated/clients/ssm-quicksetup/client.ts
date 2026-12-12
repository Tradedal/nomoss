import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateConfigurationManagerInput as Schemas_CreateConfigurationManagerInput,
  CreateConfigurationManagerResponseContent as Schemas_CreateConfigurationManagerResponseContent,
  DeleteConfigurationManagerInput as Schemas_DeleteConfigurationManagerInput,
  GetConfigurationInput as Schemas_GetConfigurationInput,
  GetConfigurationManagerInput as Schemas_GetConfigurationManagerInput,
  GetConfigurationManagerResponseContent as Schemas_GetConfigurationManagerResponseContent,
  GetConfigurationResponseContent as Schemas_GetConfigurationResponseContent,
  GetServiceSettingsResponseContent as Schemas_GetServiceSettingsResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListConfigurationManagersInput as Schemas_ListConfigurationManagersInput,
  ListConfigurationManagersResponseContent as Schemas_ListConfigurationManagersResponseContent,
  ListConfigurationsInput as Schemas_ListConfigurationsInput,
  ListConfigurationsResponseContent as Schemas_ListConfigurationsResponseContent,
  ListQuickSetupTypesResponseContent as Schemas_ListQuickSetupTypesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  Unit as Schemas_Unit,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateConfigurationDefinitionInput as Schemas_UpdateConfigurationDefinitionInput,
  UpdateConfigurationManagerInput as Schemas_UpdateConfigurationManagerInput,
  UpdateServiceSettingsInput as Schemas_UpdateServiceSettingsInput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ssmQuickSetupService: AwsServiceDefinition = {
  service: "com.amazonaws.ssmquicksetup#QuickSetup",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "ssm-quicksetup",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-quicksetup.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-quicksetup.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-quicksetup.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-quicksetup.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-quicksetup.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-quicksetup.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-quicksetup-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-quicksetup-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-quicksetup-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-quicksetup-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-quicksetup-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-quicksetup-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-quicksetup.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-quicksetup.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-quicksetup.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-quicksetup.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-quicksetup.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-quicksetup.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-quicksetup-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-quicksetup-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-quicksetup-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-quicksetup-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-quicksetup-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-quicksetup-fips.{region}.api.amazonwebservices.eu",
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

const ssmQuickSetupErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const ssmQuickSetupErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const ssmQuickSetupErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const ssmQuickSetupErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const ssmQuickSetupErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const ssmQuickSetupErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createConfigurationManagerOperation = () =>
  ({
    name: "CreateConfigurationManager",
    method: "POST",
    path: "/configurationManager",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConfigurationManagerInput.mapFields(
        FxStruct_pick([
          "Description",
          "ConfigurationDefinitions",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateConfigurationManagerInput,
    output: Schemas_CreateConfigurationManagerResponseContent,
    errors: [
      ssmQuickSetupErrorAccessDeniedException,
      ssmQuickSetupErrorConflictException,
      ssmQuickSetupErrorInternalServerException,
      ssmQuickSetupErrorThrottlingException,
      ssmQuickSetupErrorValidationException,
    ],
  }) as const;

const deleteConfigurationManagerOperation = () =>
  ({
    name: "DeleteConfigurationManager",
    method: "DELETE",
    path: "/configurationManager/:ManagerArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConfigurationManagerInput.mapFields(
        FxStruct_pick(["ManagerArn"]),
      ),
    },
    input: Schemas_DeleteConfigurationManagerInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      ssmQuickSetupErrorAccessDeniedException,
      ssmQuickSetupErrorConflictException,
      ssmQuickSetupErrorInternalServerException,
      ssmQuickSetupErrorResourceNotFoundException,
      ssmQuickSetupErrorThrottlingException,
      ssmQuickSetupErrorValidationException,
    ],
  }) as const;

const getConfigurationOperation = () =>
  ({
    name: "GetConfiguration",
    method: "GET",
    path: "/getConfiguration/:ConfigurationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConfigurationInput.mapFields(
        FxStruct_pick(["ConfigurationId"]),
      ),
    },
    input: Schemas_GetConfigurationInput,
    output: Schemas_GetConfigurationResponseContent,
    errors: [
      ssmQuickSetupErrorAccessDeniedException,
      ssmQuickSetupErrorConflictException,
      ssmQuickSetupErrorInternalServerException,
      ssmQuickSetupErrorResourceNotFoundException,
      ssmQuickSetupErrorThrottlingException,
      ssmQuickSetupErrorValidationException,
    ],
  }) as const;

const getConfigurationManagerOperation = () =>
  ({
    name: "GetConfigurationManager",
    method: "GET",
    path: "/configurationManager/:ManagerArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConfigurationManagerInput.mapFields(
        FxStruct_pick(["ManagerArn"]),
      ),
    },
    input: Schemas_GetConfigurationManagerInput,
    output: Schemas_GetConfigurationManagerResponseContent,
    errors: [
      ssmQuickSetupErrorAccessDeniedException,
      ssmQuickSetupErrorConflictException,
      ssmQuickSetupErrorInternalServerException,
      ssmQuickSetupErrorResourceNotFoundException,
      ssmQuickSetupErrorThrottlingException,
      ssmQuickSetupErrorValidationException,
    ],
  }) as const;

const getServiceSettingsOperation = () =>
  ({
    name: "GetServiceSettings",
    method: "GET",
    path: "/serviceSettings",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetServiceSettingsResponseContent,
    errors: [
      ssmQuickSetupErrorAccessDeniedException,
      ssmQuickSetupErrorConflictException,
      ssmQuickSetupErrorInternalServerException,
      ssmQuickSetupErrorThrottlingException,
    ],
  }) as const;

const listConfigurationManagersOperation = () =>
  ({
    name: "ListConfigurationManagers",
    method: "POST",
    path: "/listConfigurationManagers",
    pagination: {
      inputToken: "StartingToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListConfigurationManagersInput.mapFields(
        FxStruct_pick(["StartingToken", "Filters", "MaxItems"]),
      ),
    },
    input: Schemas_ListConfigurationManagersInput,
    output: Schemas_ListConfigurationManagersResponseContent,
    errors: [
      ssmQuickSetupErrorAccessDeniedException,
      ssmQuickSetupErrorConflictException,
      ssmQuickSetupErrorInternalServerException,
      ssmQuickSetupErrorThrottlingException,
      ssmQuickSetupErrorValidationException,
    ],
  }) as const;

const listConfigurationsOperation = () =>
  ({
    name: "ListConfigurations",
    method: "POST",
    path: "/listConfigurations",
    pagination: {
      inputToken: "StartingToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListConfigurationsInput.mapFields(
        FxStruct_pick([
          "StartingToken",
          "Filters",
          "ConfigurationDefinitionId",
          "ManagerArn",
          "MaxItems",
        ]),
      ),
    },
    input: Schemas_ListConfigurationsInput,
    output: Schemas_ListConfigurationsResponseContent,
    errors: [
      ssmQuickSetupErrorAccessDeniedException,
      ssmQuickSetupErrorInternalServerException,
      ssmQuickSetupErrorResourceNotFoundException,
      ssmQuickSetupErrorThrottlingException,
      ssmQuickSetupErrorValidationException,
    ],
  }) as const;

const listQuickSetupTypesOperation = () =>
  ({
    name: "ListQuickSetupTypes",
    method: "GET",
    path: "/listQuickSetupTypes",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_ListQuickSetupTypesResponseContent,
    errors: [
      ssmQuickSetupErrorAccessDeniedException,
      ssmQuickSetupErrorConflictException,
      ssmQuickSetupErrorInternalServerException,
      ssmQuickSetupErrorThrottlingException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      ssmQuickSetupErrorAccessDeniedException,
      ssmQuickSetupErrorConflictException,
      ssmQuickSetupErrorInternalServerException,
      ssmQuickSetupErrorResourceNotFoundException,
      ssmQuickSetupErrorThrottlingException,
      ssmQuickSetupErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "PUT",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      ssmQuickSetupErrorAccessDeniedException,
      ssmQuickSetupErrorConflictException,
      ssmQuickSetupErrorInternalServerException,
      ssmQuickSetupErrorResourceNotFoundException,
      ssmQuickSetupErrorThrottlingException,
      ssmQuickSetupErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      ssmQuickSetupErrorAccessDeniedException,
      ssmQuickSetupErrorConflictException,
      ssmQuickSetupErrorInternalServerException,
      ssmQuickSetupErrorResourceNotFoundException,
      ssmQuickSetupErrorThrottlingException,
      ssmQuickSetupErrorValidationException,
    ],
  }) as const;

const updateConfigurationDefinitionOperation = () =>
  ({
    name: "UpdateConfigurationDefinition",
    method: "PUT",
    path: "/configurationDefinition/:ManagerArn/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConfigurationDefinitionInput.mapFields(
        FxStruct_pick(["ManagerArn", "Id"]),
      ),
      payload: Schemas_UpdateConfigurationDefinitionInput.mapFields(
        FxStruct_pick([
          "Parameters",
          "LocalDeploymentExecutionRoleName",
          "TypeVersion",
          "LocalDeploymentAdministrationRoleArn",
        ]),
      ),
    },
    input: Schemas_UpdateConfigurationDefinitionInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      ssmQuickSetupErrorAccessDeniedException,
      ssmQuickSetupErrorConflictException,
      ssmQuickSetupErrorInternalServerException,
      ssmQuickSetupErrorResourceNotFoundException,
      ssmQuickSetupErrorThrottlingException,
      ssmQuickSetupErrorValidationException,
    ],
  }) as const;

const updateConfigurationManagerOperation = () =>
  ({
    name: "UpdateConfigurationManager",
    method: "PUT",
    path: "/configurationManager/:ManagerArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConfigurationManagerInput.mapFields(
        FxStruct_pick(["ManagerArn"]),
      ),
      payload: Schemas_UpdateConfigurationManagerInput.mapFields(
        FxStruct_pick(["Description", "Name"]),
      ),
    },
    input: Schemas_UpdateConfigurationManagerInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      ssmQuickSetupErrorAccessDeniedException,
      ssmQuickSetupErrorConflictException,
      ssmQuickSetupErrorInternalServerException,
      ssmQuickSetupErrorResourceNotFoundException,
      ssmQuickSetupErrorThrottlingException,
      ssmQuickSetupErrorValidationException,
    ],
  }) as const;

const updateServiceSettingsOperation = () =>
  ({
    name: "UpdateServiceSettings",
    method: "PUT",
    path: "/serviceSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateServiceSettingsInput.mapFields(
        FxStruct_pick(["ExplorerEnablingRoleArn"]),
      ),
    },
    input: Schemas_UpdateServiceSettingsInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      ssmQuickSetupErrorAccessDeniedException,
      ssmQuickSetupErrorConflictException,
      ssmQuickSetupErrorInternalServerException,
      ssmQuickSetupErrorThrottlingException,
      ssmQuickSetupErrorValidationException,
    ],
  }) as const;

/** Creates a Quick Setup configuration manager resource. This object is a collection of desired state configurations for multiple configuration definitions and summaries describing the deployments of those definitions. */
export const makeCreateConfigurationManager = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmQuickSetupService)(
      createConfigurationManagerOperation(),
    ),
  );

/** Deletes a configuration manager. Success means AWS accepted the request. */
export const makeDeleteConfigurationManager = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmQuickSetupService)(
      deleteConfigurationManagerOperation(),
    ),
  );

/** Returns details about the specified configuration. */
export const makeGetConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmQuickSetupService)(getConfigurationOperation()),
  );

/** Returns a configuration manager. */
export const makeGetConfigurationManager = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmQuickSetupService)(getConfigurationManagerOperation()),
  );

/** Returns settings configured for Quick Setup in the requesting Amazon Web Services account and Amazon Web Services Region. */
export const makeGetServiceSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmQuickSetupService)(getServiceSettingsOperation()),
  );

/** Returns Quick Setup configuration managers. This call returns one page. Use listConfigurationManagersPages to read subsequent pages. */
export const makeListConfigurationManagers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmQuickSetupService)(
      listConfigurationManagersOperation(),
    ),
  );

/** Returns configurations deployed by Quick Setup in the requesting Amazon Web Services account and Amazon Web Services Region. This call returns one page. Use listConfigurationsPages to read subsequent pages. */
export const makeListConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmQuickSetupService)(listConfigurationsOperation()),
  );

/** Returns the available Quick Setup types. */
export const makeListQuickSetupTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmQuickSetupService)(listQuickSetupTypesOperation()),
  );

/** Returns tags assigned to the resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmQuickSetupService)(listTagsForResourceOperation()),
  );

/** Assigns key-value pairs of metadata to Amazon Web Services resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmQuickSetupService)(tagResourceOperation()),
  );

/** Removes tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmQuickSetupService)(untagResourceOperation()),
  );

/** Updates a Quick Setup configuration definition. Success means AWS accepted the request. */
export const makeUpdateConfigurationDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmQuickSetupService)(
      updateConfigurationDefinitionOperation(),
    ),
  );

/** Updates a Quick Setup configuration manager. Success means AWS accepted the request. */
export const makeUpdateConfigurationManager = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmQuickSetupService)(
      updateConfigurationManagerOperation(),
    ),
  );

/** Updates settings configured for Quick Setup. Success means AWS accepted the request. */
export const makeUpdateServiceSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmQuickSetupService)(updateServiceSettingsOperation()),
  );

/** The makeSSMQuickSetupClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSMQuickSetupClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ssmQuickSetupService);
    const bindOperationPages = aws.bindOperationPages(ssmQuickSetupService);
    const listConfigurationManagersOperationDefinition =
      listConfigurationManagersOperation();
    const listConfigurationsOperationDefinition = listConfigurationsOperation();
    return {
      /** Creates a Quick Setup configuration manager resource. This object is a collection of desired state configurations for multiple configuration definitions and summaries describing the deployments of those definitions. */
      createConfigurationManager: bindOperation(
        createConfigurationManagerOperation(),
      ),
      /** Deletes a configuration manager. Success means AWS accepted the request. */
      deleteConfigurationManager: bindOperation(
        deleteConfigurationManagerOperation(),
      ),
      /** Returns details about the specified configuration. */
      getConfiguration: bindOperation(getConfigurationOperation()),
      /** Returns a configuration manager. */
      getConfigurationManager: bindOperation(
        getConfigurationManagerOperation(),
      ),
      /** Returns settings configured for Quick Setup in the requesting Amazon Web Services account and Amazon Web Services Region. */
      getServiceSettings: bindOperation(getServiceSettingsOperation()),
      /** Returns Quick Setup configuration managers. This call returns one page. Use listConfigurationManagersPages to read subsequent pages. */
      listConfigurationManagers: bindOperation(
        listConfigurationManagersOperationDefinition,
      ),
      /** Returns configurations deployed by Quick Setup in the requesting Amazon Web Services account and Amazon Web Services Region. This call returns one page. Use listConfigurationsPages to read subsequent pages. */
      listConfigurations: bindOperation(listConfigurationsOperationDefinition),
      /** Returns the available Quick Setup types. */
      listQuickSetupTypes: bindOperation(listQuickSetupTypesOperation()),
      /** Returns tags assigned to the resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Assigns key-value pairs of metadata to Amazon Web Services resources. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a Quick Setup configuration definition. Success means AWS accepted the request. */
      updateConfigurationDefinition: bindOperation(
        updateConfigurationDefinitionOperation(),
      ),
      /** Updates a Quick Setup configuration manager. Success means AWS accepted the request. */
      updateConfigurationManager: bindOperation(
        updateConfigurationManagerOperation(),
      ),
      /** Updates settings configured for Quick Setup. Success means AWS accepted the request. */
      updateServiceSettings: bindOperation(updateServiceSettingsOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfigurationManagersPages: bindOperationPages(
        listConfigurationManagersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfigurationsPages: bindOperationPages(
        listConfigurationsOperationDefinition,
      ),
    };
  },
);

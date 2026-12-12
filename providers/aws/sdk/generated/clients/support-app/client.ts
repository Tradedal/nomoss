import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateSlackChannelConfigurationRequest as Schemas_CreateSlackChannelConfigurationRequest,
  DeleteAccountAliasRequest as Schemas_DeleteAccountAliasRequest,
  DeleteSlackChannelConfigurationRequest as Schemas_DeleteSlackChannelConfigurationRequest,
  DeleteSlackWorkspaceConfigurationRequest as Schemas_DeleteSlackWorkspaceConfigurationRequest,
  GetAccountAliasRequest as Schemas_GetAccountAliasRequest,
  GetAccountAliasResponseContent as Schemas_GetAccountAliasResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListSlackChannelConfigurationsRequest as Schemas_ListSlackChannelConfigurationsRequest,
  ListSlackChannelConfigurationsResponseContent as Schemas_ListSlackChannelConfigurationsResponseContent,
  ListSlackWorkspaceConfigurationsRequest as Schemas_ListSlackWorkspaceConfigurationsRequest,
  ListSlackWorkspaceConfigurationsResponseContent as Schemas_ListSlackWorkspaceConfigurationsResponseContent,
  PutAccountAliasRequest as Schemas_PutAccountAliasRequest,
  RegisterSlackWorkspaceForOrganizationRequest as Schemas_RegisterSlackWorkspaceForOrganizationRequest,
  RegisterSlackWorkspaceForOrganizationResponseContent as Schemas_RegisterSlackWorkspaceForOrganizationResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  UpdateSlackChannelConfigurationRequest as Schemas_UpdateSlackChannelConfigurationRequest,
  UpdateSlackChannelConfigurationResponseContent as Schemas_UpdateSlackChannelConfigurationResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const supportAppService: AwsServiceDefinition = {
  service: "com.amazonaws.supportapp#SupportApp",
  version: "2021-08-20",
  protocol: "restJson1",
  signingName: "supportapp",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://supportapp.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://supportapp.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://supportapp.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://supportapp.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://supportapp.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://supportapp.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://supportapp-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://supportapp-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://supportapp-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://supportapp-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://supportapp-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://supportapp-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://supportapp.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://supportapp.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://supportapp.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://supportapp.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://supportapp.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://supportapp.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://supportapp-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://supportapp-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://supportapp-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://supportapp-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://supportapp-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://supportapp-fips.{region}.api.amazonwebservices.eu",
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

const supportAppErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const supportAppErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const supportAppErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const supportAppErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const supportAppErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const supportAppErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createSlackChannelConfigurationOperation = () =>
  ({
    name: "CreateSlackChannelConfiguration",
    method: "POST",
    path: "/control/create-slack-channel-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSlackChannelConfigurationRequest.mapFields(
        FxStruct_pick([
          "notifyOnCreateOrReopenCase",
          "teamId",
          "notifyOnAddCorrespondenceToCase",
          "notifyOnCaseSeverity",
          "channelName",
          "notifyOnResolveCase",
          "channelId",
          "channelRoleArn",
        ]),
      ),
    },
    input: Schemas_CreateSlackChannelConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      supportAppErrorAccessDeniedException,
      supportAppErrorConflictException,
      supportAppErrorInternalServerException,
      supportAppErrorServiceQuotaExceededException,
      supportAppErrorValidationException,
    ],
  }) as const;

const deleteAccountAliasOperation = () =>
  ({
    name: "DeleteAccountAlias",
    method: "POST",
    path: "/control/delete-account-alias",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DeleteAccountAliasRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      supportAppErrorAccessDeniedException,
      supportAppErrorInternalServerException,
      supportAppErrorResourceNotFoundException,
    ],
  }) as const;

const deleteSlackChannelConfigurationOperation = () =>
  ({
    name: "DeleteSlackChannelConfiguration",
    method: "POST",
    path: "/control/delete-slack-channel-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteSlackChannelConfigurationRequest.mapFields(
        FxStruct_pick(["teamId", "channelId"]),
      ),
    },
    input: Schemas_DeleteSlackChannelConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      supportAppErrorAccessDeniedException,
      supportAppErrorConflictException,
      supportAppErrorInternalServerException,
      supportAppErrorResourceNotFoundException,
      supportAppErrorValidationException,
    ],
  }) as const;

const deleteSlackWorkspaceConfigurationOperation = () =>
  ({
    name: "DeleteSlackWorkspaceConfiguration",
    method: "POST",
    path: "/control/delete-slack-workspace-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteSlackWorkspaceConfigurationRequest.mapFields(
        FxStruct_pick(["teamId"]),
      ),
    },
    input: Schemas_DeleteSlackWorkspaceConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      supportAppErrorAccessDeniedException,
      supportAppErrorConflictException,
      supportAppErrorInternalServerException,
      supportAppErrorResourceNotFoundException,
      supportAppErrorValidationException,
    ],
  }) as const;

const getAccountAliasOperation = () =>
  ({
    name: "GetAccountAlias",
    method: "POST",
    path: "/control/get-account-alias",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetAccountAliasRequest,
    output: Schemas_GetAccountAliasResponseContent,
    errors: [supportAppErrorInternalServerException],
  }) as const;

const listSlackChannelConfigurationsOperation = () =>
  ({
    name: "ListSlackChannelConfigurations",
    method: "POST",
    path: "/control/list-slack-channel-configurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListSlackChannelConfigurationsRequest.mapFields(
        FxStruct_pick(["nextToken"]),
      ),
    },
    input: Schemas_ListSlackChannelConfigurationsRequest,
    output: Schemas_ListSlackChannelConfigurationsResponseContent,
    errors: [
      supportAppErrorAccessDeniedException,
      supportAppErrorInternalServerException,
    ],
  }) as const;

const listSlackWorkspaceConfigurationsOperation = () =>
  ({
    name: "ListSlackWorkspaceConfigurations",
    method: "POST",
    path: "/control/list-slack-workspace-configurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListSlackWorkspaceConfigurationsRequest.mapFields(
        FxStruct_pick(["nextToken"]),
      ),
    },
    input: Schemas_ListSlackWorkspaceConfigurationsRequest,
    output: Schemas_ListSlackWorkspaceConfigurationsResponseContent,
    errors: [
      supportAppErrorAccessDeniedException,
      supportAppErrorInternalServerException,
    ],
  }) as const;

const putAccountAliasOperation = () =>
  ({
    name: "PutAccountAlias",
    method: "POST",
    path: "/control/put-account-alias",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutAccountAliasRequest.mapFields(
        FxStruct_pick(["accountAlias"]),
      ),
    },
    input: Schemas_PutAccountAliasRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      supportAppErrorAccessDeniedException,
      supportAppErrorInternalServerException,
      supportAppErrorValidationException,
    ],
  }) as const;

const registerSlackWorkspaceForOrganizationOperation = () =>
  ({
    name: "RegisterSlackWorkspaceForOrganization",
    method: "POST",
    path: "/control/register-slack-workspace-for-organization",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RegisterSlackWorkspaceForOrganizationRequest.mapFields(
        FxStruct_pick(["teamId"]),
      ),
    },
    input: Schemas_RegisterSlackWorkspaceForOrganizationRequest,
    output: Schemas_RegisterSlackWorkspaceForOrganizationResponseContent,
    errors: [
      supportAppErrorAccessDeniedException,
      supportAppErrorConflictException,
      supportAppErrorInternalServerException,
      supportAppErrorResourceNotFoundException,
      supportAppErrorValidationException,
    ],
  }) as const;

const updateSlackChannelConfigurationOperation = () =>
  ({
    name: "UpdateSlackChannelConfiguration",
    method: "POST",
    path: "/control/update-slack-channel-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateSlackChannelConfigurationRequest.mapFields(
        FxStruct_pick([
          "notifyOnCreateOrReopenCase",
          "teamId",
          "notifyOnAddCorrespondenceToCase",
          "notifyOnCaseSeverity",
          "channelName",
          "notifyOnResolveCase",
          "channelId",
          "channelRoleArn",
        ]),
      ),
    },
    input: Schemas_UpdateSlackChannelConfigurationRequest,
    output: Schemas_UpdateSlackChannelConfigurationResponseContent,
    errors: [
      supportAppErrorAccessDeniedException,
      supportAppErrorConflictException,
      supportAppErrorInternalServerException,
      supportAppErrorResourceNotFoundException,
      supportAppErrorValidationException,
    ],
  }) as const;

/** Creates a Slack channel configuration for your Amazon Web Services account. Success means AWS accepted the request. */
export const makeCreateSlackChannelConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAppService)(
      createSlackChannelConfigurationOperation(),
    ),
  );

/** Deletes an alias for an Amazon Web Services account ID. The alias appears in the Amazon Web Services Support App page of the Amazon Web Services Support Center. The alias also appears in Slack messages from the Amazon Web Services Support App. Success means AWS accepted the request. */
export const makeDeleteAccountAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAppService)(deleteAccountAliasOperation()),
  );

/** Deletes a Slack channel configuration from your Amazon Web Services account. This operation doesn't delete your Slack channel. Success means AWS accepted the request. */
export const makeDeleteSlackChannelConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAppService)(
      deleteSlackChannelConfigurationOperation(),
    ),
  );

/** Deletes a Slack workspace configuration from your Amazon Web Services account. This operation doesn't delete your Slack workspace. Success means AWS accepted the request. */
export const makeDeleteSlackWorkspaceConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAppService)(
      deleteSlackWorkspaceConfigurationOperation(),
    ),
  );

/** Retrieves the alias from an Amazon Web Services account ID. The alias appears in the Amazon Web Services Support App page of the Amazon Web Services Support Center. The alias also appears in Slack messages from the Amazon Web Services Support App. */
export const makeGetAccountAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAppService)(getAccountAliasOperation()),
  );

/** Lists the Slack channel configurations for an Amazon Web Services account. This call returns one page. Use listSlackChannelConfigurationsPages to read subsequent pages. */
export const makeListSlackChannelConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAppService)(
      listSlackChannelConfigurationsOperation(),
    ),
  );

/** Lists the Slack workspace configurations for an Amazon Web Services account. This call returns one page. Use listSlackWorkspaceConfigurationsPages to read subsequent pages. */
export const makeListSlackWorkspaceConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAppService)(
      listSlackWorkspaceConfigurationsOperation(),
    ),
  );

/** Creates or updates an individual alias for each Amazon Web Services account ID. The alias appears in the Amazon Web Services Support App page of the Amazon Web Services Support Center. The alias also appears in Slack messages from the Amazon Web Services Support App. Success means AWS accepted the request. */
export const makePutAccountAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAppService)(putAccountAliasOperation()),
  );

/** Registers a Slack workspace for your Amazon Web Services account. To call this API, your account must be part of an organization in Organizations. */
export const makeRegisterSlackWorkspaceForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAppService)(
      registerSlackWorkspaceForOrganizationOperation(),
    ),
  );

/** Updates the configuration for a Slack channel, such as case update notifications. */
export const makeUpdateSlackChannelConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAppService)(
      updateSlackChannelConfigurationOperation(),
    ),
  );

/** The makeSupportAppClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSupportAppClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(supportAppService);
    const bindOperationPages = aws.bindOperationPages(supportAppService);
    const listSlackChannelConfigurationsOperationDefinition =
      listSlackChannelConfigurationsOperation();
    const listSlackWorkspaceConfigurationsOperationDefinition =
      listSlackWorkspaceConfigurationsOperation();
    return {
      /** Creates a Slack channel configuration for your Amazon Web Services account. Success means AWS accepted the request. */
      createSlackChannelConfiguration: bindOperation(
        createSlackChannelConfigurationOperation(),
      ),
      /** Deletes an alias for an Amazon Web Services account ID. The alias appears in the Amazon Web Services Support App page of the Amazon Web Services Support Center. The alias also appears in Slack messages from the Amazon Web Services Support App. Success means AWS accepted the request. */
      deleteAccountAlias: bindOperation(deleteAccountAliasOperation()),
      /** Deletes a Slack channel configuration from your Amazon Web Services account. This operation doesn't delete your Slack channel. Success means AWS accepted the request. */
      deleteSlackChannelConfiguration: bindOperation(
        deleteSlackChannelConfigurationOperation(),
      ),
      /** Deletes a Slack workspace configuration from your Amazon Web Services account. This operation doesn't delete your Slack workspace. Success means AWS accepted the request. */
      deleteSlackWorkspaceConfiguration: bindOperation(
        deleteSlackWorkspaceConfigurationOperation(),
      ),
      /** Retrieves the alias from an Amazon Web Services account ID. The alias appears in the Amazon Web Services Support App page of the Amazon Web Services Support Center. The alias also appears in Slack messages from the Amazon Web Services Support App. */
      getAccountAlias: bindOperation(getAccountAliasOperation()),
      /** Lists the Slack channel configurations for an Amazon Web Services account. This call returns one page. Use listSlackChannelConfigurationsPages to read subsequent pages. */
      listSlackChannelConfigurations: bindOperation(
        listSlackChannelConfigurationsOperationDefinition,
      ),
      /** Lists the Slack workspace configurations for an Amazon Web Services account. This call returns one page. Use listSlackWorkspaceConfigurationsPages to read subsequent pages. */
      listSlackWorkspaceConfigurations: bindOperation(
        listSlackWorkspaceConfigurationsOperationDefinition,
      ),
      /** Creates or updates an individual alias for each Amazon Web Services account ID. The alias appears in the Amazon Web Services Support App page of the Amazon Web Services Support Center. The alias also appears in Slack messages from the Amazon Web Services Support App. Success means AWS accepted the request. */
      putAccountAlias: bindOperation(putAccountAliasOperation()),
      /** Registers a Slack workspace for your Amazon Web Services account. To call this API, your account must be part of an organization in Organizations. */
      registerSlackWorkspaceForOrganization: bindOperation(
        registerSlackWorkspaceForOrganizationOperation(),
      ),
      /** Updates the configuration for a Slack channel, such as case update notifications. */
      updateSlackChannelConfiguration: bindOperation(
        updateSlackChannelConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSlackChannelConfigurationsPages: bindOperationPages(
        listSlackChannelConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSlackWorkspaceConfigurationsPages: bindOperationPages(
        listSlackWorkspaceConfigurationsOperationDefinition,
      ),
    };
  },
);

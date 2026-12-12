// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!configuration).*$", "u")),
);

export const AssociateRoleToGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GroupId: Schema_String,
      RoleArn: Schema_String,
    }),
);

export type AssociateRoleToGroupRequest =
  typeof AssociateRoleToGroupRequest.Type;

export const AssociateRoleToGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssociatedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AssociateRoleToGroupResponseContent =
  typeof AssociateRoleToGroupResponseContent.Type;

export const AssociateServiceRoleToAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleArn: Schema_String,
    }),
  );

export type AssociateServiceRoleToAccountRequest =
  typeof AssociateServiceRoleToAccountRequest.Type;

export const AssociateServiceRoleToAccountResponseContent =
  AssociateRoleToGroupResponseContent;

export type AssociateServiceRoleToAccountResponseContent =
  typeof AssociateServiceRoleToAccountResponseContent.Type;

export const CreateConnectorDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LastUpdatedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      LatestVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LatestVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateConnectorDefinitionResponseContent =
  typeof CreateConnectorDefinitionResponseContent.Type;

export const CreateConnectorDefinitionVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateConnectorDefinitionVersionResponseContent =
  typeof CreateConnectorDefinitionVersionResponseContent.Type;

export const CreateCoreDefinitionResponseContent =
  CreateConnectorDefinitionResponseContent;

export type CreateCoreDefinitionResponseContent =
  typeof CreateCoreDefinitionResponseContent.Type;

export const CreateCoreDefinitionVersionResponseContent =
  CreateConnectorDefinitionVersionResponseContent;

export type CreateCoreDefinitionVersionResponseContent =
  typeof CreateCoreDefinitionVersionResponseContent.Type;

export const CreateDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeploymentArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DeploymentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateDeploymentResponseContent =
  typeof CreateDeploymentResponseContent.Type;

export const CreateDeviceDefinitionResponseContent =
  CreateConnectorDefinitionResponseContent;

export type CreateDeviceDefinitionResponseContent =
  typeof CreateDeviceDefinitionResponseContent.Type;

export const CreateDeviceDefinitionVersionResponseContent =
  CreateConnectorDefinitionVersionResponseContent;

export type CreateDeviceDefinitionVersionResponseContent =
  typeof CreateDeviceDefinitionVersionResponseContent.Type;

export const CreateFunctionDefinitionResponseContent =
  CreateConnectorDefinitionResponseContent;

export type CreateFunctionDefinitionResponseContent =
  typeof CreateFunctionDefinitionResponseContent.Type;

export const CreateFunctionDefinitionVersionResponseContent =
  CreateConnectorDefinitionVersionResponseContent;

export type CreateFunctionDefinitionVersionResponseContent =
  typeof CreateFunctionDefinitionVersionResponseContent.Type;

export const CreateGroupResponseContent =
  CreateConnectorDefinitionResponseContent;

export type CreateGroupResponseContent = typeof CreateGroupResponseContent.Type;

export const CreateGroupCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      GroupId: Schema_String,
    }),
  );

export type CreateGroupCertificateAuthorityRequest =
  typeof CreateGroupCertificateAuthorityRequest.Type;

export const CreateGroupCertificateAuthorityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupCertificateAuthorityArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateGroupCertificateAuthorityResponseContent =
  typeof CreateGroupCertificateAuthorityResponseContent.Type;

export const CreateGroupVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AmznClientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ConnectorDefinitionVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    CoreDefinitionVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DeviceDefinitionVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    FunctionDefinitionVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    GroupId: Schema_String,
    LoggerDefinitionVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ResourceDefinitionVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SubscriptionDefinitionVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type CreateGroupVersionRequest = typeof CreateGroupVersionRequest.Type;

export const CreateGroupVersionResponseContent =
  CreateConnectorDefinitionVersionResponseContent;

export type CreateGroupVersionResponseContent =
  typeof CreateGroupVersionResponseContent.Type;

export const CreateLoggerDefinitionResponseContent =
  CreateConnectorDefinitionResponseContent;

export type CreateLoggerDefinitionResponseContent =
  typeof CreateLoggerDefinitionResponseContent.Type;

export const CreateLoggerDefinitionVersionResponseContent =
  CreateConnectorDefinitionVersionResponseContent;

export type CreateLoggerDefinitionVersionResponseContent =
  typeof CreateLoggerDefinitionVersionResponseContent.Type;

export const CreateResourceDefinitionResponseContent =
  CreateConnectorDefinitionResponseContent;

export type CreateResourceDefinitionResponseContent =
  typeof CreateResourceDefinitionResponseContent.Type;

export const CreateResourceDefinitionVersionResponseContent =
  CreateConnectorDefinitionVersionResponseContent;

export type CreateResourceDefinitionVersionResponseContent =
  typeof CreateResourceDefinitionVersionResponseContent.Type;

export const CreateSoftwareUpdateJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IotJobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      IotJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PlatformSoftwareVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateSoftwareUpdateJobResponseContent =
  typeof CreateSoftwareUpdateJobResponseContent.Type;

export const CreateSubscriptionDefinitionResponseContent =
  CreateConnectorDefinitionResponseContent;

export type CreateSubscriptionDefinitionResponseContent =
  typeof CreateSubscriptionDefinitionResponseContent.Type;

export const CreateSubscriptionDefinitionVersionResponseContent =
  CreateConnectorDefinitionVersionResponseContent;

export type CreateSubscriptionDefinitionVersionResponseContent =
  typeof CreateSubscriptionDefinitionVersionResponseContent.Type;

export const DeleteConnectorDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectorDefinitionId: Schema_String,
    }),
  );

export type DeleteConnectorDefinitionRequest =
  typeof DeleteConnectorDefinitionRequest.Type;

export const DeleteCoreDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CoreDefinitionId: Schema_String,
    }),
);

export type DeleteCoreDefinitionRequest =
  typeof DeleteCoreDefinitionRequest.Type;

export const DeleteDeviceDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeviceDefinitionId: Schema_String,
    }),
);

export type DeleteDeviceDefinitionRequest =
  typeof DeleteDeviceDefinitionRequest.Type;

export const DeleteFunctionDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FunctionDefinitionId: Schema_String,
    }),
);

export type DeleteFunctionDefinitionRequest =
  typeof DeleteFunctionDefinitionRequest.Type;

export const DeleteGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: Schema_String,
  }),
);

export type DeleteGroupRequest = typeof DeleteGroupRequest.Type;

export const DeleteLoggerDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LoggerDefinitionId: Schema_String,
    }),
);

export type DeleteLoggerDefinitionRequest =
  typeof DeleteLoggerDefinitionRequest.Type;

export const DeleteResourceDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceDefinitionId: Schema_String,
    }),
);

export type DeleteResourceDefinitionRequest =
  typeof DeleteResourceDefinitionRequest.Type;

export const DeleteSubscriptionDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubscriptionDefinitionId: Schema_String,
    }),
  );

export type DeleteSubscriptionDefinitionRequest =
  typeof DeleteSubscriptionDefinitionRequest.Type;

export const DisassociateRoleFromGroupRequest = DeleteGroupRequest;

export type DisassociateRoleFromGroupRequest =
  typeof DisassociateRoleFromGroupRequest.Type;

export const DisassociateRoleFromGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DisassociatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type DisassociateRoleFromGroupResponseContent =
  typeof DisassociateRoleFromGroupResponseContent.Type;

export const DisassociateServiceRoleFromAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type DisassociateServiceRoleFromAccountRequest =
  typeof DisassociateServiceRoleFromAccountRequest.Type;

export const DisassociateServiceRoleFromAccountResponseContent =
  DisassociateRoleFromGroupResponseContent;

export type DisassociateServiceRoleFromAccountResponseContent =
  typeof DisassociateServiceRoleFromAccountResponseContent.Type;

export const GetAssociatedRoleRequest = DeleteGroupRequest;

export type GetAssociatedRoleRequest = typeof GetAssociatedRoleRequest.Type;

export const GetAssociatedRoleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssociatedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetAssociatedRoleResponseContent =
  typeof GetAssociatedRoleResponseContent.Type;

export const GetBulkDeploymentStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BulkDeploymentId: Schema_String,
    }),
);

export type GetBulkDeploymentStatusRequest =
  typeof GetBulkDeploymentStatusRequest.Type;

export const GetConnectivityInfoRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ThingName: Schema_String,
  }),
);

export type GetConnectivityInfoRequest = typeof GetConnectivityInfoRequest.Type;

export const GetConnectorDefinitionRequest = DeleteConnectorDefinitionRequest;

export type GetConnectorDefinitionRequest =
  typeof GetConnectorDefinitionRequest.Type;

export const GetConnectorDefinitionVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectorDefinitionId: Schema_String,
      ConnectorDefinitionVersionId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetConnectorDefinitionVersionRequest =
  typeof GetConnectorDefinitionVersionRequest.Type;

export const GetCoreDefinitionRequest = DeleteCoreDefinitionRequest;

export type GetCoreDefinitionRequest = typeof GetCoreDefinitionRequest.Type;

export const GetCoreDefinitionVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CoreDefinitionId: Schema_String,
      CoreDefinitionVersionId: Schema_String,
    }),
);

export type GetCoreDefinitionVersionRequest =
  typeof GetCoreDefinitionVersionRequest.Type;

export const GetDeploymentStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeploymentId: Schema_String,
    GroupId: Schema_String,
  }),
);

export type GetDeploymentStatusRequest = typeof GetDeploymentStatusRequest.Type;

export const GetDeviceDefinitionRequest = DeleteDeviceDefinitionRequest;

export type GetDeviceDefinitionRequest = typeof GetDeviceDefinitionRequest.Type;

export const GetDeviceDefinitionVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeviceDefinitionId: Schema_String,
      DeviceDefinitionVersionId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDeviceDefinitionVersionRequest =
  typeof GetDeviceDefinitionVersionRequest.Type;

export const GetFunctionDefinitionRequest = DeleteFunctionDefinitionRequest;

export type GetFunctionDefinitionRequest =
  typeof GetFunctionDefinitionRequest.Type;

export const GetFunctionDefinitionVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FunctionDefinitionId: Schema_String,
      FunctionDefinitionVersionId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetFunctionDefinitionVersionRequest =
  typeof GetFunctionDefinitionVersionRequest.Type;

export const GetGroupRequest = DeleteGroupRequest;

export type GetGroupRequest = typeof GetGroupRequest.Type;

export const GetGroupCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CertificateAuthorityId: Schema_String.check(schemaPattern),
      GroupId: Schema_String,
    }),
  );

export type GetGroupCertificateAuthorityRequest =
  typeof GetGroupCertificateAuthorityRequest.Type;

export const GetGroupCertificateAuthorityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupCertificateAuthorityArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      GroupCertificateAuthorityId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      PemEncodedCertificate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetGroupCertificateAuthorityResponseContent =
  typeof GetGroupCertificateAuthorityResponseContent.Type;

export const GetGroupCertificateConfigurationRequest = DeleteGroupRequest;

export type GetGroupCertificateConfigurationRequest =
  typeof GetGroupCertificateConfigurationRequest.Type;

export const GetGroupCertificateConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CertificateAuthorityExpiryInMilliseconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      CertificateExpiryInMilliseconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      GroupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetGroupCertificateConfigurationResponseContent =
  typeof GetGroupCertificateConfigurationResponseContent.Type;

export const GetGroupVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: Schema_String,
    GroupVersionId: Schema_String,
  }),
);

export type GetGroupVersionRequest = typeof GetGroupVersionRequest.Type;

export const GetLoggerDefinitionRequest = DeleteLoggerDefinitionRequest;

export type GetLoggerDefinitionRequest = typeof GetLoggerDefinitionRequest.Type;

export const GetLoggerDefinitionVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoggerDefinitionId: Schema_String,
      LoggerDefinitionVersionId: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetLoggerDefinitionVersionRequest =
  typeof GetLoggerDefinitionVersionRequest.Type;

export const GetResourceDefinitionRequest = DeleteResourceDefinitionRequest;

export type GetResourceDefinitionRequest =
  typeof GetResourceDefinitionRequest.Type;

export const GetResourceDefinitionVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceDefinitionId: Schema_String,
      ResourceDefinitionVersionId: Schema_String,
    }),
  );

export type GetResourceDefinitionVersionRequest =
  typeof GetResourceDefinitionVersionRequest.Type;

export const GetServiceRoleForAccountRequest =
  DisassociateServiceRoleFromAccountRequest;

export type GetServiceRoleForAccountRequest =
  typeof GetServiceRoleForAccountRequest.Type;

export const GetServiceRoleForAccountResponseContent =
  GetAssociatedRoleResponseContent;

export type GetServiceRoleForAccountResponseContent =
  typeof GetServiceRoleForAccountResponseContent.Type;

export const GetSubscriptionDefinitionRequest =
  DeleteSubscriptionDefinitionRequest;

export type GetSubscriptionDefinitionRequest =
  typeof GetSubscriptionDefinitionRequest.Type;

export const GetSubscriptionDefinitionVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SubscriptionDefinitionId: Schema_String,
      SubscriptionDefinitionVersionId: Schema_String,
    }),
  );

export type GetSubscriptionDefinitionVersionRequest =
  typeof GetSubscriptionDefinitionVersionRequest.Type;

export const GetThingRuntimeConfigurationRequest = GetConnectivityInfoRequest;

export type GetThingRuntimeConfigurationRequest =
  typeof GetThingRuntimeConfigurationRequest.Type;

export const ListBulkDeploymentDetailedReportsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BulkDeploymentId: Schema_String,
      MaxResults: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBulkDeploymentDetailedReportsRequest =
  typeof ListBulkDeploymentDetailedReportsRequest.Type;

export const ListBulkDeploymentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBulkDeploymentsRequest = typeof ListBulkDeploymentsRequest.Type;

export const ListConnectorDefinitionVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectorDefinitionId: Schema_String,
      MaxResults: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConnectorDefinitionVersionsRequest =
  typeof ListConnectorDefinitionVersionsRequest.Type;

export const ListConnectorDefinitionsRequest = ListBulkDeploymentsRequest;

export type ListConnectorDefinitionsRequest =
  typeof ListConnectorDefinitionsRequest.Type;

export const ListCoreDefinitionVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreDefinitionId: Schema_String,
      MaxResults: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCoreDefinitionVersionsRequest =
  typeof ListCoreDefinitionVersionsRequest.Type;

export const ListCoreDefinitionsRequest = ListBulkDeploymentsRequest;

export type ListCoreDefinitionsRequest = typeof ListCoreDefinitionsRequest.Type;

export const ListDeploymentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: Schema_String,
    MaxResults: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListDeploymentsRequest = typeof ListDeploymentsRequest.Type;

export const ListDeviceDefinitionVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeviceDefinitionId: Schema_String,
      MaxResults: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDeviceDefinitionVersionsRequest =
  typeof ListDeviceDefinitionVersionsRequest.Type;

export const ListDeviceDefinitionsRequest = ListBulkDeploymentsRequest;

export type ListDeviceDefinitionsRequest =
  typeof ListDeviceDefinitionsRequest.Type;

export const ListFunctionDefinitionVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FunctionDefinitionId: Schema_String,
      MaxResults: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFunctionDefinitionVersionsRequest =
  typeof ListFunctionDefinitionVersionsRequest.Type;

export const ListFunctionDefinitionsRequest = ListBulkDeploymentsRequest;

export type ListFunctionDefinitionsRequest =
  typeof ListFunctionDefinitionsRequest.Type;

export const ListGroupCertificateAuthoritiesRequest = DeleteGroupRequest;

export type ListGroupCertificateAuthoritiesRequest =
  typeof ListGroupCertificateAuthoritiesRequest.Type;

export const ListGroupVersionsRequest = ListDeploymentsRequest;

export type ListGroupVersionsRequest = typeof ListGroupVersionsRequest.Type;

export const ListGroupsRequest = ListBulkDeploymentsRequest;

export type ListGroupsRequest = typeof ListGroupsRequest.Type;

export const ListLoggerDefinitionVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoggerDefinitionId: Schema_String,
      MaxResults: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLoggerDefinitionVersionsRequest =
  typeof ListLoggerDefinitionVersionsRequest.Type;

export const ListLoggerDefinitionsRequest = ListBulkDeploymentsRequest;

export type ListLoggerDefinitionsRequest =
  typeof ListLoggerDefinitionsRequest.Type;

export const ListResourceDefinitionVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceDefinitionId: Schema_String,
    }),
  );

export type ListResourceDefinitionVersionsRequest =
  typeof ListResourceDefinitionVersionsRequest.Type;

export const ListResourceDefinitionsRequest = ListBulkDeploymentsRequest;

export type ListResourceDefinitionsRequest =
  typeof ListResourceDefinitionsRequest.Type;

export const ListSubscriptionDefinitionVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SubscriptionDefinitionId: Schema_String,
    }),
  );

export type ListSubscriptionDefinitionVersionsRequest =
  typeof ListSubscriptionDefinitionVersionsRequest.Type;

export const ListSubscriptionDefinitionsRequest = ListBulkDeploymentsRequest;

export type ListSubscriptionDefinitionsRequest =
  typeof ListSubscriptionDefinitionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ResetDeploymentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AmznClientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Force: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    GroupId: Schema_String,
  }),
);

export type ResetDeploymentsRequest = typeof ResetDeploymentsRequest.Type;

export const ResetDeploymentsResponseContent = CreateDeploymentResponseContent;

export type ResetDeploymentsResponseContent =
  typeof ResetDeploymentsResponseContent.Type;

export const StartBulkDeploymentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BulkDeploymentArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      BulkDeploymentId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type StartBulkDeploymentResponseContent =
  typeof StartBulkDeploymentResponseContent.Type;

export const StopBulkDeploymentRequest = GetBulkDeploymentStatusRequest;

export type StopBulkDeploymentRequest = typeof StopBulkDeploymentRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateConnectivityInfoResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateConnectivityInfoResponseContent =
  typeof UpdateConnectivityInfoResponseContent.Type;

export const UpdateConnectorDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectorDefinitionId: Schema_String,
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateConnectorDefinitionRequest =
  typeof UpdateConnectorDefinitionRequest.Type;

export const UpdateCoreDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CoreDefinitionId: Schema_String,
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateCoreDefinitionRequest =
  typeof UpdateCoreDefinitionRequest.Type;

export const UpdateDeviceDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeviceDefinitionId: Schema_String,
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateDeviceDefinitionRequest =
  typeof UpdateDeviceDefinitionRequest.Type;

export const UpdateFunctionDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FunctionDefinitionId: Schema_String,
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateFunctionDefinitionRequest =
  typeof UpdateFunctionDefinitionRequest.Type;

export const UpdateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: Schema_String,
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateGroupRequest = typeof UpdateGroupRequest.Type;

export const UpdateGroupCertificateConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CertificateExpiryInMilliseconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      GroupId: Schema_String,
    }),
  );

export type UpdateGroupCertificateConfigurationRequest =
  typeof UpdateGroupCertificateConfigurationRequest.Type;

export const UpdateGroupCertificateConfigurationResponseContent =
  GetGroupCertificateConfigurationResponseContent;

export type UpdateGroupCertificateConfigurationResponseContent =
  typeof UpdateGroupCertificateConfigurationResponseContent.Type;

export const UpdateLoggerDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LoggerDefinitionId: Schema_String,
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateLoggerDefinitionRequest =
  typeof UpdateLoggerDefinitionRequest.Type;

export const UpdateResourceDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceDefinitionId: Schema_String,
    }),
);

export type UpdateResourceDefinitionRequest =
  typeof UpdateResourceDefinitionRequest.Type;

export const UpdateSubscriptionDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SubscriptionDefinitionId: Schema_String,
    }),
  );

export type UpdateSubscriptionDefinitionRequest =
  typeof UpdateSubscriptionDefinitionRequest.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetailedErrorCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DetailedErrorMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const Core = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateArn: Schema_String,
    Id: Schema_String,
    SyncShadow: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ThingArn: Schema_String,
  }).annotate({ identifier: "Core" }),
);

export type Core = typeof Core.Type;

export const DeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentType" }),
);

export type DeploymentType = typeof DeploymentType.Type;

export const Device = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateArn: Schema_String,
    Id: Schema_String,
    SyncShadow: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ThingArn: Schema_String,
  }).annotate({ identifier: "Device" }),
);

export type Device = typeof Device.Type;

export const GroupVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorDefinitionVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    CoreDefinitionVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DeviceDefinitionVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    FunctionDefinitionVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    LoggerDefinitionVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ResourceDefinitionVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SubscriptionDefinitionVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "GroupVersion" }),
);

export type GroupVersion = typeof GroupVersion.Type;

export const SoftwareToUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SoftwareToUpdate" }),
);

export type SoftwareToUpdate = typeof SoftwareToUpdate.Type;

export const UpdateAgentLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateAgentLogLevel" }),
);

export type UpdateAgentLogLevel = typeof UpdateAgentLogLevel.Type;

export const UpdateTargetsArchitecture = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateTargetsArchitecture" }),
);

export type UpdateTargetsArchitecture = typeof UpdateTargetsArchitecture.Type;

export const UpdateTargetsOperatingSystem = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "UpdateTargetsOperatingSystem" }),
);

export type UpdateTargetsOperatingSystem =
  typeof UpdateTargetsOperatingSystem.Type;

export const Subscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String,
    Source: Schema_String,
    Subject: Schema_String,
    Target: Schema_String,
  }).annotate({ identifier: "Subscription" }),
);

export type Subscription = typeof Subscription.Type;

export const BulkDeploymentMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvalidInputRecords: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    RecordsProcessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    RetryAttempts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "BulkDeploymentMetrics" }),
);

export type BulkDeploymentMetrics = typeof BulkDeploymentMetrics.Type;

export const BulkDeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BulkDeploymentStatus" }),
);

export type BulkDeploymentStatus = typeof BulkDeploymentStatus.Type;

export const ConnectivityInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HostAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Metadata: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PortNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ConnectivityInfo" }),
);

export type ConnectivityInfo = typeof ConnectivityInfo.Type;

export const BulkDeployment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BulkDeploymentArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    BulkDeploymentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreatedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BulkDeployment" }),
);

export type BulkDeployment = typeof BulkDeployment.Type;

export const VersionInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VersionInformation" }),
);

export type VersionInformation = typeof VersionInformation.Type;

export const GroupCertificateAuthorityProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupCertificateAuthorityArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      GroupCertificateAuthorityId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "GroupCertificateAuthorityProperties" }),
  );

export type GroupCertificateAuthorityProperties =
  typeof GroupCertificateAuthorityProperties.Type;

export const GroupInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastUpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    LatestVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LatestVersionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GroupInformation" }),
);

export type GroupInformation = typeof GroupInformation.Type;

export const __mapOf__string = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "__mapOf__string",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type __mapOf__string = typeof __mapOf__string.Type;

export const LoggerComponent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LoggerComponent" }),
);

export type LoggerComponent = typeof LoggerComponent.Type;

export const LoggerLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LoggerLevel" }),
);

export type LoggerLevel = typeof LoggerLevel.Type;

export const LoggerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LoggerType" }),
);

export type LoggerType = typeof LoggerType.Type;

export const Telemetry = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Telemetry" }),
);

export type Telemetry = typeof Telemetry.Type;

export const FunctionIsolationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FunctionIsolationMode" }),
);

export type FunctionIsolationMode = typeof FunctionIsolationMode.Type;

export const FunctionRunAsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Gid: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Uid: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FunctionRunAsConfig" }),
);

export type FunctionRunAsConfig = typeof FunctionRunAsConfig.Type;

export const EncodingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncodingType" }),
);

export type EncodingType = typeof EncodingType.Type;

export const SecretsManagerSecretResourceData =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AdditionalStagingLabelsToDownload: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "SecretsManagerSecretResourceData" }),
  );

export type SecretsManagerSecretResourceData =
  typeof SecretsManagerSecretResourceData.Type;

export const ConfigurationSyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurationSyncStatus" }),
);

export type ConfigurationSyncStatus = typeof ConfigurationSyncStatus.Type;

export const GroupOwnerSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AutoAddGroupOwner: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    GroupOwner: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GroupOwnerSetting" }),
);

export type GroupOwnerSetting = typeof GroupOwnerSetting.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Permission" }),
);

export type Permission = typeof Permission.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorDetail)),
    ),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const InternalServerErrorException = BadRequestException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const GetConnectorDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LastUpdatedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      LatestVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LatestVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type GetConnectorDefinitionResponseContent =
  typeof GetConnectorDefinitionResponseContent.Type;

export const GetCoreDefinitionResponseContent =
  GetConnectorDefinitionResponseContent;

export type GetCoreDefinitionResponseContent =
  typeof GetCoreDefinitionResponseContent.Type;

export const GetDeviceDefinitionResponseContent =
  GetConnectorDefinitionResponseContent;

export type GetDeviceDefinitionResponseContent =
  typeof GetDeviceDefinitionResponseContent.Type;

export const GetFunctionDefinitionResponseContent =
  GetConnectorDefinitionResponseContent;

export type GetFunctionDefinitionResponseContent =
  typeof GetFunctionDefinitionResponseContent.Type;

export const GetGroupResponseContent = GetConnectorDefinitionResponseContent;

export type GetGroupResponseContent = typeof GetGroupResponseContent.Type;

export const GetLoggerDefinitionResponseContent =
  GetConnectorDefinitionResponseContent;

export type GetLoggerDefinitionResponseContent =
  typeof GetLoggerDefinitionResponseContent.Type;

export const GetResourceDefinitionResponseContent =
  GetConnectorDefinitionResponseContent;

export type GetResourceDefinitionResponseContent =
  typeof GetResourceDefinitionResponseContent.Type;

export const GetSubscriptionDefinitionResponseContent =
  GetConnectorDefinitionResponseContent;

export type GetSubscriptionDefinitionResponseContent =
  typeof GetSubscriptionDefinitionResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const StartBulkDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AmznClientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ExecutionRoleArn: Schema_String,
    InputFileUri: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type StartBulkDeploymentRequest = typeof StartBulkDeploymentRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DefinitionInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastUpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    LatestVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LatestVersionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "DefinitionInformation" }),
);

export type DefinitionInformation = typeof DefinitionInformation.Type;

export const CreateCoreDefinitionVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      CoreDefinitionId: Schema_String,
      Cores: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Core))),
    }),
  );

export type CreateCoreDefinitionVersionRequest =
  typeof CreateCoreDefinitionVersionRequest.Type;

export const CoreDefinitionVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Cores: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Core))),
  }).annotate({ identifier: "CoreDefinitionVersion" }),
);

export type CoreDefinitionVersion = typeof CoreDefinitionVersion.Type;

export const CreateDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AmznClientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DeploymentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DeploymentType: DeploymentType,
    GroupId: Schema_String,
    GroupVersionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateDeploymentRequest = typeof CreateDeploymentRequest.Type;

export const GetDeploymentStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeploymentStatus: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      DeploymentType: Schema_optionalKey(
        optionalRestJsonMember(DeploymentType),
      ),
      ErrorDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ErrorDetail)),
      ),
      ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      UpdatedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDeploymentStatusResponseContent =
  typeof GetDeploymentStatusResponseContent.Type;

export const BulkDeploymentResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreatedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DeploymentArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DeploymentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DeploymentStatus: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DeploymentType: Schema_optionalKey(optionalRestJsonMember(DeploymentType)),
    ErrorDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorDetail)),
    ),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    GroupArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BulkDeploymentResult" }),
);

export type BulkDeploymentResult = typeof BulkDeploymentResult.Type;

export const Deployment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreatedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DeploymentArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DeploymentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DeploymentType: Schema_optionalKey(optionalRestJsonMember(DeploymentType)),
    GroupArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Deployment" }),
);

export type Deployment = typeof Deployment.Type;

export const CreateDeviceDefinitionVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      DeviceDefinitionId: Schema_String,
      Devices: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Device))),
    }),
  );

export type CreateDeviceDefinitionVersionRequest =
  typeof CreateDeviceDefinitionVersionRequest.Type;

export const DeviceDefinitionVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Devices: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Device))),
  }).annotate({ identifier: "DeviceDefinitionVersion" }),
);

export type DeviceDefinitionVersion = typeof DeviceDefinitionVersion.Type;

export const CreateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AmznClientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InitialVersion: Schema_optionalKey(optionalRestJsonMember(GroupVersion)),
    Name: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateGroupRequest = typeof CreateGroupRequest.Type;

export const GetGroupVersionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Definition: Schema_optionalKey(optionalRestJsonMember(GroupVersion)),
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetGroupVersionResponseContent =
  typeof GetGroupVersionResponseContent.Type;

export const CreateSoftwareUpdateJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      S3UrlSignerRole: Schema_String,
      SoftwareToUpdate: SoftwareToUpdate,
      UpdateAgentLogLevel: Schema_optionalKey(
        optionalRestJsonMember(UpdateAgentLogLevel),
      ),
      UpdateTargets: Schema_Array(Schema_String),
      UpdateTargetsArchitecture: UpdateTargetsArchitecture,
      UpdateTargetsOperatingSystem: UpdateTargetsOperatingSystem,
    }),
);

export type CreateSoftwareUpdateJobRequest =
  typeof CreateSoftwareUpdateJobRequest.Type;

export const CreateSubscriptionDefinitionVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      SubscriptionDefinitionId: Schema_String,
      Subscriptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Subscription)),
      ),
    }),
  );

export type CreateSubscriptionDefinitionVersionRequest =
  typeof CreateSubscriptionDefinitionVersionRequest.Type;

export const SubscriptionDefinitionVersion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Subscriptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Subscription)),
      ),
    }).annotate({ identifier: "SubscriptionDefinitionVersion" }),
);

export type SubscriptionDefinitionVersion =
  typeof SubscriptionDefinitionVersion.Type;

export const GetBulkDeploymentStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BulkDeploymentMetrics: Schema_optionalKey(
        optionalRestJsonMember(BulkDeploymentMetrics),
      ),
      BulkDeploymentStatus: Schema_optionalKey(
        optionalRestJsonMember(BulkDeploymentStatus),
      ),
      CreatedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ErrorDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ErrorDetail)),
      ),
      ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type GetBulkDeploymentStatusResponseContent =
  typeof GetBulkDeploymentStatusResponseContent.Type;

export const GetConnectivityInfoResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectivityInfo: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectivityInfo)),
      ),
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetConnectivityInfoResponseContent =
  typeof GetConnectivityInfoResponseContent.Type;

export const UpdateConnectivityInfoRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectivityInfo: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectivityInfo)),
      ),
      ThingName: Schema_String,
    }),
);

export type UpdateConnectivityInfoRequest =
  typeof UpdateConnectivityInfoRequest.Type;

export const ListBulkDeploymentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BulkDeployments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BulkDeployment)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBulkDeploymentsResponseContent =
  typeof ListBulkDeploymentsResponseContent.Type;

export const ListConnectorDefinitionVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Versions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VersionInformation)),
      ),
    }),
  );

export type ListConnectorDefinitionVersionsResponseContent =
  typeof ListConnectorDefinitionVersionsResponseContent.Type;

export const ListCoreDefinitionVersionsResponseContent =
  ListConnectorDefinitionVersionsResponseContent;

export type ListCoreDefinitionVersionsResponseContent =
  typeof ListCoreDefinitionVersionsResponseContent.Type;

export const ListDeviceDefinitionVersionsResponseContent =
  ListConnectorDefinitionVersionsResponseContent;

export type ListDeviceDefinitionVersionsResponseContent =
  typeof ListDeviceDefinitionVersionsResponseContent.Type;

export const ListFunctionDefinitionVersionsResponseContent =
  ListConnectorDefinitionVersionsResponseContent;

export type ListFunctionDefinitionVersionsResponseContent =
  typeof ListFunctionDefinitionVersionsResponseContent.Type;

export const ListGroupVersionsResponseContent =
  ListConnectorDefinitionVersionsResponseContent;

export type ListGroupVersionsResponseContent =
  typeof ListGroupVersionsResponseContent.Type;

export const ListLoggerDefinitionVersionsResponseContent =
  ListConnectorDefinitionVersionsResponseContent;

export type ListLoggerDefinitionVersionsResponseContent =
  typeof ListLoggerDefinitionVersionsResponseContent.Type;

export const ListResourceDefinitionVersionsResponseContent =
  ListConnectorDefinitionVersionsResponseContent;

export type ListResourceDefinitionVersionsResponseContent =
  typeof ListResourceDefinitionVersionsResponseContent.Type;

export const ListSubscriptionDefinitionVersionsResponseContent =
  ListConnectorDefinitionVersionsResponseContent;

export type ListSubscriptionDefinitionVersionsResponseContent =
  typeof ListSubscriptionDefinitionVersionsResponseContent.Type;

export const ListGroupCertificateAuthoritiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupCertificateAuthorities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GroupCertificateAuthorityProperties),
        ),
      ),
    }),
  );

export type ListGroupCertificateAuthoritiesResponseContent =
  typeof ListGroupCertificateAuthoritiesResponseContent.Type;

export const ListGroupsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GroupInformation)),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListGroupsResponseContent = typeof ListGroupsResponseContent.Type;

export const Connector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorArn: Schema_String,
    Id: Schema_String,
    Parameters: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
  }).annotate({ identifier: "Connector" }),
);

export type Connector = typeof Connector.Type;

export const Logger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Component: LoggerComponent,
    Id: Schema_String,
    Level: LoggerLevel,
    Space: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Type: LoggerType,
  }).annotate({ identifier: "Logger" }),
);

export type Logger = typeof Logger.Type;

export const TelemetryConfigurationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Telemetry: Telemetry,
    }).annotate({ identifier: "TelemetryConfigurationUpdate" }),
);

export type TelemetryConfigurationUpdate =
  typeof TelemetryConfigurationUpdate.Type;

export const FunctionDefaultExecutionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IsolationMode: Schema_optionalKey(
        optionalRestJsonMember(FunctionIsolationMode),
      ),
      RunAs: Schema_optionalKey(optionalRestJsonMember(FunctionRunAsConfig)),
    }).annotate({ identifier: "FunctionDefaultExecutionConfig" }),
);

export type FunctionDefaultExecutionConfig =
  typeof FunctionDefaultExecutionConfig.Type;

export const FunctionExecutionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IsolationMode: Schema_optionalKey(
      optionalRestJsonMember(FunctionIsolationMode),
    ),
    RunAs: Schema_optionalKey(optionalRestJsonMember(FunctionRunAsConfig)),
  }).annotate({ identifier: "FunctionExecutionConfig" }),
);

export type FunctionExecutionConfig = typeof FunctionExecutionConfig.Type;

export const TelemetryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfigurationSyncStatus: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationSyncStatus),
    ),
    Telemetry: Telemetry,
  }).annotate({ identifier: "TelemetryConfiguration" }),
);

export type TelemetryConfiguration = typeof TelemetryConfiguration.Type;

export const LocalDeviceResourceData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupOwnerSetting: Schema_optionalKey(
      optionalRestJsonMember(GroupOwnerSetting),
    ),
    SourcePath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LocalDeviceResourceData" }),
);

export type LocalDeviceResourceData = typeof LocalDeviceResourceData.Type;

export const LocalVolumeResourceData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    GroupOwnerSetting: Schema_optionalKey(
      optionalRestJsonMember(GroupOwnerSetting),
    ),
    SourcePath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LocalVolumeResourceData" }),
);

export type LocalVolumeResourceData = typeof LocalVolumeResourceData.Type;

export const ResourceAccessPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Permission: Schema_optionalKey(optionalRestJsonMember(Permission)),
    ResourceId: Schema_String,
  }).annotate({ identifier: "ResourceAccessPolicy" }),
);

export type ResourceAccessPolicy = typeof ResourceAccessPolicy.Type;

export const ResourceDownloadOwnerSetting = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GroupOwner: Schema_String,
      GroupPermission: Permission,
    }).annotate({ identifier: "ResourceDownloadOwnerSetting" }),
);

export type ResourceDownloadOwnerSetting =
  typeof ResourceDownloadOwnerSetting.Type;

export const ListConnectorDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Definitions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DefinitionInformation)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConnectorDefinitionsResponseContent =
  typeof ListConnectorDefinitionsResponseContent.Type;

export const ListCoreDefinitionsResponseContent =
  ListConnectorDefinitionsResponseContent;

export type ListCoreDefinitionsResponseContent =
  typeof ListCoreDefinitionsResponseContent.Type;

export const ListDeviceDefinitionsResponseContent =
  ListConnectorDefinitionsResponseContent;

export type ListDeviceDefinitionsResponseContent =
  typeof ListDeviceDefinitionsResponseContent.Type;

export const ListFunctionDefinitionsResponseContent =
  ListConnectorDefinitionsResponseContent;

export type ListFunctionDefinitionsResponseContent =
  typeof ListFunctionDefinitionsResponseContent.Type;

export const ListLoggerDefinitionsResponseContent =
  ListConnectorDefinitionsResponseContent;

export type ListLoggerDefinitionsResponseContent =
  typeof ListLoggerDefinitionsResponseContent.Type;

export const ListResourceDefinitionsResponseContent =
  ListConnectorDefinitionsResponseContent;

export type ListResourceDefinitionsResponseContent =
  typeof ListResourceDefinitionsResponseContent.Type;

export const ListSubscriptionDefinitionsResponseContent =
  ListConnectorDefinitionsResponseContent;

export type ListSubscriptionDefinitionsResponseContent =
  typeof ListSubscriptionDefinitionsResponseContent.Type;

export const CreateCoreDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      InitialVersion: Schema_optionalKey(
        optionalRestJsonMember(CoreDefinitionVersion),
      ),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateCoreDefinitionRequest =
  typeof CreateCoreDefinitionRequest.Type;

export const GetCoreDefinitionVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Definition: Schema_optionalKey(
        optionalRestJsonMember(CoreDefinitionVersion),
      ),
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetCoreDefinitionVersionResponseContent =
  typeof GetCoreDefinitionVersionResponseContent.Type;

export const ListBulkDeploymentDetailedReportsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Deployments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BulkDeploymentResult)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBulkDeploymentDetailedReportsResponseContent =
  typeof ListBulkDeploymentDetailedReportsResponseContent.Type;

export const ListDeploymentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Deployments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Deployment)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDeploymentsResponseContent =
  typeof ListDeploymentsResponseContent.Type;

export const CreateDeviceDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      InitialVersion: Schema_optionalKey(
        optionalRestJsonMember(DeviceDefinitionVersion),
      ),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateDeviceDefinitionRequest =
  typeof CreateDeviceDefinitionRequest.Type;

export const GetDeviceDefinitionVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Definition: Schema_optionalKey(
        optionalRestJsonMember(DeviceDefinitionVersion),
      ),
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDeviceDefinitionVersionResponseContent =
  typeof GetDeviceDefinitionVersionResponseContent.Type;

export const CreateSubscriptionDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      InitialVersion: Schema_optionalKey(
        optionalRestJsonMember(SubscriptionDefinitionVersion),
      ),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateSubscriptionDefinitionRequest =
  typeof CreateSubscriptionDefinitionRequest.Type;

export const GetSubscriptionDefinitionVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Definition: Schema_optionalKey(
        optionalRestJsonMember(SubscriptionDefinitionVersion),
      ),
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetSubscriptionDefinitionVersionResponseContent =
  typeof GetSubscriptionDefinitionVersionResponseContent.Type;

export const CreateConnectorDefinitionVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ConnectorDefinitionId: Schema_String,
      Connectors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Connector)),
      ),
    }),
  );

export type CreateConnectorDefinitionVersionRequest =
  typeof CreateConnectorDefinitionVersionRequest.Type;

export const ConnectorDefinitionVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Connectors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Connector)),
    ),
  }).annotate({ identifier: "ConnectorDefinitionVersion" }),
);

export type ConnectorDefinitionVersion = typeof ConnectorDefinitionVersion.Type;

export const CreateLoggerDefinitionVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      LoggerDefinitionId: Schema_String,
      Loggers: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Logger))),
    }),
  );

export type CreateLoggerDefinitionVersionRequest =
  typeof CreateLoggerDefinitionVersionRequest.Type;

export const LoggerDefinitionVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Loggers: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Logger))),
  }).annotate({ identifier: "LoggerDefinitionVersion" }),
);

export type LoggerDefinitionVersion = typeof LoggerDefinitionVersion.Type;

export const UpdateThingRuntimeConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TelemetryConfiguration: Schema_optionalKey(
        optionalRestJsonMember(TelemetryConfigurationUpdate),
      ),
      ThingName: Schema_String,
    }),
  );

export type UpdateThingRuntimeConfigurationRequest =
  typeof UpdateThingRuntimeConfigurationRequest.Type;

export const FunctionDefaultConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Execution: Schema_optionalKey(
      optionalRestJsonMember(FunctionDefaultExecutionConfig),
    ),
  }).annotate({ identifier: "FunctionDefaultConfig" }),
);

export type FunctionDefaultConfig = typeof FunctionDefaultConfig.Type;

export const RuntimeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TelemetryConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TelemetryConfiguration),
    ),
  }).annotate({ identifier: "RuntimeConfiguration" }),
);

export type RuntimeConfiguration = typeof RuntimeConfiguration.Type;

export const FunctionConfigurationEnvironment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccessSysfs: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Execution: Schema_optionalKey(
        optionalRestJsonMember(FunctionExecutionConfig),
      ),
      ResourceAccessPolicies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceAccessPolicy)),
      ),
      Variables: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    }).annotate({ identifier: "FunctionConfigurationEnvironment" }),
  );

export type FunctionConfigurationEnvironment =
  typeof FunctionConfigurationEnvironment.Type;

export const S3MachineLearningModelResourceData =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DestinationPath: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      OwnerSetting: Schema_optionalKey(
        optionalRestJsonMember(ResourceDownloadOwnerSetting),
      ),
      S3Uri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "S3MachineLearningModelResourceData" }),
  );

export type S3MachineLearningModelResourceData =
  typeof S3MachineLearningModelResourceData.Type;

export const SageMakerMachineLearningModelResourceData =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DestinationPath: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      OwnerSetting: Schema_optionalKey(
        optionalRestJsonMember(ResourceDownloadOwnerSetting),
      ),
      SageMakerJobArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "SageMakerMachineLearningModelResourceData" }),
  );

export type SageMakerMachineLearningModelResourceData =
  typeof SageMakerMachineLearningModelResourceData.Type;

export const CreateConnectorDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      InitialVersion: Schema_optionalKey(
        optionalRestJsonMember(ConnectorDefinitionVersion),
      ),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateConnectorDefinitionRequest =
  typeof CreateConnectorDefinitionRequest.Type;

export const GetConnectorDefinitionVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Definition: Schema_optionalKey(
        optionalRestJsonMember(ConnectorDefinitionVersion),
      ),
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetConnectorDefinitionVersionResponseContent =
  typeof GetConnectorDefinitionVersionResponseContent.Type;

export const CreateLoggerDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      InitialVersion: Schema_optionalKey(
        optionalRestJsonMember(LoggerDefinitionVersion),
      ),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateLoggerDefinitionRequest =
  typeof CreateLoggerDefinitionRequest.Type;

export const GetLoggerDefinitionVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Definition: Schema_optionalKey(
        optionalRestJsonMember(LoggerDefinitionVersion),
      ),
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetLoggerDefinitionVersionResponseContent =
  typeof GetLoggerDefinitionVersionResponseContent.Type;

export const GetThingRuntimeConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuntimeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RuntimeConfiguration),
      ),
    }),
  );

export type GetThingRuntimeConfigurationResponseContent =
  typeof GetThingRuntimeConfigurationResponseContent.Type;

export const FunctionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EncodingType: Schema_optionalKey(optionalRestJsonMember(EncodingType)),
    Environment: Schema_optionalKey(
      optionalRestJsonMember(FunctionConfigurationEnvironment),
    ),
    ExecArgs: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Executable: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MemorySize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Pinned: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Timeout: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    FunctionRuntimeOverride: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "FunctionConfiguration" }),
);

export type FunctionConfiguration = typeof FunctionConfiguration.Type;

export const ResourceDataContainer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LocalDeviceResourceData: Schema_optionalKey(
      optionalRestJsonMember(LocalDeviceResourceData),
    ),
    LocalVolumeResourceData: Schema_optionalKey(
      optionalRestJsonMember(LocalVolumeResourceData),
    ),
    S3MachineLearningModelResourceData: Schema_optionalKey(
      optionalRestJsonMember(S3MachineLearningModelResourceData),
    ),
    SageMakerMachineLearningModelResourceData: Schema_optionalKey(
      optionalRestJsonMember(SageMakerMachineLearningModelResourceData),
    ),
    SecretsManagerSecretResourceData: Schema_optionalKey(
      optionalRestJsonMember(SecretsManagerSecretResourceData),
    ),
  }).annotate({ identifier: "ResourceDataContainer" }),
);

export type ResourceDataContainer = typeof ResourceDataContainer.Type;

export const Function1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FunctionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FunctionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(FunctionConfiguration),
    ),
    Id: Schema_String,
  }).annotate({ identifier: "Function" }),
);

export type Function1 = typeof Function1.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String,
    Name: Schema_String,
    ResourceDataContainer: ResourceDataContainer,
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const CreateFunctionDefinitionVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      DefaultConfig: Schema_optionalKey(
        optionalRestJsonMember(FunctionDefaultConfig),
      ),
      FunctionDefinitionId: Schema_String,
      Functions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Function1)),
      ),
    }),
  );

export type CreateFunctionDefinitionVersionRequest =
  typeof CreateFunctionDefinitionVersionRequest.Type;

export const FunctionDefinitionVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DefaultConfig: Schema_optionalKey(
      optionalRestJsonMember(FunctionDefaultConfig),
    ),
    Functions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Function1)),
    ),
  }).annotate({ identifier: "FunctionDefinitionVersion" }),
);

export type FunctionDefinitionVersion = typeof FunctionDefinitionVersion.Type;

export const CreateResourceDefinitionVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ResourceDefinitionId: Schema_String,
      Resources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Resource)),
      ),
    }),
  );

export type CreateResourceDefinitionVersionRequest =
  typeof CreateResourceDefinitionVersionRequest.Type;

export const ResourceDefinitionVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Resources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Resource)),
    ),
  }).annotate({ identifier: "ResourceDefinitionVersion" }),
);

export type ResourceDefinitionVersion = typeof ResourceDefinitionVersion.Type;

export const CreateFunctionDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      InitialVersion: Schema_optionalKey(
        optionalRestJsonMember(FunctionDefinitionVersion),
      ),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateFunctionDefinitionRequest =
  typeof CreateFunctionDefinitionRequest.Type;

export const GetFunctionDefinitionVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Definition: Schema_optionalKey(
        optionalRestJsonMember(FunctionDefinitionVersion),
      ),
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetFunctionDefinitionVersionResponseContent =
  typeof GetFunctionDefinitionVersionResponseContent.Type;

export const CreateResourceDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AmznClientToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      InitialVersion: Schema_optionalKey(
        optionalRestJsonMember(ResourceDefinitionVersion),
      ),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateResourceDefinitionRequest =
  typeof CreateResourceDefinitionRequest.Type;

export const GetResourceDefinitionVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Definition: Schema_optionalKey(
        optionalRestJsonMember(ResourceDefinitionVersion),
      ),
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetResourceDefinitionVersionResponseContent =
  typeof GetResourceDefinitionVersionResponseContent.Type;

import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

export const ecsService: AwsServiceDefinition = {
  service: "com.amazonaws.ecs#AmazonEC2ContainerServiceV20141113",
  version: "2014-11-13",
  protocol: "awsJson1_1",
  signingName: "ecs",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ecs.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ecs.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ecs.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ecs.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ecs.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ecs.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ecs-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ecs-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ecs-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ecs-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ecs-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ecs-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ecs.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ecs.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ecs.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ecs.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ecs.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ecs.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ecs-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ecs-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ecs-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ecs-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ecs-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ecs-fips.{region}.api.amazonwebservices.eu",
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

const ecsErrorClientException = {
  name: "ClientException",
  retryable: null,
  schema: Schemas.ClientException,
};

const ecsErrorClusterNotFoundException = {
  name: "ClusterNotFoundException",
  retryable: null,
  schema: Schemas.ClusterNotFoundException,
};

const ecsErrorGatewayNotFoundException = {
  name: "GatewayNotFoundException",
  retryable: null,
  schema: Schemas.GatewayNotFoundException,
};

const ecsErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas.InvalidParameterException,
};

const ecsErrorUnsupportedFeatureException = {
  name: "UnsupportedFeatureException",
  retryable: null,
  schema: Schemas.UnsupportedFeatureException,
};

const ecsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const ecsErrorServerException = {
  name: "ServerException",
  retryable: null,
  schema: Schemas.ServerException,
};

const ecsErrorServiceDeploymentNotFoundException = {
  name: "ServiceDeploymentNotFoundException",
  retryable: null,
  schema: Schemas.ServiceDeploymentNotFoundException,
};

const ecsErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const ecsErrorUpdateInProgressException = {
  name: "UpdateInProgressException",
  retryable: null,
  schema: Schemas.UpdateInProgressException,
};

const ecsErrorNamespaceNotFoundException = {
  name: "NamespaceNotFoundException",
  retryable: null,
  schema: Schemas.NamespaceNotFoundException,
};

const ecsErrorPlatformUnknownException = {
  name: "PlatformUnknownException",
  retryable: null,
  schema: Schemas.PlatformUnknownException,
};

const ecsErrorPlatformTaskDefinitionIncompatibilityException = {
  name: "PlatformTaskDefinitionIncompatibilityException",
  retryable: null,
  schema: Schemas.PlatformTaskDefinitionIncompatibilityException,
};

const ecsErrorServiceNotActiveException = {
  name: "ServiceNotActiveException",
  retryable: null,
  schema: Schemas.ServiceNotActiveException,
};

const ecsErrorServiceNotFoundException = {
  name: "ServiceNotFoundException",
  retryable: null,
  schema: Schemas.ServiceNotFoundException,
};

const ecsErrorTargetNotFoundException = {
  name: "TargetNotFoundException",
  retryable: null,
  schema: Schemas.TargetNotFoundException,
};

const ecsErrorClusterContainsCapacityProviderException = {
  name: "ClusterContainsCapacityProviderException",
  retryable: null,
  schema: Schemas.ClusterContainsCapacityProviderException,
};

const ecsErrorClusterContainsContainerInstancesException = {
  name: "ClusterContainsContainerInstancesException",
  retryable: null,
  schema: Schemas.ClusterContainsContainerInstancesException,
};

const ecsErrorClusterContainsServicesException = {
  name: "ClusterContainsServicesException",
  retryable: null,
  schema: Schemas.ClusterContainsServicesException,
};

const ecsErrorClusterContainsTasksException = {
  name: "ClusterContainsTasksException",
  retryable: null,
  schema: Schemas.ClusterContainsTasksException,
};

const ecsErrorDaemonNotActiveException = {
  name: "DaemonNotActiveException",
  retryable: null,
  schema: Schemas.DaemonNotActiveException,
};

const ecsErrorDaemonNotFoundException = {
  name: "DaemonNotFoundException",
  retryable: null,
  schema: Schemas.DaemonNotFoundException,
};

const ecsErrorTaskSetNotFoundException = {
  name: "TaskSetNotFoundException",
  retryable: null,
  schema: Schemas.TaskSetNotFoundException,
};

const ecsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const ecsErrorTargetNotConnectedException = {
  name: "TargetNotConnectedException",
  retryable: null,
  schema: Schemas.TargetNotConnectedException,
};

const ecsErrorAttributeLimitExceededException = {
  name: "AttributeLimitExceededException",
  retryable: null,
  schema: Schemas.AttributeLimitExceededException,
};

const ecsErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas.ResourceInUseException,
};

const ecsErrorBlockedException = {
  name: "BlockedException",
  retryable: null,
  schema: Schemas.BlockedException,
};

const ecsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const ecsErrorMissingVersionException = {
  name: "MissingVersionException",
  retryable: null,
  schema: Schemas.MissingVersionException,
};

const ecsErrorNoUpdateAvailableException = {
  name: "NoUpdateAvailableException",
  retryable: null,
  schema: Schemas.NoUpdateAvailableException,
};

const associateGatewayWithClusterOperation = () =>
  ({
    name: "AssociateGatewayWithCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.AssociateGatewayWithCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AssociateGatewayWithClusterRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateGatewayWithClusterRequest,
    output: Schemas.AssociateGatewayWithClusterResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorGatewayNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const continueServiceDeploymentOperation = () =>
  ({
    name: "ContinueServiceDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.ContinueServiceDeployment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ContinueServiceDeploymentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ContinueServiceDeploymentRequest,
    output: Schemas.ContinueServiceDeploymentResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorServiceDeploymentNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const createCapacityProviderOperation = () =>
  ({
    name: "CreateCapacityProvider",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.CreateCapacityProvider",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateCapacityProviderRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateCapacityProviderRequest,
    output: Schemas.CreateCapacityProviderResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorLimitExceededException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorUpdateInProgressException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const createClusterOperation = () =>
  ({
    name: "CreateCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.CreateCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateClusterRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateClusterRequest,
    output: Schemas.CreateClusterResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorNamespaceNotFoundException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const createDaemonOperation = () =>
  ({
    name: "CreateDaemon",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.CreateDaemon",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateDaemonRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateDaemonRequest,
    output: Schemas.CreateDaemonResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorPlatformUnknownException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const createExpressGatewayServiceOperation = () =>
  ({
    name: "CreateExpressGatewayService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.CreateExpressGatewayService",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateExpressGatewayServiceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateExpressGatewayServiceRequest,
    output: Schemas.CreateExpressGatewayServiceResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorPlatformTaskDefinitionIncompatibilityException,
      ecsErrorPlatformUnknownException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const createGatewayOperation = () =>
  ({
    name: "CreateGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.CreateGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas.CreateGatewayRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateGatewayRequest,
    output: Schemas.CreateGatewayResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const createServiceOperation = () =>
  ({
    name: "CreateService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.CreateService",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateServiceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateServiceRequest,
    output: Schemas.CreateServiceResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorNamespaceNotFoundException,
      ecsErrorPlatformTaskDefinitionIncompatibilityException,
      ecsErrorPlatformUnknownException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const createTaskSetOperation = () =>
  ({
    name: "CreateTaskSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.CreateTaskSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateTaskSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateTaskSetRequest,
    output: Schemas.CreateTaskSetResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorLimitExceededException,
      ecsErrorNamespaceNotFoundException,
      ecsErrorPlatformTaskDefinitionIncompatibilityException,
      ecsErrorPlatformUnknownException,
      ecsErrorServiceNotActiveException,
      ecsErrorServiceNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const deleteAccountSettingOperation = () =>
  ({
    name: "DeleteAccountSetting",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteAccountSetting",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteAccountSettingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteAccountSettingRequest,
    output: Schemas.DeleteAccountSettingResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const deleteAttributesOperation = () =>
  ({
    name: "DeleteAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteAttributesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteAttributesRequest,
    output: Schemas.DeleteAttributesResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorTargetNotFoundException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const deleteCapacityProviderOperation = () =>
  ({
    name: "DeleteCapacityProvider",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DeleteCapacityProvider",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteCapacityProviderRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteCapacityProviderRequest,
    output: Schemas.DeleteCapacityProviderResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorUpdateInProgressException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const deleteClusterOperation = () =>
  ({
    name: "DeleteCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteClusterRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteClusterRequest,
    output: Schemas.DeleteClusterResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterContainsCapacityProviderException,
      ecsErrorClusterContainsContainerInstancesException,
      ecsErrorClusterContainsServicesException,
      ecsErrorClusterContainsTasksException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUpdateInProgressException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const deleteDaemonOperation = () =>
  ({
    name: "DeleteDaemon",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteDaemon",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteDaemonRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteDaemonRequest,
    output: Schemas.DeleteDaemonResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorDaemonNotActiveException,
      ecsErrorDaemonNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const deleteDaemonTaskDefinitionOperation = () =>
  ({
    name: "DeleteDaemonTaskDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DeleteDaemonTaskDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteDaemonTaskDefinitionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteDaemonTaskDefinitionRequest,
    output: Schemas.DeleteDaemonTaskDefinitionResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const deleteExpressGatewayServiceOperation = () =>
  ({
    name: "DeleteExpressGatewayService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DeleteExpressGatewayService",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteExpressGatewayServiceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteExpressGatewayServiceRequest,
    output: Schemas.DeleteExpressGatewayServiceResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorServiceNotActiveException,
      ecsErrorServiceNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const deleteGatewayOperation = () =>
  ({
    name: "DeleteGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteGatewayRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteGatewayRequest,
    output: Schemas.DeleteGatewayResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorGatewayNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const deleteServiceOperation = () =>
  ({
    name: "DeleteService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteService",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteServiceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteServiceRequest,
    output: Schemas.DeleteServiceResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorServiceNotFoundException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const deleteTaskDefinitionsOperation = () =>
  ({
    name: "DeleteTaskDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DeleteTaskDefinitions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteTaskDefinitionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteTaskDefinitionsRequest,
    output: Schemas.DeleteTaskDefinitionsResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const deleteTaskSetOperation = () =>
  ({
    name: "DeleteTaskSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DeleteTaskSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteTaskSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteTaskSetRequest,
    output: Schemas.DeleteTaskSetResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorLimitExceededException,
      ecsErrorServiceNotActiveException,
      ecsErrorServiceNotFoundException,
      ecsErrorTaskSetNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const deregisterContainerInstanceOperation = () =>
  ({
    name: "DeregisterContainerInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DeregisterContainerInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeregisterContainerInstanceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeregisterContainerInstanceRequest,
    output: Schemas.DeregisterContainerInstanceResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const deregisterTaskDefinitionOperation = () =>
  ({
    name: "DeregisterTaskDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DeregisterTaskDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeregisterTaskDefinitionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeregisterTaskDefinitionRequest,
    output: Schemas.DeregisterTaskDefinitionResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeCapacityProvidersOperation = () =>
  ({
    name: "DescribeCapacityProviders",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DescribeCapacityProviders",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeCapacityProvidersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeCapacityProvidersRequest,
    output: Schemas.DescribeCapacityProvidersResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeClustersOperation = () =>
  ({
    name: "DescribeClusters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeClusters",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeClustersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeClustersRequest,
    output: Schemas.DescribeClustersResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeContainerInstancesOperation = () =>
  ({
    name: "DescribeContainerInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DescribeContainerInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeContainerInstancesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeContainerInstancesRequest,
    output: Schemas.DescribeContainerInstancesResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeDaemonOperation = () =>
  ({
    name: "DescribeDaemon",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeDaemon",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeDaemonRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeDaemonRequest,
    output: Schemas.DescribeDaemonResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorDaemonNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeDaemonDeploymentsOperation = () =>
  ({
    name: "DescribeDaemonDeployments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DescribeDaemonDeployments",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeDaemonDeploymentsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeDaemonDeploymentsRequest,
    output: Schemas.DescribeDaemonDeploymentsResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeDaemonRevisionsOperation = () =>
  ({
    name: "DescribeDaemonRevisions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DescribeDaemonRevisions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeDaemonRevisionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeDaemonRevisionsRequest,
    output: Schemas.DescribeDaemonRevisionsResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeDaemonTaskDefinitionOperation = () =>
  ({
    name: "DescribeDaemonTaskDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DescribeDaemonTaskDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeDaemonTaskDefinitionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeDaemonTaskDefinitionRequest,
    output: Schemas.DescribeDaemonTaskDefinitionResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeExpressGatewayServiceOperation = () =>
  ({
    name: "DescribeExpressGatewayService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DescribeExpressGatewayService",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeExpressGatewayServiceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeExpressGatewayServiceRequest,
    output: Schemas.DescribeExpressGatewayServiceResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorResourceNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeGatewayOperation = () =>
  ({
    name: "DescribeGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeGatewayRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeGatewayRequest,
    output: Schemas.DescribeGatewayResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorGatewayNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeGatewayResourcesOperation = () =>
  ({
    name: "DescribeGatewayResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DescribeGatewayResources",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeGatewayResourcesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeGatewayResourcesRequest,
    output: Schemas.DescribeGatewayResourcesResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorGatewayNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeGatewayRouteOperation = () =>
  ({
    name: "DescribeGatewayRoute",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeGatewayRoute",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeGatewayRouteRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeGatewayRouteRequest,
    output: Schemas.DescribeGatewayRouteResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorResourceNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeServiceDeploymentsOperation = () =>
  ({
    name: "DescribeServiceDeployments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DescribeServiceDeployments",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeServiceDeploymentsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeServiceDeploymentsRequest,
    output: Schemas.DescribeServiceDeploymentsResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorServiceNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeServiceRevisionsOperation = () =>
  ({
    name: "DescribeServiceRevisions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DescribeServiceRevisions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeServiceRevisionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeServiceRevisionsRequest,
    output: Schemas.DescribeServiceRevisionsResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorServiceNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeServicesOperation = () =>
  ({
    name: "DescribeServices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeServices",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeServicesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeServicesRequest,
    output: Schemas.DescribeServicesResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeTaskDefinitionOperation = () =>
  ({
    name: "DescribeTaskDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DescribeTaskDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeTaskDefinitionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeTaskDefinitionRequest,
    output: Schemas.DescribeTaskDefinitionResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeTaskSetsOperation = () =>
  ({
    name: "DescribeTaskSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeTaskSets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeTaskSetsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeTaskSetsRequest,
    output: Schemas.DescribeTaskSetsResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorServiceNotActiveException,
      ecsErrorServiceNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const describeTasksOperation = () =>
  ({
    name: "DescribeTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DescribeTasks",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeTasksRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeTasksRequest,
    output: Schemas.DescribeTasksResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const disassociateGatewayFromClusterOperation = () =>
  ({
    name: "DisassociateGatewayFromCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.DisassociateGatewayFromCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DisassociateGatewayFromClusterRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisassociateGatewayFromClusterRequest,
    output: Schemas.DisassociateGatewayFromClusterResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorGatewayNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorResourceNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const discoverPollEndpointOperation = () =>
  ({
    name: "DiscoverPollEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.DiscoverPollEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DiscoverPollEndpointRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DiscoverPollEndpointRequest,
    output: Schemas.DiscoverPollEndpointResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const executeCommandOperation = () =>
  ({
    name: "ExecuteCommand",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.ExecuteCommand",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ExecuteCommandRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ExecuteCommandRequest,
    output: Schemas.ExecuteCommandResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorTargetNotConnectedException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const getTaskProtectionOperation = () =>
  ({
    name: "GetTaskProtection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.GetTaskProtection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetTaskProtectionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetTaskProtectionRequest,
    output: Schemas.GetTaskProtectionResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorResourceNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listAccountSettingsOperation = () =>
  ({
    name: "ListAccountSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListAccountSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListAccountSettingsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAccountSettingsRequest,
    output: Schemas.ListAccountSettingsResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listAttributesOperation = () =>
  ({
    name: "ListAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListAttributesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAttributesRequest,
    output: Schemas.ListAttributesResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listClustersOperation = () =>
  ({
    name: "ListClusters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListClusters",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListClustersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListClustersRequest,
    output: Schemas.ListClustersResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listContainerInstancesOperation = () =>
  ({
    name: "ListContainerInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.ListContainerInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListContainerInstancesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListContainerInstancesRequest,
    output: Schemas.ListContainerInstancesResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listDaemonDeploymentsOperation = () =>
  ({
    name: "ListDaemonDeployments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.ListDaemonDeployments",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListDaemonDeploymentsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDaemonDeploymentsRequest,
    output: Schemas.ListDaemonDeploymentsResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listDaemonTaskDefinitionsOperation = () =>
  ({
    name: "ListDaemonTaskDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.ListDaemonTaskDefinitions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListDaemonTaskDefinitionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDaemonTaskDefinitionsRequest,
    output: Schemas.ListDaemonTaskDefinitionsResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listDaemonsOperation = () =>
  ({
    name: "ListDaemons",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListDaemons",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListDaemonsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDaemonsRequest,
    output: Schemas.ListDaemonsResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listGatewayClusterAssociationsOperation = () =>
  ({
    name: "ListGatewayClusterAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.ListGatewayClusterAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListGatewayClusterAssociationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListGatewayClusterAssociationsRequest,
    output: Schemas.ListGatewayClusterAssociationsResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listGatewayRoutesOperation = () =>
  ({
    name: "ListGatewayRoutes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListGatewayRoutes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListGatewayRoutesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListGatewayRoutesRequest,
    output: Schemas.ListGatewayRoutesResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorGatewayNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listGatewaysOperation = () =>
  ({
    name: "ListGateways",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListGateways",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListGatewaysRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListGatewaysRequest,
    output: Schemas.ListGatewaysResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listServiceDeploymentsOperation = () =>
  ({
    name: "ListServiceDeployments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.ListServiceDeployments",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListServiceDeploymentsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListServiceDeploymentsRequest,
    output: Schemas.ListServiceDeploymentsResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorServiceNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listServicesOperation = () =>
  ({
    name: "ListServices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListServices",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListServicesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListServicesRequest,
    output: Schemas.ListServicesResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listServicesByNamespaceOperation = () =>
  ({
    name: "ListServicesByNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.ListServicesByNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListServicesByNamespaceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListServicesByNamespaceRequest,
    output: Schemas.ListServicesByNamespaceResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorNamespaceNotFoundException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListTagsForResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listTaskDefinitionFamiliesOperation = () =>
  ({
    name: "ListTaskDefinitionFamilies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.ListTaskDefinitionFamilies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListTaskDefinitionFamiliesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTaskDefinitionFamiliesRequest,
    output: Schemas.ListTaskDefinitionFamiliesResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listTaskDefinitionsOperation = () =>
  ({
    name: "ListTaskDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListTaskDefinitions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListTaskDefinitionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTaskDefinitionsRequest,
    output: Schemas.ListTaskDefinitionsResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const listTasksOperation = () =>
  ({
    name: "ListTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.ListTasks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListTasksRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTasksRequest,
    output: Schemas.ListTasksResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorServiceNotFoundException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const putAccountSettingOperation = () =>
  ({
    name: "PutAccountSetting",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.PutAccountSetting",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutAccountSettingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutAccountSettingRequest,
    output: Schemas.PutAccountSettingResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const putAccountSettingDefaultOperation = () =>
  ({
    name: "PutAccountSettingDefault",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.PutAccountSettingDefault",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutAccountSettingDefaultRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutAccountSettingDefaultRequest,
    output: Schemas.PutAccountSettingDefaultResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const putAttributesOperation = () =>
  ({
    name: "PutAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.PutAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutAttributesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutAttributesRequest,
    output: Schemas.PutAttributesResponse,
    errors: [
      ecsErrorAttributeLimitExceededException,
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorTargetNotFoundException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const putClusterCapacityProvidersOperation = () =>
  ({
    name: "PutClusterCapacityProviders",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.PutClusterCapacityProviders",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutClusterCapacityProvidersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutClusterCapacityProvidersRequest,
    output: Schemas.PutClusterCapacityProvidersResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorResourceInUseException,
      ecsErrorUpdateInProgressException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const registerContainerInstanceOperation = () =>
  ({
    name: "RegisterContainerInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.RegisterContainerInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RegisterContainerInstanceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RegisterContainerInstanceRequest,
    output: Schemas.RegisterContainerInstanceResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const registerDaemonTaskDefinitionOperation = () =>
  ({
    name: "RegisterDaemonTaskDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.RegisterDaemonTaskDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RegisterDaemonTaskDefinitionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RegisterDaemonTaskDefinitionRequest,
    output: Schemas.RegisterDaemonTaskDefinitionResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorLimitExceededException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const registerTaskDefinitionOperation = () =>
  ({
    name: "RegisterTaskDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.RegisterTaskDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RegisterTaskDefinitionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RegisterTaskDefinitionRequest,
    output: Schemas.RegisterTaskDefinitionResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorInvalidParameterException,
      ecsErrorLimitExceededException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const runTaskOperation = () =>
  ({
    name: "RunTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.RunTask",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas.RunTaskRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RunTaskRequest,
    output: Schemas.RunTaskResponse,
    errors: [
      ecsErrorBlockedException,
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorConflictException,
      ecsErrorInvalidParameterException,
      ecsErrorPlatformTaskDefinitionIncompatibilityException,
      ecsErrorPlatformUnknownException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const startTaskOperation = () =>
  ({
    name: "StartTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.StartTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartTaskRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartTaskRequest,
    output: Schemas.StartTaskResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorNamespaceNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const stopServiceDeploymentOperation = () =>
  ({
    name: "StopServiceDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.StopServiceDeployment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StopServiceDeploymentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StopServiceDeploymentRequest,
    output: Schemas.StopServiceDeploymentResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorConflictException,
      ecsErrorInvalidParameterException,
      ecsErrorServiceDeploymentNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const stopTaskOperation = () =>
  ({
    name: "StopTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.StopTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StopTaskRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StopTaskRequest,
    output: Schemas.StopTaskResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const submitAttachmentStateChangesOperation = () =>
  ({
    name: "SubmitAttachmentStateChanges",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.SubmitAttachmentStateChanges",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SubmitAttachmentStateChangesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SubmitAttachmentStateChangesRequest,
    output: Schemas.SubmitAttachmentStateChangesResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const submitContainerStateChangeOperation = () =>
  ({
    name: "SubmitContainerStateChange",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.SubmitContainerStateChange",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SubmitContainerStateChangeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SubmitContainerStateChangeRequest,
    output: Schemas.SubmitContainerStateChangeResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const submitTaskStateChangeOperation = () =>
  ({
    name: "SubmitTaskStateChange",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.SubmitTaskStateChange",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SubmitTaskStateChangeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SubmitTaskStateChangeRequest,
    output: Schemas.SubmitTaskStateChangeResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.TagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorLimitExceededException,
      ecsErrorResourceNotFoundException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UntagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorResourceNotFoundException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const updateCapacityProviderOperation = () =>
  ({
    name: "UpdateCapacityProvider",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.UpdateCapacityProvider",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateCapacityProviderRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateCapacityProviderRequest,
    output: Schemas.UpdateCapacityProviderResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const updateClusterOperation = () =>
  ({
    name: "UpdateCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateClusterRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateClusterRequest,
    output: Schemas.UpdateClusterResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorNamespaceNotFoundException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const updateClusterSettingsOperation = () =>
  ({
    name: "UpdateClusterSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.UpdateClusterSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateClusterSettingsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateClusterSettingsRequest,
    output: Schemas.UpdateClusterSettingsResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUpdateInProgressException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const updateContainerAgentOperation = () =>
  ({
    name: "UpdateContainerAgent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateContainerAgent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateContainerAgentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateContainerAgentRequest,
    output: Schemas.UpdateContainerAgentResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorMissingVersionException,
      ecsErrorNoUpdateAvailableException,
      ecsErrorUpdateInProgressException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const updateContainerInstancesStateOperation = () =>
  ({
    name: "UpdateContainerInstancesState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.UpdateContainerInstancesState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateContainerInstancesStateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateContainerInstancesStateRequest,
    output: Schemas.UpdateContainerInstancesStateResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const updateDaemonOperation = () =>
  ({
    name: "UpdateDaemon",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateDaemon",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateDaemonRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateDaemonRequest,
    output: Schemas.UpdateDaemonResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorDaemonNotActiveException,
      ecsErrorDaemonNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorPlatformUnknownException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const updateExpressGatewayServiceOperation = () =>
  ({
    name: "UpdateExpressGatewayService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.UpdateExpressGatewayService",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateExpressGatewayServiceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateExpressGatewayServiceRequest,
    output: Schemas.UpdateExpressGatewayServiceResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorServiceNotActiveException,
      ecsErrorServiceNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const updateGatewayOperation = () =>
  ({
    name: "UpdateGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateGatewayRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateGatewayRequest,
    output: Schemas.UpdateGatewayResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorGatewayNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const updateServiceOperation = () =>
  ({
    name: "UpdateService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateService",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateServiceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateServiceRequest,
    output: Schemas.UpdateServiceResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorNamespaceNotFoundException,
      ecsErrorPlatformTaskDefinitionIncompatibilityException,
      ecsErrorPlatformUnknownException,
      ecsErrorServiceNotActiveException,
      ecsErrorServiceNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const updateServicePrimaryTaskSetOperation = () =>
  ({
    name: "UpdateServicePrimaryTaskSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerServiceV20141113.UpdateServicePrimaryTaskSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateServicePrimaryTaskSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateServicePrimaryTaskSetRequest,
    output: Schemas.UpdateServicePrimaryTaskSetResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorServiceNotActiveException,
      ecsErrorServiceNotFoundException,
      ecsErrorTaskSetNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const updateTaskProtectionOperation = () =>
  ({
    name: "UpdateTaskProtection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateTaskProtection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateTaskProtectionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateTaskProtectionRequest,
    output: Schemas.UpdateTaskProtectionResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorResourceNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

const updateTaskSetOperation = () =>
  ({
    name: "UpdateTaskSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerServiceV20141113.UpdateTaskSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateTaskSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateTaskSetRequest,
    output: Schemas.UpdateTaskSetResponse,
    errors: [
      ecsErrorClientException,
      ecsErrorClusterNotFoundException,
      ecsErrorInvalidParameterException,
      ecsErrorLimitExceededException,
      ecsErrorServiceNotActiveException,
      ecsErrorServiceNotFoundException,
      ecsErrorTaskSetNotFoundException,
      ecsErrorUnsupportedFeatureException,
      ecsErrorAccessDeniedException,
      ecsErrorServerException,
    ],
  }) as const;

/** Associates a gateway with an Amazon ECS cluster. After a cluster is associated with a gateway, services in that cluster can use the gateway for ingress. No changes take effect until you update a service in the cluster to use the gateway. A single cluster can be associated with up to 5 gateways. */
export const makeAssociateGatewayWithCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(associateGatewayWithClusterOperation()),
  );

/** Continues or rolls back an Amazon ECS service deployment that is paused at a lifecycle hook. */
export const makeContinueServiceDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(continueServiceDeploymentOperation()),
  );

/** Creates a capacity provider. Capacity providers are associated with a cluster and are used in capacity provider strategies to facilitate cluster auto scaling. You can create capacity providers for Amazon ECS Managed Instances and EC2 instances. Fargate has the predefined FARGATE and FARGATE_SPOT capacity providers. */
export const makeCreateCapacityProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(createCapacityProviderOperation()),
  );

/** Creates a new Amazon ECS cluster. By default, your account receives a default cluster when you launch your first container instance. However, you can create your own cluster with a unique name. */
export const makeCreateCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(createClusterOperation()),
  );

/** Creates a new daemon in the specified cluster and capacity providers. A daemon deploys cross-cutting software agents such as security monitoring, telemetry, and logging independently across your Amazon ECS infrastructure. */
export const makeCreateDaemon = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(createDaemonOperation()),
  );

/** Creates an Express service that simplifies deploying containerized web applications on Amazon ECS with managed Amazon Web Services infrastructure. This operation provisions and configures Application Load Balancers, target groups, security groups, and auto-scaling policies automatically. */
export const makeCreateExpressGatewayService = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(createExpressGatewayServiceOperation()),
  );

/** Creates a gateway. A gateway defines and dynamically manages ingress paths for your Amazon ECS services, handling traffic routing and infrastructure across multiple services while optimizing infrastructure usage. CreateGateway is a synchronous operation and the gateway is returned with a status of ACTIVE. The load balancers and other infrastructure that a gateway manages aren't created until a service in an associated cluster begins using the gateway. */
export const makeCreateGateway = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(createGatewayOperation()),
  );

/** Runs and maintains your desired number of tasks from a specified task definition. If the number of tasks running in a service drops below the desiredCount, Amazon ECS runs another copy of the task in the specified cluster. To update an existing service, use UpdateService. */
export const makeCreateService = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(createServiceOperation()),
  );

/** Create a task set in the specified cluster and service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS deployment types in the Amazon Elastic Container Service Developer Guide. */
export const makeCreateTaskSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(createTaskSetOperation()),
  );

/** Disables an account setting for a specified user, role, or the root user for an account. */
export const makeDeleteAccountSetting = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(deleteAccountSettingOperation()),
  );

/** Deletes one or more custom attributes from an Amazon ECS resource. */
export const makeDeleteAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(deleteAttributesOperation()),
  );

/** Deletes the specified capacity provider. */
export const makeDeleteCapacityProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(deleteCapacityProviderOperation()),
  );

/** Deletes the specified cluster. The cluster transitions to the INACTIVE state. Clusters with an INACTIVE status might remain discoverable in your account for a period of time. However, this behavior is subject to change in the future. We don't recommend that you rely on INACTIVE clusters persisting. */
export const makeDeleteCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(deleteClusterOperation()),
  );

/** Deletes the specified daemon. The daemon must be in an ACTIVE state to be deleted. Deleting a daemon stops all running daemon tasks on the associated container instances. Amazon ECS drains existing container instances and provisions new instances without the deleted daemon. Amazon ECS automatically launches replacement tasks for your Amazon ECS services. */
export const makeDeleteDaemon = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(deleteDaemonOperation()),
  );

/** Deletes the specified daemon task definition. After a daemon task definition is deleted, no new daemons can be created using this definition. Existing daemons that reference the deleted daemon task definition continue to run. */
export const makeDeleteDaemonTaskDefinition = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(deleteDaemonTaskDefinitionOperation()),
  );

/** Deletes an Express service and removes all associated Amazon Web Services resources. This operation stops service tasks, removes the Application Load Balancer, target groups, security groups, auto-scaling policies, and other managed infrastructure components. */
export const makeDeleteExpressGatewayService = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(deleteExpressGatewayServiceOperation()),
  );

/** Deletes a gateway. Before you can delete a gateway, deletion protection must be disabled and the gateway must not have any cluster associations that are in the ACTIVE or DISASSOCIATING state. If associations exist, the operation fails; disassociate all clusters first. DeleteGateway is a synchronous operation. After you delete a gateway, subsequent requests for it return a GatewayNotFoundException. */
export const makeDeleteGateway = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(deleteGatewayOperation()),
  );

/** Deletes a specified service within a cluster. You can delete a service if you have no running tasks in it and the desired task count is zero. If the service is actively maintaining tasks, you can't delete it, and you must update the service to a desired task count of zero. For more information, see UpdateService. */
export const makeDeleteService = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(deleteServiceOperation()),
  );

/** Deletes one or more task definitions. */
export const makeDeleteTaskDefinitions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(deleteTaskDefinitionsOperation()),
  );

/** Deletes a specified task set within a service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS deployment types in the Amazon Elastic Container Service Developer Guide. */
export const makeDeleteTaskSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(deleteTaskSetOperation()),
  );

/** Deregisters an Amazon ECS container instance from the specified cluster. This instance is no longer available to run tasks. */
export const makeDeregisterContainerInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(deregisterContainerInstanceOperation()),
  );

/** Deregisters the specified task definition by family and revision. Upon deregistration, the task definition is marked as INACTIVE. Existing tasks and services that reference an INACTIVE task definition continue to run without disruption. Existing services that reference an INACTIVE task definition can still scale up or down by modifying the service's desired count. If you want to delete a task definition revision, you must first deregister the task definition revision. */
export const makeDeregisterTaskDefinition = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(deregisterTaskDefinitionOperation()),
  );

/** Describes one or more of your capacity providers. */
export const makeDescribeCapacityProviders = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeCapacityProvidersOperation()),
  );

/** Describes one or more of your clusters. */
export const makeDescribeClusters = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeClustersOperation()),
  );

/** Describes one or more container instances. Returns metadata about each container instance requested. */
export const makeDescribeContainerInstances = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeContainerInstancesOperation()),
  );

/** Describes the specified daemon. */
export const makeDescribeDaemon = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeDaemonOperation()),
  );

/** Describes one or more of your daemon deployments. */
export const makeDescribeDaemonDeployments = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeDaemonDeploymentsOperation()),
  );

/** Describes one or more of your daemon revisions. */
export const makeDescribeDaemonRevisions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeDaemonRevisionsOperation()),
  );

/** Describes a daemon task definition. You can specify a family and revision to find information about a specific daemon task definition, or you can simply specify the family to find the latest ACTIVE revision in that family. */
export const makeDescribeDaemonTaskDefinition = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeDaemonTaskDefinitionOperation()),
  );

/** Retrieves detailed information about an Express service, including current status, configuration, managed infrastructure, and service revisions. */
export const makeDescribeExpressGatewayService = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeExpressGatewayServiceOperation()),
  );

/** Describes a gateway, including its configuration, status, and the type-specific infrastructure settings that it uses. */
export const makeDescribeGateway = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeGatewayOperation()),
  );

/** Returns the infrastructure that a gateway has created and manages, so that you can follow the traffic path from top-level shared resources, such as load balancers, to the service-specific resources represented as gateway routes. Responses include only the Amazon Resource Names (ARNs) of gateway-managed infrastructure. For the current state of a resource, describe it with the corresponding Amazon Web Services service (Elastic Load Balancing, Amazon EC2, or Amazon Web Services Certificate Manager). The results are paginated. */
export const makeDescribeGatewayResources = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeGatewayResourcesOperation()),
  );

/** Describes a gateway route, including its status, the service it routes traffic to, and the service-specific infrastructure, such as target groups and listener rules, that the gateway manages for it. */
export const makeDescribeGatewayRoute = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeGatewayRouteOperation()),
  );

/** Describes one or more of your service deployments. */
export const makeDescribeServiceDeployments = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeServiceDeploymentsOperation()),
  );

/** Describes one or more service revisions. */
export const makeDescribeServiceRevisions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeServiceRevisionsOperation()),
  );

/** Describes the specified services running in your cluster. */
export const makeDescribeServices = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeServicesOperation()),
  );

/** Describes a task definition. You can specify a family and revision to find information about a specific task definition, or you can simply specify the family to find the latest ACTIVE revision in that family. */
export const makeDescribeTaskDefinition = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeTaskDefinitionOperation()),
  );

/** Describes the task sets in the specified cluster and service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS Deployment Types in the Amazon Elastic Container Service Developer Guide. */
export const makeDescribeTaskSets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeTaskSetsOperation()),
  );

/** Describes a specified task or tasks. */
export const makeDescribeTasks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(describeTasksOperation()),
  );

/** Removes the association between a gateway and an Amazon ECS cluster. The association remains in the DISASSOCIATING state until you remove all of the gateway routes for the cluster by updating the associated services. You can use ListGatewayRoutes with a cluster filter to determine which routes are preventing disassociation. No infrastructure changes are made until the affected services are updated. */
export const makeDisassociateGatewayFromCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(disassociateGatewayFromClusterOperation()),
  );

/** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
export const makeDiscoverPollEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(discoverPollEndpointOperation()),
  );

/** Runs a command remotely on a container within a task. */
export const makeExecuteCommand = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(executeCommandOperation()),
  );

/** Retrieves the protection status of tasks in an Amazon ECS service. */
export const makeGetTaskProtection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(getTaskProtectionOperation()),
  );

/** Lists the account settings for a specified principal. This call returns one page. Use listAccountSettingsPages to read subsequent pages. */
export const makeListAccountSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listAccountSettingsOperation()),
  );

/** Lists the attributes for Amazon ECS resources within a specified target type and cluster. When you specify a target type and cluster, ListAttributes returns a list of attribute objects, one for each attribute on each resource. You can filter the list of results to a single attribute name to only return results that have that name. You can also filter the results by attribute name and value. You can do this, for example, to see which container instances in a cluster are running a Linux AMI (ecs.os-type=linux). This call returns one page. Use listAttributesPages to read subsequent pages. */
export const makeListAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listAttributesOperation()),
  );

/** Returns a list of existing clusters. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listClustersOperation()),
  );

/** Returns a list of container instances in a specified cluster. You can filter the results of a ListContainerInstances operation with cluster query language statements inside the filter parameter. For more information, see Cluster Query Language in the Amazon Elastic Container Service Developer Guide. This call returns one page. Use listContainerInstancesPages to read subsequent pages. */
export const makeListContainerInstances = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listContainerInstancesOperation()),
  );

/** Returns a list of daemon deployments for a specified daemon. You can filter the results by status or creation time. */
export const makeListDaemonDeployments = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listDaemonDeploymentsOperation()),
  );

/** Returns a list of daemon task definitions that are registered to your account. You can filter the results by family name, status, or both to find daemon task definitions that match your criteria. */
export const makeListDaemonTaskDefinitions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listDaemonTaskDefinitionsOperation()),
  );

/** Returns a list of daemons. You can filter the results by cluster or capacity provider. */
export const makeListDaemons = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listDaemonsOperation()),
  );

/** Returns a list of the associations between gateways and clusters. You can filter the results by gateway, cluster, and status. The results are paginated. We recommend that you use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listGatewayClusterAssociationsPages to read subsequent pages. */
export const makeListGatewayClusterAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listGatewayClusterAssociationsOperation()),
  );

/** Returns a list of gateway routes. A gateway route represents the association between a service and a gateway and the service-specific infrastructure the gateway manages for it. You can filter the results by gateway, cluster, service, container port name, and status. The results are paginated. We recommend that you use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listGatewayRoutesPages to read subsequent pages. */
export const makeListGatewayRoutes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listGatewayRoutesOperation()),
  );

/** Returns a list of gateways in your account. You can filter the results by gateway name and status. The results are paginated. We recommend that you use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listGatewaysPages to read subsequent pages. */
export const makeListGateways = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listGatewaysOperation()),
  );

/** This operation lists all the service deployments that meet the specified filter criteria. */
export const makeListServiceDeployments = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listServiceDeploymentsOperation()),
  );

/** Returns a list of services. You can filter the results by cluster, launch type, and scheduling strategy. This call returns one page. Use listServicesPages to read subsequent pages. */
export const makeListServices = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listServicesOperation()),
  );

/** This operation lists all of the services that are associated with a Cloud Map namespace. This list might include services in different clusters. In contrast, ListServices can only list services in one cluster at a time. If you need to filter the list of services in a single cluster by various parameters, use ListServices. For more information, see Service Connect in the Amazon Elastic Container Service Developer Guide. This call returns one page. Use listServicesByNamespacePages to read subsequent pages. */
export const makeListServicesByNamespace = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listServicesByNamespaceOperation()),
  );

/** List the tags for an Amazon ECS resource. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listTagsForResourceOperation()),
  );

/** Returns a list of task definition families that are registered to your account. This list includes task definition families that no longer have any ACTIVE task definition revisions. This call returns one page. Use listTaskDefinitionFamiliesPages to read subsequent pages. */
export const makeListTaskDefinitionFamilies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listTaskDefinitionFamiliesOperation()),
  );

/** Returns a list of task definitions that are registered to your account. You can filter the results by family name with the familyPrefix parameter or by status with the status parameter. This call returns one page. Use listTaskDefinitionsPages to read subsequent pages. */
export const makeListTaskDefinitions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listTaskDefinitionsOperation()),
  );

/** Returns a list of tasks. You can filter the results by cluster, task definition family, container instance, launch type, what IAM principal started the task, or by the desired status of the task. This call returns one page. Use listTasksPages to read subsequent pages. */
export const makeListTasks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(listTasksOperation()),
  );

/** Modifies an account setting. Account settings are set on a per-Region basis. */
export const makePutAccountSetting = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(putAccountSettingOperation()),
  );

/** Modifies an account setting for all users on an account for whom no individual account setting has been specified. Account settings are set on a per-Region basis. */
export const makePutAccountSettingDefault = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(putAccountSettingDefaultOperation()),
  );

/** Create or update an attribute on an Amazon ECS resource. If the attribute doesn't exist, it's created. If the attribute exists, its value is replaced with the specified value. To delete an attribute, use DeleteAttributes. For more information, see Attributes in the Amazon Elastic Container Service Developer Guide. */
export const makePutAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(putAttributesOperation()),
  );

/** Modifies the available capacity providers and the default capacity provider strategy for a cluster. */
export const makePutClusterCapacityProviders = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(putClusterCapacityProvidersOperation()),
  );

/** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
export const makeRegisterContainerInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(registerContainerInstanceOperation()),
  );

/** Registers a new daemon task definition from the supplied family and containerDefinitions. Optionally, you can add data volumes to your containers with the volumes parameter. For more information, see Daemon task definitions in the Amazon Elastic Container Service Developer Guide. */
export const makeRegisterDaemonTaskDefinition = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(registerDaemonTaskDefinitionOperation()),
  );

/** Registers a new task definition from the supplied family and containerDefinitions. Optionally, you can add data volumes to your containers with the volumes parameter. For more information about task definition parameters and defaults, see Amazon ECS Task Definitions in the Amazon Elastic Container Service Developer Guide. */
export const makeRegisterTaskDefinition = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(registerTaskDefinitionOperation()),
  );

/** Starts a new task using the specified task definition. */
export const makeRunTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(runTaskOperation()),
  );

/** Starts a new task from the specified task definition on the specified container instance or instances. */
export const makeStartTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(startTaskOperation()),
  );

/** Stops an ongoing service deployment. */
export const makeStopServiceDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(stopServiceDeploymentOperation()),
  );

/** Stops a running task. Any tags associated with the task will be deleted. */
export const makeStopTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(stopTaskOperation()),
  );

/** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
export const makeSubmitAttachmentStateChanges = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(submitAttachmentStateChangesOperation()),
  );

/** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
export const makeSubmitContainerStateChange = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(submitContainerStateChangeOperation()),
  );

/** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
export const makeSubmitTaskStateChange = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(submitTaskStateChangeOperation()),
  );

/** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags that are associated with that resource are deleted as well. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(tagResourceOperation()),
  );

/** Deletes specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(untagResourceOperation()),
  );

/** Modifies the parameters for a capacity provider. */
export const makeUpdateCapacityProvider = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(updateCapacityProviderOperation()),
  );

/** Updates the cluster. */
export const makeUpdateCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(updateClusterOperation()),
  );

/** Modifies the settings to use for a cluster. */
export const makeUpdateClusterSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(updateClusterSettingsOperation()),
  );

/** Updates the Amazon ECS container agent on a specified container instance. Updating the Amazon ECS container agent doesn't interrupt running tasks or services on the container instance. The process for updating the agent differs depending on whether your container instance was launched with the Amazon ECS-optimized AMI or another operating system. */
export const makeUpdateContainerAgent = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(updateContainerAgentOperation()),
  );

/** Modifies the status of an Amazon ECS container instance. */
export const makeUpdateContainerInstancesState = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(updateContainerInstancesStateOperation()),
  );

/** Updates the specified daemon. When you update a daemon, a new deployment is triggered that progressively rolls out the changes to the container instances associated with the daemon's capacity providers. For more information, see Daemon deployments in the Amazon Elastic Container Service Developer Guide. */
export const makeUpdateDaemon = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(updateDaemonOperation()),
  );

/** Updates an existing Express service configuration. Modifies container settings, resource allocation, auto-scaling configuration, and other service parameters without recreating the service. */
export const makeUpdateExpressGatewayService = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(updateExpressGatewayServiceOperation()),
  );

/** Modifies the configuration of a gateway. You can change only the properties that can be applied without interrupting traffic, and the configuration variant that you provide must match the gateway's type. UpdateGateway is an asynchronous operation: the changes are applied to each load balancer the gateway manages, and the gateway reports a status of UPDATE_IN_PROGRESS until the update completes. If Amazon ECS can't update one or more resources, it makes a best effort to update the rest and the gateway status changes to UPDATE_FAILED. Use DescribeGateway to inspect the gateway's statusReason and failures list, which gives the ARN of each load balancer that was not updated and the operation, error code, and message for each failure. */
export const makeUpdateGateway = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(updateGatewayOperation()),
  );

/** Modifies the parameters of a service. */
export const makeUpdateService = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(updateServiceOperation()),
  );

/** Modifies which task set in a service is the primary task set. Any parameters that are updated on the primary task set in a service will transition to the service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS Deployment Types in the Amazon Elastic Container Service Developer Guide. */
export const makeUpdateServicePrimaryTaskSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(updateServicePrimaryTaskSetOperation()),
  );

/** Updates the protection status of a task. You can set protectionEnabled to true to protect your task from termination during scale-in events from Service Autoscaling or deployments. */
export const makeUpdateTaskProtection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(updateTaskProtectionOperation()),
  );

/** Modifies a task set. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS Deployment Types in the Amazon Elastic Container Service Developer Guide. */
export const makeUpdateTaskSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecsService)(updateTaskSetOperation()),
  );

/** The makeECSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeECSClient = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ecsService);
  const bindOperationPages = aws.bindOperationPages(ecsService);
  const listAccountSettingsOperationDefinition = listAccountSettingsOperation();
  const listAttributesOperationDefinition = listAttributesOperation();
  const listClustersOperationDefinition = listClustersOperation();
  const listContainerInstancesOperationDefinition =
    listContainerInstancesOperation();
  const listGatewayClusterAssociationsOperationDefinition =
    listGatewayClusterAssociationsOperation();
  const listGatewayRoutesOperationDefinition = listGatewayRoutesOperation();
  const listGatewaysOperationDefinition = listGatewaysOperation();
  const listServicesOperationDefinition = listServicesOperation();
  const listServicesByNamespaceOperationDefinition =
    listServicesByNamespaceOperation();
  const listTaskDefinitionFamiliesOperationDefinition =
    listTaskDefinitionFamiliesOperation();
  const listTaskDefinitionsOperationDefinition = listTaskDefinitionsOperation();
  const listTasksOperationDefinition = listTasksOperation();
  return {
    /** Associates a gateway with an Amazon ECS cluster. After a cluster is associated with a gateway, services in that cluster can use the gateway for ingress. No changes take effect until you update a service in the cluster to use the gateway. A single cluster can be associated with up to 5 gateways. */
    associateGatewayWithCluster: bindOperation(
      associateGatewayWithClusterOperation(),
    ),
    /** Continues or rolls back an Amazon ECS service deployment that is paused at a lifecycle hook. */
    continueServiceDeployment: bindOperation(
      continueServiceDeploymentOperation(),
    ),
    /** Creates a capacity provider. Capacity providers are associated with a cluster and are used in capacity provider strategies to facilitate cluster auto scaling. You can create capacity providers for Amazon ECS Managed Instances and EC2 instances. Fargate has the predefined FARGATE and FARGATE_SPOT capacity providers. */
    createCapacityProvider: bindOperation(createCapacityProviderOperation()),
    /** Creates a new Amazon ECS cluster. By default, your account receives a default cluster when you launch your first container instance. However, you can create your own cluster with a unique name. */
    createCluster: bindOperation(createClusterOperation()),
    /** Creates a new daemon in the specified cluster and capacity providers. A daemon deploys cross-cutting software agents such as security monitoring, telemetry, and logging independently across your Amazon ECS infrastructure. */
    createDaemon: bindOperation(createDaemonOperation()),
    /** Creates an Express service that simplifies deploying containerized web applications on Amazon ECS with managed Amazon Web Services infrastructure. This operation provisions and configures Application Load Balancers, target groups, security groups, and auto-scaling policies automatically. */
    createExpressGatewayService: bindOperation(
      createExpressGatewayServiceOperation(),
    ),
    /** Creates a gateway. A gateway defines and dynamically manages ingress paths for your Amazon ECS services, handling traffic routing and infrastructure across multiple services while optimizing infrastructure usage. CreateGateway is a synchronous operation and the gateway is returned with a status of ACTIVE. The load balancers and other infrastructure that a gateway manages aren't created until a service in an associated cluster begins using the gateway. */
    createGateway: bindOperation(createGatewayOperation()),
    /** Runs and maintains your desired number of tasks from a specified task definition. If the number of tasks running in a service drops below the desiredCount, Amazon ECS runs another copy of the task in the specified cluster. To update an existing service, use UpdateService. */
    createService: bindOperation(createServiceOperation()),
    /** Create a task set in the specified cluster and service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS deployment types in the Amazon Elastic Container Service Developer Guide. */
    createTaskSet: bindOperation(createTaskSetOperation()),
    /** Disables an account setting for a specified user, role, or the root user for an account. */
    deleteAccountSetting: bindOperation(deleteAccountSettingOperation()),
    /** Deletes one or more custom attributes from an Amazon ECS resource. */
    deleteAttributes: bindOperation(deleteAttributesOperation()),
    /** Deletes the specified capacity provider. */
    deleteCapacityProvider: bindOperation(deleteCapacityProviderOperation()),
    /** Deletes the specified cluster. The cluster transitions to the INACTIVE state. Clusters with an INACTIVE status might remain discoverable in your account for a period of time. However, this behavior is subject to change in the future. We don't recommend that you rely on INACTIVE clusters persisting. */
    deleteCluster: bindOperation(deleteClusterOperation()),
    /** Deletes the specified daemon. The daemon must be in an ACTIVE state to be deleted. Deleting a daemon stops all running daemon tasks on the associated container instances. Amazon ECS drains existing container instances and provisions new instances without the deleted daemon. Amazon ECS automatically launches replacement tasks for your Amazon ECS services. */
    deleteDaemon: bindOperation(deleteDaemonOperation()),
    /** Deletes the specified daemon task definition. After a daemon task definition is deleted, no new daemons can be created using this definition. Existing daemons that reference the deleted daemon task definition continue to run. */
    deleteDaemonTaskDefinition: bindOperation(
      deleteDaemonTaskDefinitionOperation(),
    ),
    /** Deletes an Express service and removes all associated Amazon Web Services resources. This operation stops service tasks, removes the Application Load Balancer, target groups, security groups, auto-scaling policies, and other managed infrastructure components. */
    deleteExpressGatewayService: bindOperation(
      deleteExpressGatewayServiceOperation(),
    ),
    /** Deletes a gateway. Before you can delete a gateway, deletion protection must be disabled and the gateway must not have any cluster associations that are in the ACTIVE or DISASSOCIATING state. If associations exist, the operation fails; disassociate all clusters first. DeleteGateway is a synchronous operation. After you delete a gateway, subsequent requests for it return a GatewayNotFoundException. */
    deleteGateway: bindOperation(deleteGatewayOperation()),
    /** Deletes a specified service within a cluster. You can delete a service if you have no running tasks in it and the desired task count is zero. If the service is actively maintaining tasks, you can't delete it, and you must update the service to a desired task count of zero. For more information, see UpdateService. */
    deleteService: bindOperation(deleteServiceOperation()),
    /** Deletes one or more task definitions. */
    deleteTaskDefinitions: bindOperation(deleteTaskDefinitionsOperation()),
    /** Deletes a specified task set within a service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS deployment types in the Amazon Elastic Container Service Developer Guide. */
    deleteTaskSet: bindOperation(deleteTaskSetOperation()),
    /** Deregisters an Amazon ECS container instance from the specified cluster. This instance is no longer available to run tasks. */
    deregisterContainerInstance: bindOperation(
      deregisterContainerInstanceOperation(),
    ),
    /** Deregisters the specified task definition by family and revision. Upon deregistration, the task definition is marked as INACTIVE. Existing tasks and services that reference an INACTIVE task definition continue to run without disruption. Existing services that reference an INACTIVE task definition can still scale up or down by modifying the service's desired count. If you want to delete a task definition revision, you must first deregister the task definition revision. */
    deregisterTaskDefinition: bindOperation(
      deregisterTaskDefinitionOperation(),
    ),
    /** Describes one or more of your capacity providers. */
    describeCapacityProviders: bindOperation(
      describeCapacityProvidersOperation(),
    ),
    /** Describes one or more of your clusters. */
    describeClusters: bindOperation(describeClustersOperation()),
    /** Describes one or more container instances. Returns metadata about each container instance requested. */
    describeContainerInstances: bindOperation(
      describeContainerInstancesOperation(),
    ),
    /** Describes the specified daemon. */
    describeDaemon: bindOperation(describeDaemonOperation()),
    /** Describes one or more of your daemon deployments. */
    describeDaemonDeployments: bindOperation(
      describeDaemonDeploymentsOperation(),
    ),
    /** Describes one or more of your daemon revisions. */
    describeDaemonRevisions: bindOperation(describeDaemonRevisionsOperation()),
    /** Describes a daemon task definition. You can specify a family and revision to find information about a specific daemon task definition, or you can simply specify the family to find the latest ACTIVE revision in that family. */
    describeDaemonTaskDefinition: bindOperation(
      describeDaemonTaskDefinitionOperation(),
    ),
    /** Retrieves detailed information about an Express service, including current status, configuration, managed infrastructure, and service revisions. */
    describeExpressGatewayService: bindOperation(
      describeExpressGatewayServiceOperation(),
    ),
    /** Describes a gateway, including its configuration, status, and the type-specific infrastructure settings that it uses. */
    describeGateway: bindOperation(describeGatewayOperation()),
    /** Returns the infrastructure that a gateway has created and manages, so that you can follow the traffic path from top-level shared resources, such as load balancers, to the service-specific resources represented as gateway routes. Responses include only the Amazon Resource Names (ARNs) of gateway-managed infrastructure. For the current state of a resource, describe it with the corresponding Amazon Web Services service (Elastic Load Balancing, Amazon EC2, or Amazon Web Services Certificate Manager). The results are paginated. */
    describeGatewayResources: bindOperation(
      describeGatewayResourcesOperation(),
    ),
    /** Describes a gateway route, including its status, the service it routes traffic to, and the service-specific infrastructure, such as target groups and listener rules, that the gateway manages for it. */
    describeGatewayRoute: bindOperation(describeGatewayRouteOperation()),
    /** Describes one or more of your service deployments. */
    describeServiceDeployments: bindOperation(
      describeServiceDeploymentsOperation(),
    ),
    /** Describes one or more service revisions. */
    describeServiceRevisions: bindOperation(
      describeServiceRevisionsOperation(),
    ),
    /** Describes the specified services running in your cluster. */
    describeServices: bindOperation(describeServicesOperation()),
    /** Describes a task definition. You can specify a family and revision to find information about a specific task definition, or you can simply specify the family to find the latest ACTIVE revision in that family. */
    describeTaskDefinition: bindOperation(describeTaskDefinitionOperation()),
    /** Describes the task sets in the specified cluster and service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS Deployment Types in the Amazon Elastic Container Service Developer Guide. */
    describeTaskSets: bindOperation(describeTaskSetsOperation()),
    /** Describes a specified task or tasks. */
    describeTasks: bindOperation(describeTasksOperation()),
    /** Removes the association between a gateway and an Amazon ECS cluster. The association remains in the DISASSOCIATING state until you remove all of the gateway routes for the cluster by updating the associated services. You can use ListGatewayRoutes with a cluster filter to determine which routes are preventing disassociation. No infrastructure changes are made until the affected services are updated. */
    disassociateGatewayFromCluster: bindOperation(
      disassociateGatewayFromClusterOperation(),
    ),
    /** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
    discoverPollEndpoint: bindOperation(discoverPollEndpointOperation()),
    /** Runs a command remotely on a container within a task. */
    executeCommand: bindOperation(executeCommandOperation()),
    /** Retrieves the protection status of tasks in an Amazon ECS service. */
    getTaskProtection: bindOperation(getTaskProtectionOperation()),
    /** Lists the account settings for a specified principal. This call returns one page. Use listAccountSettingsPages to read subsequent pages. */
    listAccountSettings: bindOperation(listAccountSettingsOperationDefinition),
    /** Lists the attributes for Amazon ECS resources within a specified target type and cluster. When you specify a target type and cluster, ListAttributes returns a list of attribute objects, one for each attribute on each resource. You can filter the list of results to a single attribute name to only return results that have that name. You can also filter the results by attribute name and value. You can do this, for example, to see which container instances in a cluster are running a Linux AMI (ecs.os-type=linux). This call returns one page. Use listAttributesPages to read subsequent pages. */
    listAttributes: bindOperation(listAttributesOperationDefinition),
    /** Returns a list of existing clusters. This call returns one page. Use listClustersPages to read subsequent pages. */
    listClusters: bindOperation(listClustersOperationDefinition),
    /** Returns a list of container instances in a specified cluster. You can filter the results of a ListContainerInstances operation with cluster query language statements inside the filter parameter. For more information, see Cluster Query Language in the Amazon Elastic Container Service Developer Guide. This call returns one page. Use listContainerInstancesPages to read subsequent pages. */
    listContainerInstances: bindOperation(
      listContainerInstancesOperationDefinition,
    ),
    /** Returns a list of daemon deployments for a specified daemon. You can filter the results by status or creation time. */
    listDaemonDeployments: bindOperation(listDaemonDeploymentsOperation()),
    /** Returns a list of daemon task definitions that are registered to your account. You can filter the results by family name, status, or both to find daemon task definitions that match your criteria. */
    listDaemonTaskDefinitions: bindOperation(
      listDaemonTaskDefinitionsOperation(),
    ),
    /** Returns a list of daemons. You can filter the results by cluster or capacity provider. */
    listDaemons: bindOperation(listDaemonsOperation()),
    /** Returns a list of the associations between gateways and clusters. You can filter the results by gateway, cluster, and status. The results are paginated. We recommend that you use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listGatewayClusterAssociationsPages to read subsequent pages. */
    listGatewayClusterAssociations: bindOperation(
      listGatewayClusterAssociationsOperationDefinition,
    ),
    /** Returns a list of gateway routes. A gateway route represents the association between a service and a gateway and the service-specific infrastructure the gateway manages for it. You can filter the results by gateway, cluster, service, container port name, and status. The results are paginated. We recommend that you use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listGatewayRoutesPages to read subsequent pages. */
    listGatewayRoutes: bindOperation(listGatewayRoutesOperationDefinition),
    /** Returns a list of gateways in your account. You can filter the results by gateway name and status. The results are paginated. We recommend that you use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listGatewaysPages to read subsequent pages. */
    listGateways: bindOperation(listGatewaysOperationDefinition),
    /** This operation lists all the service deployments that meet the specified filter criteria. */
    listServiceDeployments: bindOperation(listServiceDeploymentsOperation()),
    /** Returns a list of services. You can filter the results by cluster, launch type, and scheduling strategy. This call returns one page. Use listServicesPages to read subsequent pages. */
    listServices: bindOperation(listServicesOperationDefinition),
    /** This operation lists all of the services that are associated with a Cloud Map namespace. This list might include services in different clusters. In contrast, ListServices can only list services in one cluster at a time. If you need to filter the list of services in a single cluster by various parameters, use ListServices. For more information, see Service Connect in the Amazon Elastic Container Service Developer Guide. This call returns one page. Use listServicesByNamespacePages to read subsequent pages. */
    listServicesByNamespace: bindOperation(
      listServicesByNamespaceOperationDefinition,
    ),
    /** List the tags for an Amazon ECS resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Returns a list of task definition families that are registered to your account. This list includes task definition families that no longer have any ACTIVE task definition revisions. This call returns one page. Use listTaskDefinitionFamiliesPages to read subsequent pages. */
    listTaskDefinitionFamilies: bindOperation(
      listTaskDefinitionFamiliesOperationDefinition,
    ),
    /** Returns a list of task definitions that are registered to your account. You can filter the results by family name with the familyPrefix parameter or by status with the status parameter. This call returns one page. Use listTaskDefinitionsPages to read subsequent pages. */
    listTaskDefinitions: bindOperation(listTaskDefinitionsOperationDefinition),
    /** Returns a list of tasks. You can filter the results by cluster, task definition family, container instance, launch type, what IAM principal started the task, or by the desired status of the task. This call returns one page. Use listTasksPages to read subsequent pages. */
    listTasks: bindOperation(listTasksOperationDefinition),
    /** Modifies an account setting. Account settings are set on a per-Region basis. */
    putAccountSetting: bindOperation(putAccountSettingOperation()),
    /** Modifies an account setting for all users on an account for whom no individual account setting has been specified. Account settings are set on a per-Region basis. */
    putAccountSettingDefault: bindOperation(
      putAccountSettingDefaultOperation(),
    ),
    /** Create or update an attribute on an Amazon ECS resource. If the attribute doesn't exist, it's created. If the attribute exists, its value is replaced with the specified value. To delete an attribute, use DeleteAttributes. For more information, see Attributes in the Amazon Elastic Container Service Developer Guide. */
    putAttributes: bindOperation(putAttributesOperation()),
    /** Modifies the available capacity providers and the default capacity provider strategy for a cluster. */
    putClusterCapacityProviders: bindOperation(
      putClusterCapacityProvidersOperation(),
    ),
    /** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
    registerContainerInstance: bindOperation(
      registerContainerInstanceOperation(),
    ),
    /** Registers a new daemon task definition from the supplied family and containerDefinitions. Optionally, you can add data volumes to your containers with the volumes parameter. For more information, see Daemon task definitions in the Amazon Elastic Container Service Developer Guide. */
    registerDaemonTaskDefinition: bindOperation(
      registerDaemonTaskDefinitionOperation(),
    ),
    /** Registers a new task definition from the supplied family and containerDefinitions. Optionally, you can add data volumes to your containers with the volumes parameter. For more information about task definition parameters and defaults, see Amazon ECS Task Definitions in the Amazon Elastic Container Service Developer Guide. */
    registerTaskDefinition: bindOperation(registerTaskDefinitionOperation()),
    /** Starts a new task using the specified task definition. */
    runTask: bindOperation(runTaskOperation()),
    /** Starts a new task from the specified task definition on the specified container instance or instances. */
    startTask: bindOperation(startTaskOperation()),
    /** Stops an ongoing service deployment. */
    stopServiceDeployment: bindOperation(stopServiceDeploymentOperation()),
    /** Stops a running task. Any tags associated with the task will be deleted. */
    stopTask: bindOperation(stopTaskOperation()),
    /** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
    submitAttachmentStateChanges: bindOperation(
      submitAttachmentStateChangesOperation(),
    ),
    /** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
    submitContainerStateChange: bindOperation(
      submitContainerStateChangeOperation(),
    ),
    /** This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. */
    submitTaskStateChange: bindOperation(submitTaskStateChangeOperation()),
    /** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags that are associated with that resource are deleted as well. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Deletes specified tags from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Modifies the parameters for a capacity provider. */
    updateCapacityProvider: bindOperation(updateCapacityProviderOperation()),
    /** Updates the cluster. */
    updateCluster: bindOperation(updateClusterOperation()),
    /** Modifies the settings to use for a cluster. */
    updateClusterSettings: bindOperation(updateClusterSettingsOperation()),
    /** Updates the Amazon ECS container agent on a specified container instance. Updating the Amazon ECS container agent doesn't interrupt running tasks or services on the container instance. The process for updating the agent differs depending on whether your container instance was launched with the Amazon ECS-optimized AMI or another operating system. */
    updateContainerAgent: bindOperation(updateContainerAgentOperation()),
    /** Modifies the status of an Amazon ECS container instance. */
    updateContainerInstancesState: bindOperation(
      updateContainerInstancesStateOperation(),
    ),
    /** Updates the specified daemon. When you update a daemon, a new deployment is triggered that progressively rolls out the changes to the container instances associated with the daemon's capacity providers. For more information, see Daemon deployments in the Amazon Elastic Container Service Developer Guide. */
    updateDaemon: bindOperation(updateDaemonOperation()),
    /** Updates an existing Express service configuration. Modifies container settings, resource allocation, auto-scaling configuration, and other service parameters without recreating the service. */
    updateExpressGatewayService: bindOperation(
      updateExpressGatewayServiceOperation(),
    ),
    /** Modifies the configuration of a gateway. You can change only the properties that can be applied without interrupting traffic, and the configuration variant that you provide must match the gateway's type. UpdateGateway is an asynchronous operation: the changes are applied to each load balancer the gateway manages, and the gateway reports a status of UPDATE_IN_PROGRESS until the update completes. If Amazon ECS can't update one or more resources, it makes a best effort to update the rest and the gateway status changes to UPDATE_FAILED. Use DescribeGateway to inspect the gateway's statusReason and failures list, which gives the ARN of each load balancer that was not updated and the operation, error code, and message for each failure. */
    updateGateway: bindOperation(updateGatewayOperation()),
    /** Modifies the parameters of a service. */
    updateService: bindOperation(updateServiceOperation()),
    /** Modifies which task set in a service is the primary task set. Any parameters that are updated on the primary task set in a service will transition to the service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS Deployment Types in the Amazon Elastic Container Service Developer Guide. */
    updateServicePrimaryTaskSet: bindOperation(
      updateServicePrimaryTaskSetOperation(),
    ),
    /** Updates the protection status of a task. You can set protectionEnabled to true to protect your task from termination during scale-in events from Service Autoscaling or deployments. */
    updateTaskProtection: bindOperation(updateTaskProtectionOperation()),
    /** Modifies a task set. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS Deployment Types in the Amazon Elastic Container Service Developer Guide. */
    updateTaskSet: bindOperation(updateTaskSetOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountSettingsPages: bindOperationPages(
      listAccountSettingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttributesPages: bindOperationPages(listAttributesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClustersPages: bindOperationPages(listClustersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContainerInstancesPages: bindOperationPages(
      listContainerInstancesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGatewayClusterAssociationsPages: bindOperationPages(
      listGatewayClusterAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGatewayRoutesPages: bindOperationPages(
      listGatewayRoutesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGatewaysPages: bindOperationPages(listGatewaysOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listServicesPages: bindOperationPages(listServicesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listServicesByNamespacePages: bindOperationPages(
      listServicesByNamespaceOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTaskDefinitionFamiliesPages: bindOperationPages(
      listTaskDefinitionFamiliesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTaskDefinitionsPages: bindOperationPages(
      listTaskDefinitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTasksPages: bindOperationPages(listTasksOperationDefinition),
  };
});

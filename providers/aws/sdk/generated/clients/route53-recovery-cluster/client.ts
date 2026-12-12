import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  EndpointTemporarilyUnavailableException as Schemas_EndpointTemporarilyUnavailableException,
  GetRoutingControlStateRequest as Schemas_GetRoutingControlStateRequest,
  GetRoutingControlStateResponse as Schemas_GetRoutingControlStateResponse,
  InternalServerException as Schemas_InternalServerException,
  ListRoutingControlsRequest as Schemas_ListRoutingControlsRequest,
  ListRoutingControlsResponse as Schemas_ListRoutingControlsResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceLimitExceededException as Schemas_ServiceLimitExceededException,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateRoutingControlStateRequest as Schemas_UpdateRoutingControlStateRequest,
  UpdateRoutingControlStatesRequest as Schemas_UpdateRoutingControlStatesRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const route53RecoveryClusterService: AwsServiceDefinition = {
  service: "com.amazonaws.route53recoverycluster#ToggleCustomerAPI",
  version: "2019-12-02",
  protocol: "awsJson1_0",
  signingName: "route53-recovery-cluster",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53-recovery-cluster.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53-recovery-cluster.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53-recovery-cluster.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53-recovery-cluster.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53-recovery-cluster.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53-recovery-cluster.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53-recovery-cluster-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53-recovery-cluster-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53-recovery-cluster-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53-recovery-cluster-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53-recovery-cluster-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53-recovery-cluster-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53-recovery-cluster.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53-recovery-cluster.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53-recovery-cluster.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53-recovery-cluster.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53-recovery-cluster.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53-recovery-cluster.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53-recovery-cluster-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53-recovery-cluster-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53-recovery-cluster-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53-recovery-cluster-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53-recovery-cluster-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53-recovery-cluster-fips.{region}.api.amazonwebservices.eu",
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

const route53RecoveryClusterErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const route53RecoveryClusterErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const route53RecoveryClusterErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const route53RecoveryClusterErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const route53RecoveryClusterErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const route53RecoveryClusterErrorEndpointTemporarilyUnavailableException = {
  name: "EndpointTemporarilyUnavailableException",
  retryable: null,
  schema: Schemas_EndpointTemporarilyUnavailableException,
};

const route53RecoveryClusterErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const route53RecoveryClusterErrorServiceLimitExceededException = {
  name: "ServiceLimitExceededException",
  retryable: null,
  schema: Schemas_ServiceLimitExceededException,
};

const getRoutingControlStateOperation = () =>
  ({
    name: "GetRoutingControlState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ToggleCustomerAPI.GetRoutingControlState",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetRoutingControlStateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetRoutingControlStateRequest,
    output: Schemas_GetRoutingControlStateResponse,
    errors: [
      route53RecoveryClusterErrorValidationException,
      route53RecoveryClusterErrorAccessDeniedException,
      route53RecoveryClusterErrorResourceNotFoundException,
      route53RecoveryClusterErrorThrottlingException,
      route53RecoveryClusterErrorInternalServerException,
      route53RecoveryClusterErrorEndpointTemporarilyUnavailableException,
    ],
  }) as const;

const listRoutingControlsOperation = () =>
  ({
    name: "ListRoutingControls",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ToggleCustomerAPI.ListRoutingControls",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListRoutingControlsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRoutingControlsRequest,
    output: Schemas_ListRoutingControlsResponse,
    errors: [
      route53RecoveryClusterErrorValidationException,
      route53RecoveryClusterErrorAccessDeniedException,
      route53RecoveryClusterErrorResourceNotFoundException,
      route53RecoveryClusterErrorThrottlingException,
      route53RecoveryClusterErrorInternalServerException,
      route53RecoveryClusterErrorEndpointTemporarilyUnavailableException,
    ],
  }) as const;

const updateRoutingControlStateOperation = () =>
  ({
    name: "UpdateRoutingControlState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ToggleCustomerAPI.UpdateRoutingControlState",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateRoutingControlStateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateRoutingControlStateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      route53RecoveryClusterErrorValidationException,
      route53RecoveryClusterErrorAccessDeniedException,
      route53RecoveryClusterErrorResourceNotFoundException,
      route53RecoveryClusterErrorConflictException,
      route53RecoveryClusterErrorThrottlingException,
      route53RecoveryClusterErrorInternalServerException,
      route53RecoveryClusterErrorEndpointTemporarilyUnavailableException,
    ],
  }) as const;

const updateRoutingControlStatesOperation = () =>
  ({
    name: "UpdateRoutingControlStates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ToggleCustomerAPI.UpdateRoutingControlStates",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateRoutingControlStatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateRoutingControlStatesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      route53RecoveryClusterErrorValidationException,
      route53RecoveryClusterErrorServiceLimitExceededException,
      route53RecoveryClusterErrorAccessDeniedException,
      route53RecoveryClusterErrorResourceNotFoundException,
      route53RecoveryClusterErrorConflictException,
      route53RecoveryClusterErrorThrottlingException,
      route53RecoveryClusterErrorInternalServerException,
      route53RecoveryClusterErrorEndpointTemporarilyUnavailableException,
    ],
  }) as const;

/** Get the state for a routing control. A routing control is a simple on/off switch that you can use to route traffic to cells. When a routing control state is set to ON, traffic flows to a cell. When the state is set to OFF, traffic does not flow. */
export const makeGetRoutingControlState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryClusterService)(
      getRoutingControlStateOperation(),
    ),
  );

/** List routing control names and Amazon Resource Names (ARNs), as well as the routing control state for each routing control, along with the control panel name and control panel ARN for the routing controls. If you specify a control panel ARN, this call lists the routing controls in the control panel. Otherwise, it lists all the routing controls in the cluster. This call returns one page. Use listRoutingControlsPages to read subsequent pages. */
export const makeListRoutingControls = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryClusterService)(
      listRoutingControlsOperation(),
    ),
  );

/** Set the state of the routing control to reroute traffic. You can set the value to ON or OFF. When the state is ON, traffic flows to a cell. When the state is OFF, traffic does not flow. Success means AWS accepted the request. */
export const makeUpdateRoutingControlState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryClusterService)(
      updateRoutingControlStateOperation(),
    ),
  );

/** Set multiple routing control states. You can set the value for each state to be ON or OFF. When the state is ON, traffic flows to a cell. When it's OFF, traffic does not flow. Success means AWS accepted the request. */
export const makeUpdateRoutingControlStates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryClusterService)(
      updateRoutingControlStatesOperation(),
    ),
  );

/** The makeRoute53RecoveryClusterClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRoute53RecoveryClusterClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(route53RecoveryClusterService);
    const bindOperationPages = aws.bindOperationPages(
      route53RecoveryClusterService,
    );
    const listRoutingControlsOperationDefinition =
      listRoutingControlsOperation();
    return {
      /** Get the state for a routing control. A routing control is a simple on/off switch that you can use to route traffic to cells. When a routing control state is set to ON, traffic flows to a cell. When the state is set to OFF, traffic does not flow. */
      getRoutingControlState: bindOperation(getRoutingControlStateOperation()),
      /** List routing control names and Amazon Resource Names (ARNs), as well as the routing control state for each routing control, along with the control panel name and control panel ARN for the routing controls. If you specify a control panel ARN, this call lists the routing controls in the control panel. Otherwise, it lists all the routing controls in the cluster. This call returns one page. Use listRoutingControlsPages to read subsequent pages. */
      listRoutingControls: bindOperation(
        listRoutingControlsOperationDefinition,
      ),
      /** Set the state of the routing control to reroute traffic. You can set the value to ON or OFF. When the state is ON, traffic flows to a cell. When the state is OFF, traffic does not flow. Success means AWS accepted the request. */
      updateRoutingControlState: bindOperation(
        updateRoutingControlStateOperation(),
      ),
      /** Set multiple routing control states. You can set the value for each state to be ON or OFF. When the state is ON, traffic flows to a cell. When it's OFF, traffic does not flow. Success means AWS accepted the request. */
      updateRoutingControlStates: bindOperation(
        updateRoutingControlStatesOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRoutingControlsPages: bindOperationPages(
        listRoutingControlsOperationDefinition,
      ),
    };
  },
);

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
  CreateEnvironmentRequest as Schemas_CreateEnvironmentRequest,
  CreateEnvironmentResponseContent as Schemas_CreateEnvironmentResponseContent,
  DeleteDeviceRequest as Schemas_DeleteDeviceRequest,
  DeleteEnvironmentRequest as Schemas_DeleteEnvironmentRequest,
  DeregisterDeviceRequest as Schemas_DeregisterDeviceRequest,
  GetDeviceRequest as Schemas_GetDeviceRequest,
  GetDeviceResponseContent as Schemas_GetDeviceResponseContent,
  GetEnvironmentRequest as Schemas_GetEnvironmentRequest,
  GetEnvironmentResponseContent as Schemas_GetEnvironmentResponseContent,
  GetSoftwareSetRequest as Schemas_GetSoftwareSetRequest,
  GetSoftwareSetResponseContent as Schemas_GetSoftwareSetResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListDevicesRequest as Schemas_ListDevicesRequest,
  ListDevicesResponseContent as Schemas_ListDevicesResponseContent,
  ListEnvironmentsRequest as Schemas_ListEnvironmentsRequest,
  ListEnvironmentsResponseContent as Schemas_ListEnvironmentsResponseContent,
  ListSoftwareSetsRequest as Schemas_ListSoftwareSetsRequest,
  ListSoftwareSetsResponseContent as Schemas_ListSoftwareSetsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDeviceRequest as Schemas_UpdateDeviceRequest,
  UpdateDeviceResponseContent as Schemas_UpdateDeviceResponseContent,
  UpdateEnvironmentRequest as Schemas_UpdateEnvironmentRequest,
  UpdateEnvironmentResponseContent as Schemas_UpdateEnvironmentResponseContent,
  UpdateSoftwareSetRequest as Schemas_UpdateSoftwareSetRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const workSpacesThinClientService: AwsServiceDefinition = {
  service: "com.amazonaws.workspacesthinclient#ThinClient",
  version: "2023-08-22",
  protocol: "restJson1",
  signingName: "thinclient",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://thinclient.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://thinclient.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://thinclient.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://thinclient.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://thinclient.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://thinclient.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://thinclient-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://thinclient-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://thinclient-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://thinclient-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://thinclient-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://thinclient-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://thinclient.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://thinclient.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://thinclient.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://thinclient.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://thinclient.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://thinclient.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://thinclient-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://thinclient-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://thinclient-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://thinclient-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://thinclient-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://thinclient-fips.{region}.api.amazonwebservices.eu",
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

const workSpacesThinClientErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const workSpacesThinClientErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const workSpacesThinClientErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const workSpacesThinClientErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const workSpacesThinClientErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const workSpacesThinClientErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const workSpacesThinClientErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const createEnvironmentOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateEnvironment",
    method: "POST",
    path: "/environments",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateEnvironmentRequest.mapFields(
        FxStruct_pick([
          "maintenanceWindow",
          "desiredSoftwareSetId",
          "desktopArn",
          "kmsKeyArn",
          "clientToken",
          "softwareSetUpdateSchedule",
          "name",
          "deviceCreationTags",
          "softwareSetUpdateMode",
          "desktopEndpoint",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateEnvironmentRequest,
    output: Schemas_CreateEnvironmentResponseContent,
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorConflictException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorResourceNotFoundException,
      workSpacesThinClientErrorServiceQuotaExceededException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const deleteDeviceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteDevice",
    method: "DELETE",
    path: "/devices/:id",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDeviceRequest.mapFields(FxStruct_pick(["id"])),
      query: Schemas_DeleteDeviceRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteDeviceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorConflictException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorResourceNotFoundException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const deleteEnvironmentOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteEnvironment",
    method: "DELETE",
    path: "/environments/:id",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteEnvironmentRequest.mapFields(FxStruct_pick(["id"])),
      query: Schemas_DeleteEnvironmentRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteEnvironmentRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorConflictException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorResourceNotFoundException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const deregisterDeviceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeregisterDevice",
    method: "POST",
    path: "/deregister-device/:id",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeregisterDeviceRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_DeregisterDeviceRequest.mapFields(
        FxStruct_pick(["clientToken", "targetDeviceStatus"]),
      ),
    },
    input: Schemas_DeregisterDeviceRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorConflictException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorResourceNotFoundException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const getDeviceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "GetDevice",
    method: "GET",
    path: "/devices/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDeviceRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetDeviceRequest,
    output: Schemas_GetDeviceResponseContent,
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorResourceNotFoundException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const getEnvironmentOperation = () =>
  ({
    hostPrefix: "api.",
    name: "GetEnvironment",
    method: "GET",
    path: "/environments/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEnvironmentRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetEnvironmentRequest,
    output: Schemas_GetEnvironmentResponseContent,
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorResourceNotFoundException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const getSoftwareSetOperation = () =>
  ({
    hostPrefix: "api.",
    name: "GetSoftwareSet",
    method: "GET",
    path: "/softwaresets/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSoftwareSetRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetSoftwareSetRequest,
    output: Schemas_GetSoftwareSetResponseContent,
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorResourceNotFoundException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const listDevicesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListDevices",
    method: "GET",
    path: "/devices",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDevicesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDevicesRequest,
    output: Schemas_ListDevicesResponseContent,
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const listEnvironmentsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListEnvironments",
    method: "GET",
    path: "/environments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEnvironmentsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListEnvironmentsRequest,
    output: Schemas_ListEnvironmentsResponseContent,
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const listSoftwareSetsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListSoftwareSets",
    method: "GET",
    path: "/softwaresets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSoftwareSetsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSoftwareSetsRequest,
    output: Schemas_ListSoftwareSetsResponseContent,
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorResourceNotFoundException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorConflictException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorResourceNotFoundException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorConflictException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorResourceNotFoundException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const updateDeviceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateDevice",
    method: "PATCH",
    path: "/devices/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDeviceRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_UpdateDeviceRequest.mapFields(
        FxStruct_pick([
          "desiredSoftwareSetId",
          "softwareSetUpdateSchedule",
          "name",
        ]),
      ),
    },
    input: Schemas_UpdateDeviceRequest,
    output: Schemas_UpdateDeviceResponseContent,
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorResourceNotFoundException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const updateEnvironmentOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateEnvironment",
    method: "PATCH",
    path: "/environments/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEnvironmentRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_UpdateEnvironmentRequest.mapFields(
        FxStruct_pick([
          "maintenanceWindow",
          "desiredSoftwareSetId",
          "desktopArn",
          "softwareSetUpdateSchedule",
          "name",
          "deviceCreationTags",
          "softwareSetUpdateMode",
          "desktopEndpoint",
        ]),
      ),
    },
    input: Schemas_UpdateEnvironmentRequest,
    output: Schemas_UpdateEnvironmentResponseContent,
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorConflictException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorResourceNotFoundException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

const updateSoftwareSetOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateSoftwareSet",
    method: "PATCH",
    path: "/softwaresets/:id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateSoftwareSetRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_UpdateSoftwareSetRequest.mapFields(
        FxStruct_pick(["validationStatus"]),
      ),
    },
    input: Schemas_UpdateSoftwareSetRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      workSpacesThinClientErrorAccessDeniedException,
      workSpacesThinClientErrorInternalServerException,
      workSpacesThinClientErrorResourceNotFoundException,
      workSpacesThinClientErrorThrottlingException,
      workSpacesThinClientErrorValidationException,
    ],
  }) as const;

/** Creates an environment for your thin client devices. */
export const makeCreateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(
      createEnvironmentOperation(),
    ),
  );

/** Deletes a thin client device. Success means AWS accepted the request. */
export const makeDeleteDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(deleteDeviceOperation()),
  );

/** Deletes an environment. Success means AWS accepted the request. */
export const makeDeleteEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(
      deleteEnvironmentOperation(),
    ),
  );

/** Deregisters a thin client device. Success means AWS accepted the request. */
export const makeDeregisterDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(deregisterDeviceOperation()),
  );

/** Returns information for a thin client device. */
export const makeGetDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(getDeviceOperation()),
  );

/** Returns information for an environment. */
export const makeGetEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(getEnvironmentOperation()),
  );

/** Returns information for a software set. */
export const makeGetSoftwareSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(getSoftwareSetOperation()),
  );

/** Returns a list of thin client devices. This call returns one page. Use listDevicesPages to read subsequent pages. */
export const makeListDevices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(listDevicesOperation()),
  );

/** Returns a list of environments. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(listEnvironmentsOperation()),
  );

/** Returns a list of software sets. This call returns one page. Use listSoftwareSetsPages to read subsequent pages. */
export const makeListSoftwareSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(listSoftwareSetsOperation()),
  );

/** Returns a list of tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(
      listTagsForResourceOperation(),
    ),
  );

/** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(tagResourceOperation()),
  );

/** Removes a tag or tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(untagResourceOperation()),
  );

/** Updates a thin client device. */
export const makeUpdateDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(updateDeviceOperation()),
  );

/** Updates an environment. */
export const makeUpdateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(
      updateEnvironmentOperation(),
    ),
  );

/** Updates a software set. Success means AWS accepted the request. */
export const makeUpdateSoftwareSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workSpacesThinClientService)(
      updateSoftwareSetOperation(),
    ),
  );

/** The makeWorkSpacesThinClientClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWorkSpacesThinClientClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(workSpacesThinClientService);
    const bindOperationPages = aws.bindOperationPages(
      workSpacesThinClientService,
    );
    const listDevicesOperationDefinition = listDevicesOperation();
    const listEnvironmentsOperationDefinition = listEnvironmentsOperation();
    const listSoftwareSetsOperationDefinition = listSoftwareSetsOperation();
    return {
      /** Creates an environment for your thin client devices. */
      createEnvironment: bindOperation(createEnvironmentOperation()),
      /** Deletes a thin client device. Success means AWS accepted the request. */
      deleteDevice: bindOperation(deleteDeviceOperation()),
      /** Deletes an environment. Success means AWS accepted the request. */
      deleteEnvironment: bindOperation(deleteEnvironmentOperation()),
      /** Deregisters a thin client device. Success means AWS accepted the request. */
      deregisterDevice: bindOperation(deregisterDeviceOperation()),
      /** Returns information for a thin client device. */
      getDevice: bindOperation(getDeviceOperation()),
      /** Returns information for an environment. */
      getEnvironment: bindOperation(getEnvironmentOperation()),
      /** Returns information for a software set. */
      getSoftwareSet: bindOperation(getSoftwareSetOperation()),
      /** Returns a list of thin client devices. This call returns one page. Use listDevicesPages to read subsequent pages. */
      listDevices: bindOperation(listDevicesOperationDefinition),
      /** Returns a list of environments. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
      listEnvironments: bindOperation(listEnvironmentsOperationDefinition),
      /** Returns a list of software sets. This call returns one page. Use listSoftwareSetsPages to read subsequent pages. */
      listSoftwareSets: bindOperation(listSoftwareSetsOperationDefinition),
      /** Returns a list of tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag or tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a thin client device. */
      updateDevice: bindOperation(updateDeviceOperation()),
      /** Updates an environment. */
      updateEnvironment: bindOperation(updateEnvironmentOperation()),
      /** Updates a software set. Success means AWS accepted the request. */
      updateSoftwareSet: bindOperation(updateSoftwareSetOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDevicesPages: bindOperationPages(listDevicesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentsPages: bindOperationPages(
        listEnvironmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSoftwareSetsPages: bindOperationPages(
        listSoftwareSetsOperationDefinition,
      ),
    };
  },
);

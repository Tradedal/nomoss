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
  ConfigureLogsRequest as Schemas_ConfigureLogsRequest,
  ConfigureLogsResponseContent as Schemas_ConfigureLogsResponseContent,
  CreateAssetRequest as Schemas_CreateAssetRequest,
  CreateAssetResponseContent as Schemas_CreateAssetResponseContent,
  CreatePackagingConfigurationRequest as Schemas_CreatePackagingConfigurationRequest,
  CreatePackagingConfigurationResponseContent as Schemas_CreatePackagingConfigurationResponseContent,
  CreatePackagingGroupRequest as Schemas_CreatePackagingGroupRequest,
  CreatePackagingGroupResponseContent as Schemas_CreatePackagingGroupResponseContent,
  DeleteAssetRequest as Schemas_DeleteAssetRequest,
  DeletePackagingConfigurationRequest as Schemas_DeletePackagingConfigurationRequest,
  DeletePackagingGroupRequest as Schemas_DeletePackagingGroupRequest,
  DescribeAssetRequest as Schemas_DescribeAssetRequest,
  DescribeAssetResponseContent as Schemas_DescribeAssetResponseContent,
  DescribePackagingConfigurationRequest as Schemas_DescribePackagingConfigurationRequest,
  DescribePackagingConfigurationResponseContent as Schemas_DescribePackagingConfigurationResponseContent,
  DescribePackagingGroupRequest as Schemas_DescribePackagingGroupRequest,
  DescribePackagingGroupResponseContent as Schemas_DescribePackagingGroupResponseContent,
  ForbiddenException as Schemas_ForbiddenException,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  ListAssetsRequest as Schemas_ListAssetsRequest,
  ListAssetsResponseContent as Schemas_ListAssetsResponseContent,
  ListPackagingConfigurationsRequest as Schemas_ListPackagingConfigurationsRequest,
  ListPackagingConfigurationsResponseContent as Schemas_ListPackagingConfigurationsResponseContent,
  ListPackagingGroupsRequest as Schemas_ListPackagingGroupsRequest,
  ListPackagingGroupsResponseContent as Schemas_ListPackagingGroupsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotFoundException as Schemas_NotFoundException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UnprocessableEntityException as Schemas_UnprocessableEntityException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdatePackagingGroupRequest as Schemas_UpdatePackagingGroupRequest,
  UpdatePackagingGroupResponseContent as Schemas_UpdatePackagingGroupResponseContent,
} from "./schemas.js";

export const mediaPackageVodService: AwsServiceDefinition = {
  service: "com.amazonaws.mediapackagevod#MediaPackageVod",
  version: "2018-11-07",
  protocol: "restJson1",
  signingName: "mediapackage-vod",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediapackage-vod.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediapackage-vod.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediapackage-vod.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediapackage-vod.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediapackage-vod.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediapackage-vod.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediapackage-vod-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediapackage-vod-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediapackage-vod-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediapackage-vod-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediapackage-vod-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediapackage-vod-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediapackage-vod.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediapackage-vod.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediapackage-vod.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediapackage-vod.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediapackage-vod.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediapackage-vod.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediapackage-vod-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediapackage-vod-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediapackage-vod-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediapackage-vod-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediapackage-vod-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediapackage-vod-fips.{region}.api.amazonwebservices.eu",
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

const mediaPackageVodErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const mediaPackageVodErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas_InternalServerErrorException,
};

const mediaPackageVodErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const mediaPackageVodErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const mediaPackageVodErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const mediaPackageVodErrorUnprocessableEntityException = {
  name: "UnprocessableEntityException",
  retryable: null,
  schema: Schemas_UnprocessableEntityException,
};

const configureLogsOperation = () =>
  ({
    name: "ConfigureLogs",
    method: "PUT",
    path: "/packaging_groups/:Id/configure_logs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ConfigureLogsRequest.mapFields(FxStruct_pick(["Id"])),
      payload: Schemas_ConfigureLogsRequest.mapFields(
        FxStruct_pick(["egressAccessLogs"]),
      ),
    },
    input: Schemas_ConfigureLogsRequest,
    output: Schemas_ConfigureLogsResponseContent,
    errors: [
      mediaPackageVodErrorForbiddenException,
      mediaPackageVodErrorInternalServerErrorException,
      mediaPackageVodErrorNotFoundException,
      mediaPackageVodErrorServiceUnavailableException,
      mediaPackageVodErrorTooManyRequestsException,
      mediaPackageVodErrorUnprocessableEntityException,
    ],
  }) as const;

const createAssetOperation = () =>
  ({
    name: "CreateAsset",
    method: "POST",
    path: "/assets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAssetRequest.mapFields(
        FxStruct_pick([
          "sourceArn",
          "resourceId",
          "id",
          "packagingGroupId",
          "tags",
          "sourceRoleArn",
        ]),
      ),
    },
    input: Schemas_CreateAssetRequest,
    output: Schemas_CreateAssetResponseContent,
    errors: [
      mediaPackageVodErrorForbiddenException,
      mediaPackageVodErrorInternalServerErrorException,
      mediaPackageVodErrorNotFoundException,
      mediaPackageVodErrorServiceUnavailableException,
      mediaPackageVodErrorTooManyRequestsException,
      mediaPackageVodErrorUnprocessableEntityException,
    ],
  }) as const;

const createPackagingConfigurationOperation = () =>
  ({
    name: "CreatePackagingConfiguration",
    method: "POST",
    path: "/packaging_configurations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreatePackagingConfigurationRequest.mapFields(
        FxStruct_pick([
          "mssPackage",
          "cmafPackage",
          "id",
          "hlsPackage",
          "dashPackage",
          "packagingGroupId",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePackagingConfigurationRequest,
    output: Schemas_CreatePackagingConfigurationResponseContent,
    errors: [
      mediaPackageVodErrorForbiddenException,
      mediaPackageVodErrorInternalServerErrorException,
      mediaPackageVodErrorNotFoundException,
      mediaPackageVodErrorServiceUnavailableException,
      mediaPackageVodErrorTooManyRequestsException,
      mediaPackageVodErrorUnprocessableEntityException,
    ],
  }) as const;

const createPackagingGroupOperation = () =>
  ({
    name: "CreatePackagingGroup",
    method: "POST",
    path: "/packaging_groups",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreatePackagingGroupRequest.mapFields(
        FxStruct_pick(["authorization", "egressAccessLogs", "id", "tags"]),
      ),
    },
    input: Schemas_CreatePackagingGroupRequest,
    output: Schemas_CreatePackagingGroupResponseContent,
    errors: [
      mediaPackageVodErrorForbiddenException,
      mediaPackageVodErrorInternalServerErrorException,
      mediaPackageVodErrorNotFoundException,
      mediaPackageVodErrorServiceUnavailableException,
      mediaPackageVodErrorTooManyRequestsException,
      mediaPackageVodErrorUnprocessableEntityException,
    ],
  }) as const;

const deleteAssetOperation = () =>
  ({
    name: "DeleteAsset",
    method: "DELETE",
    path: "/assets/:Id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAssetRequest.mapFields(FxStruct_pick(["Id"])),
    },
    input: Schemas_DeleteAssetRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      mediaPackageVodErrorForbiddenException,
      mediaPackageVodErrorInternalServerErrorException,
      mediaPackageVodErrorNotFoundException,
      mediaPackageVodErrorServiceUnavailableException,
      mediaPackageVodErrorTooManyRequestsException,
      mediaPackageVodErrorUnprocessableEntityException,
    ],
  }) as const;

const deletePackagingConfigurationOperation = () =>
  ({
    name: "DeletePackagingConfiguration",
    method: "DELETE",
    path: "/packaging_configurations/:Id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeletePackagingConfigurationRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DeletePackagingConfigurationRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      mediaPackageVodErrorForbiddenException,
      mediaPackageVodErrorInternalServerErrorException,
      mediaPackageVodErrorNotFoundException,
      mediaPackageVodErrorServiceUnavailableException,
      mediaPackageVodErrorTooManyRequestsException,
      mediaPackageVodErrorUnprocessableEntityException,
    ],
  }) as const;

const deletePackagingGroupOperation = () =>
  ({
    name: "DeletePackagingGroup",
    method: "DELETE",
    path: "/packaging_groups/:Id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeletePackagingGroupRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DeletePackagingGroupRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      mediaPackageVodErrorForbiddenException,
      mediaPackageVodErrorInternalServerErrorException,
      mediaPackageVodErrorNotFoundException,
      mediaPackageVodErrorServiceUnavailableException,
      mediaPackageVodErrorTooManyRequestsException,
      mediaPackageVodErrorUnprocessableEntityException,
    ],
  }) as const;

const describeAssetOperation = () =>
  ({
    name: "DescribeAsset",
    method: "GET",
    path: "/assets/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAssetRequest.mapFields(FxStruct_pick(["Id"])),
    },
    input: Schemas_DescribeAssetRequest,
    output: Schemas_DescribeAssetResponseContent,
    errors: [
      mediaPackageVodErrorForbiddenException,
      mediaPackageVodErrorInternalServerErrorException,
      mediaPackageVodErrorNotFoundException,
      mediaPackageVodErrorServiceUnavailableException,
      mediaPackageVodErrorTooManyRequestsException,
      mediaPackageVodErrorUnprocessableEntityException,
    ],
  }) as const;

const describePackagingConfigurationOperation = () =>
  ({
    name: "DescribePackagingConfiguration",
    method: "GET",
    path: "/packaging_configurations/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribePackagingConfigurationRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DescribePackagingConfigurationRequest,
    output: Schemas_DescribePackagingConfigurationResponseContent,
    errors: [
      mediaPackageVodErrorForbiddenException,
      mediaPackageVodErrorInternalServerErrorException,
      mediaPackageVodErrorNotFoundException,
      mediaPackageVodErrorServiceUnavailableException,
      mediaPackageVodErrorTooManyRequestsException,
      mediaPackageVodErrorUnprocessableEntityException,
    ],
  }) as const;

const describePackagingGroupOperation = () =>
  ({
    name: "DescribePackagingGroup",
    method: "GET",
    path: "/packaging_groups/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribePackagingGroupRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DescribePackagingGroupRequest,
    output: Schemas_DescribePackagingGroupResponseContent,
    errors: [
      mediaPackageVodErrorForbiddenException,
      mediaPackageVodErrorInternalServerErrorException,
      mediaPackageVodErrorNotFoundException,
      mediaPackageVodErrorServiceUnavailableException,
      mediaPackageVodErrorTooManyRequestsException,
      mediaPackageVodErrorUnprocessableEntityException,
    ],
  }) as const;

const listAssetsOperation = () =>
  ({
    name: "ListAssets",
    method: "GET",
    path: "/assets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAssetsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "PackagingGroupId"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          PackagingGroupId: "packagingGroupId",
        }),
      ),
    },
    input: Schemas_ListAssetsRequest,
    output: Schemas_ListAssetsResponseContent,
    errors: [
      mediaPackageVodErrorForbiddenException,
      mediaPackageVodErrorInternalServerErrorException,
      mediaPackageVodErrorNotFoundException,
      mediaPackageVodErrorServiceUnavailableException,
      mediaPackageVodErrorTooManyRequestsException,
      mediaPackageVodErrorUnprocessableEntityException,
    ],
  }) as const;

const listPackagingConfigurationsOperation = () =>
  ({
    name: "ListPackagingConfigurations",
    method: "GET",
    path: "/packaging_configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPackagingConfigurationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "PackagingGroupId"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          PackagingGroupId: "packagingGroupId",
        }),
      ),
    },
    input: Schemas_ListPackagingConfigurationsRequest,
    output: Schemas_ListPackagingConfigurationsResponseContent,
    errors: [
      mediaPackageVodErrorForbiddenException,
      mediaPackageVodErrorInternalServerErrorException,
      mediaPackageVodErrorNotFoundException,
      mediaPackageVodErrorServiceUnavailableException,
      mediaPackageVodErrorTooManyRequestsException,
      mediaPackageVodErrorUnprocessableEntityException,
    ],
  }) as const;

const listPackagingGroupsOperation = () =>
  ({
    name: "ListPackagingGroups",
    method: "GET",
    path: "/packaging_groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPackagingGroupsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListPackagingGroupsRequest,
    output: Schemas_ListPackagingGroupsResponseContent,
    errors: [
      mediaPackageVodErrorForbiddenException,
      mediaPackageVodErrorInternalServerErrorException,
      mediaPackageVodErrorNotFoundException,
      mediaPackageVodErrorServiceUnavailableException,
      mediaPackageVodErrorTooManyRequestsException,
      mediaPackageVodErrorUnprocessableEntityException,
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
    errors: [],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [],
  }) as const;

const updatePackagingGroupOperation = () =>
  ({
    name: "UpdatePackagingGroup",
    method: "PUT",
    path: "/packaging_groups/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePackagingGroupRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_UpdatePackagingGroupRequest.mapFields(
        FxStruct_pick(["authorization"]),
      ),
    },
    input: Schemas_UpdatePackagingGroupRequest,
    output: Schemas_UpdatePackagingGroupResponseContent,
    errors: [
      mediaPackageVodErrorForbiddenException,
      mediaPackageVodErrorInternalServerErrorException,
      mediaPackageVodErrorNotFoundException,
      mediaPackageVodErrorServiceUnavailableException,
      mediaPackageVodErrorTooManyRequestsException,
      mediaPackageVodErrorUnprocessableEntityException,
    ],
  }) as const;

/** Changes the packaging group's properities to configure log subscription */
export const makeConfigureLogs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(configureLogsOperation()),
  );

/** Creates a new MediaPackage VOD Asset resource. */
export const makeCreateAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(createAssetOperation()),
  );

/** Creates a new MediaPackage VOD PackagingConfiguration resource. */
export const makeCreatePackagingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(
      createPackagingConfigurationOperation(),
    ),
  );

/** Creates a new MediaPackage VOD PackagingGroup resource. */
export const makeCreatePackagingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(createPackagingGroupOperation()),
  );

/** Deletes an existing MediaPackage VOD Asset resource. Success means AWS accepted the request. */
export const makeDeleteAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(deleteAssetOperation()),
  );

/** Deletes a MediaPackage VOD PackagingConfiguration resource. Success means AWS accepted the request. */
export const makeDeletePackagingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(
      deletePackagingConfigurationOperation(),
    ),
  );

/** Deletes a MediaPackage VOD PackagingGroup resource. Success means AWS accepted the request. */
export const makeDeletePackagingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(deletePackagingGroupOperation()),
  );

/** Returns a description of a MediaPackage VOD Asset resource. */
export const makeDescribeAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(describeAssetOperation()),
  );

/** Returns a description of a MediaPackage VOD PackagingConfiguration resource. */
export const makeDescribePackagingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(
      describePackagingConfigurationOperation(),
    ),
  );

/** Returns a description of a MediaPackage VOD PackagingGroup resource. */
export const makeDescribePackagingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(
      describePackagingGroupOperation(),
    ),
  );

/** Returns a collection of MediaPackage VOD Asset resources. This call returns one page. Use listAssetsPages to read subsequent pages. */
export const makeListAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(listAssetsOperation()),
  );

/** Returns a collection of MediaPackage VOD PackagingConfiguration resources. This call returns one page. Use listPackagingConfigurationsPages to read subsequent pages. */
export const makeListPackagingConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(
      listPackagingConfigurationsOperation(),
    ),
  );

/** Returns a collection of MediaPackage VOD PackagingGroup resources. This call returns one page. Use listPackagingGroupsPages to read subsequent pages. */
export const makeListPackagingGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(listPackagingGroupsOperation()),
  );

/** Returns a list of the tags assigned to the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(listTagsForResourceOperation()),
  );

/** Adds tags to the specified resource. You can specify one or more tags to add. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(tagResourceOperation()),
  );

/** Removes tags from the specified resource. You can specify one or more tags to remove. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(untagResourceOperation()),
  );

/** Updates a specific packaging group. You can't change the id attribute or any other system-generated attributes. */
export const makeUpdatePackagingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageVodService)(updatePackagingGroupOperation()),
  );

/** The makeMediaPackageVodClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMediaPackageVodClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(mediaPackageVodService);
    const bindOperationPages = aws.bindOperationPages(mediaPackageVodService);
    const listAssetsOperationDefinition = listAssetsOperation();
    const listPackagingConfigurationsOperationDefinition =
      listPackagingConfigurationsOperation();
    const listPackagingGroupsOperationDefinition =
      listPackagingGroupsOperation();
    return {
      /** Changes the packaging group's properities to configure log subscription */
      configureLogs: bindOperation(configureLogsOperation()),
      /** Creates a new MediaPackage VOD Asset resource. */
      createAsset: bindOperation(createAssetOperation()),
      /** Creates a new MediaPackage VOD PackagingConfiguration resource. */
      createPackagingConfiguration: bindOperation(
        createPackagingConfigurationOperation(),
      ),
      /** Creates a new MediaPackage VOD PackagingGroup resource. */
      createPackagingGroup: bindOperation(createPackagingGroupOperation()),
      /** Deletes an existing MediaPackage VOD Asset resource. Success means AWS accepted the request. */
      deleteAsset: bindOperation(deleteAssetOperation()),
      /** Deletes a MediaPackage VOD PackagingConfiguration resource. Success means AWS accepted the request. */
      deletePackagingConfiguration: bindOperation(
        deletePackagingConfigurationOperation(),
      ),
      /** Deletes a MediaPackage VOD PackagingGroup resource. Success means AWS accepted the request. */
      deletePackagingGroup: bindOperation(deletePackagingGroupOperation()),
      /** Returns a description of a MediaPackage VOD Asset resource. */
      describeAsset: bindOperation(describeAssetOperation()),
      /** Returns a description of a MediaPackage VOD PackagingConfiguration resource. */
      describePackagingConfiguration: bindOperation(
        describePackagingConfigurationOperation(),
      ),
      /** Returns a description of a MediaPackage VOD PackagingGroup resource. */
      describePackagingGroup: bindOperation(describePackagingGroupOperation()),
      /** Returns a collection of MediaPackage VOD Asset resources. This call returns one page. Use listAssetsPages to read subsequent pages. */
      listAssets: bindOperation(listAssetsOperationDefinition),
      /** Returns a collection of MediaPackage VOD PackagingConfiguration resources. This call returns one page. Use listPackagingConfigurationsPages to read subsequent pages. */
      listPackagingConfigurations: bindOperation(
        listPackagingConfigurationsOperationDefinition,
      ),
      /** Returns a collection of MediaPackage VOD PackagingGroup resources. This call returns one page. Use listPackagingGroupsPages to read subsequent pages. */
      listPackagingGroups: bindOperation(
        listPackagingGroupsOperationDefinition,
      ),
      /** Returns a list of the tags assigned to the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds tags to the specified resource. You can specify one or more tags to add. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from the specified resource. You can specify one or more tags to remove. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a specific packaging group. You can't change the id attribute or any other system-generated attributes. */
      updatePackagingGroup: bindOperation(updatePackagingGroupOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetsPages: bindOperationPages(listAssetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPackagingConfigurationsPages: bindOperationPages(
        listPackagingConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPackagingGroupsPages: bindOperationPages(
        listPackagingGroupsOperationDefinition,
      ),
    };
  },
);

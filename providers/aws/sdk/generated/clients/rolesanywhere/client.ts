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
  CreateProfileRequest as Schemas_CreateProfileRequest,
  CreateProfileResponseContent as Schemas_CreateProfileResponseContent,
  CreateTrustAnchorRequest as Schemas_CreateTrustAnchorRequest,
  CreateTrustAnchorResponseContent as Schemas_CreateTrustAnchorResponseContent,
  DeleteAttributeMappingRequest as Schemas_DeleteAttributeMappingRequest,
  DeleteAttributeMappingResponseContent as Schemas_DeleteAttributeMappingResponseContent,
  DeleteCrlResponseContent as Schemas_DeleteCrlResponseContent,
  DeleteProfileResponseContent as Schemas_DeleteProfileResponseContent,
  DeleteTrustAnchorResponseContent as Schemas_DeleteTrustAnchorResponseContent,
  DisableCrlResponseContent as Schemas_DisableCrlResponseContent,
  DisableProfileResponseContent as Schemas_DisableProfileResponseContent,
  DisableTrustAnchorResponseContent as Schemas_DisableTrustAnchorResponseContent,
  EnableCrlResponseContent as Schemas_EnableCrlResponseContent,
  EnableProfileResponseContent as Schemas_EnableProfileResponseContent,
  EnableTrustAnchorResponseContent as Schemas_EnableTrustAnchorResponseContent,
  GetCrlResponseContent as Schemas_GetCrlResponseContent,
  GetProfileResponseContent as Schemas_GetProfileResponseContent,
  GetSubjectResponseContent as Schemas_GetSubjectResponseContent,
  GetTrustAnchorResponseContent as Schemas_GetTrustAnchorResponseContent,
  ImportCrlRequest as Schemas_ImportCrlRequest,
  ImportCrlResponseContent as Schemas_ImportCrlResponseContent,
  ListCrlsResponseContent as Schemas_ListCrlsResponseContent,
  ListProfilesResponseContent as Schemas_ListProfilesResponseContent,
  ListRequest as Schemas_ListRequest,
  ListSubjectsResponseContent as Schemas_ListSubjectsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTrustAnchorsResponseContent as Schemas_ListTrustAnchorsResponseContent,
  PutAttributeMappingRequest as Schemas_PutAttributeMappingRequest,
  PutAttributeMappingResponseContent as Schemas_PutAttributeMappingResponseContent,
  PutNotificationSettingsRequest as Schemas_PutNotificationSettingsRequest,
  PutNotificationSettingsResponseContent as Schemas_PutNotificationSettingsResponseContent,
  ResetNotificationSettingsRequest as Schemas_ResetNotificationSettingsRequest,
  ResetNotificationSettingsResponseContent as Schemas_ResetNotificationSettingsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ScalarCrlRequest as Schemas_ScalarCrlRequest,
  ScalarProfileRequest as Schemas_ScalarProfileRequest,
  ScalarSubjectRequest as Schemas_ScalarSubjectRequest,
  ScalarTrustAnchorRequest as Schemas_ScalarTrustAnchorRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateCrlRequest as Schemas_UpdateCrlRequest,
  UpdateCrlResponseContent as Schemas_UpdateCrlResponseContent,
  UpdateProfileRequest as Schemas_UpdateProfileRequest,
  UpdateProfileResponseContent as Schemas_UpdateProfileResponseContent,
  UpdateTrustAnchorRequest as Schemas_UpdateTrustAnchorRequest,
  UpdateTrustAnchorResponseContent as Schemas_UpdateTrustAnchorResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const rolesAnywhereService: AwsServiceDefinition = {
  service: "com.amazonaws.rolesanywhere#RolesAnywhere",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "rolesanywhere",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rolesanywhere.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://rolesanywhere.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rolesanywhere.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rolesanywhere.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rolesanywhere.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rolesanywhere.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rolesanywhere-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://rolesanywhere-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rolesanywhere-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rolesanywhere-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rolesanywhere-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rolesanywhere-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rolesanywhere.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://rolesanywhere.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rolesanywhere.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rolesanywhere.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rolesanywhere.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rolesanywhere.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rolesanywhere-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://rolesanywhere-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rolesanywhere-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rolesanywhere-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rolesanywhere-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rolesanywhere-fips.{region}.api.amazonwebservices.eu",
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

const rolesAnywhereErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const rolesAnywhereErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const rolesAnywhereErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const rolesAnywhereErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const createProfileOperation = () =>
  ({
    name: "CreateProfile",
    method: "POST",
    path: "/profiles",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateProfileRequest.mapFields(
        FxStruct_pick([
          "managedPolicyArns",
          "durationSeconds",
          "acceptRoleSessionName",
          "name",
          "sessionPolicy",
          "requireInstanceProperties",
          "enabled",
          "roleArns",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateProfileRequest,
    output: Schemas_CreateProfileResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const createTrustAnchorOperation = () =>
  ({
    name: "CreateTrustAnchor",
    method: "POST",
    path: "/trustanchors",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateTrustAnchorRequest.mapFields(
        FxStruct_pick([
          "name",
          "source",
          "enabled",
          "tags",
          "notificationSettings",
        ]),
      ),
    },
    input: Schemas_CreateTrustAnchorRequest,
    output: Schemas_CreateTrustAnchorResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const deleteAttributeMappingOperation = () =>
  ({
    name: "DeleteAttributeMapping",
    method: "DELETE",
    path: "/profiles/:profileId/mappings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAttributeMappingRequest.mapFields(
        FxStruct_pick(["profileId"]),
      ),
      query: Schemas_DeleteAttributeMappingRequest.mapFields(
        FxStruct_pick(["certificateField", "specifiers"]),
      ),
    },
    input: Schemas_DeleteAttributeMappingRequest,
    output: Schemas_DeleteAttributeMappingResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const deleteCrlOperation = () =>
  ({
    name: "DeleteCrl",
    method: "DELETE",
    path: "/crl/:crlId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ScalarCrlRequest.mapFields(FxStruct_pick(["crlId"])),
    },
    input: Schemas_ScalarCrlRequest,
    output: Schemas_DeleteCrlResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
    ],
  }) as const;

const deleteProfileOperation = () =>
  ({
    name: "DeleteProfile",
    method: "DELETE",
    path: "/profile/:profileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ScalarProfileRequest.mapFields(
        FxStruct_pick(["profileId"]),
      ),
    },
    input: Schemas_ScalarProfileRequest,
    output: Schemas_DeleteProfileResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
    ],
  }) as const;

const deleteTrustAnchorOperation = () =>
  ({
    name: "DeleteTrustAnchor",
    method: "DELETE",
    path: "/trustanchor/:trustAnchorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ScalarTrustAnchorRequest.mapFields(
        FxStruct_pick(["trustAnchorId"]),
      ),
    },
    input: Schemas_ScalarTrustAnchorRequest,
    output: Schemas_DeleteTrustAnchorResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
    ],
  }) as const;

const disableCrlOperation = () =>
  ({
    name: "DisableCrl",
    method: "POST",
    path: "/crl/:crlId/disable",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ScalarCrlRequest.mapFields(FxStruct_pick(["crlId"])),
    },
    input: Schemas_ScalarCrlRequest,
    output: Schemas_DisableCrlResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
    ],
  }) as const;

const disableProfileOperation = () =>
  ({
    name: "DisableProfile",
    method: "POST",
    path: "/profile/:profileId/disable",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ScalarProfileRequest.mapFields(
        FxStruct_pick(["profileId"]),
      ),
    },
    input: Schemas_ScalarProfileRequest,
    output: Schemas_DisableProfileResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
    ],
  }) as const;

const disableTrustAnchorOperation = () =>
  ({
    name: "DisableTrustAnchor",
    method: "POST",
    path: "/trustanchor/:trustAnchorId/disable",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ScalarTrustAnchorRequest.mapFields(
        FxStruct_pick(["trustAnchorId"]),
      ),
    },
    input: Schemas_ScalarTrustAnchorRequest,
    output: Schemas_DisableTrustAnchorResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
    ],
  }) as const;

const enableCrlOperation = () =>
  ({
    name: "EnableCrl",
    method: "POST",
    path: "/crl/:crlId/enable",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ScalarCrlRequest.mapFields(FxStruct_pick(["crlId"])),
    },
    input: Schemas_ScalarCrlRequest,
    output: Schemas_EnableCrlResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
    ],
  }) as const;

const enableProfileOperation = () =>
  ({
    name: "EnableProfile",
    method: "POST",
    path: "/profile/:profileId/enable",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ScalarProfileRequest.mapFields(
        FxStruct_pick(["profileId"]),
      ),
    },
    input: Schemas_ScalarProfileRequest,
    output: Schemas_EnableProfileResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
    ],
  }) as const;

const enableTrustAnchorOperation = () =>
  ({
    name: "EnableTrustAnchor",
    method: "POST",
    path: "/trustanchor/:trustAnchorId/enable",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ScalarTrustAnchorRequest.mapFields(
        FxStruct_pick(["trustAnchorId"]),
      ),
    },
    input: Schemas_ScalarTrustAnchorRequest,
    output: Schemas_EnableTrustAnchorResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
    ],
  }) as const;

const getCrlOperation = () =>
  ({
    name: "GetCrl",
    method: "GET",
    path: "/crl/:crlId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ScalarCrlRequest.mapFields(FxStruct_pick(["crlId"])),
    },
    input: Schemas_ScalarCrlRequest,
    output: Schemas_GetCrlResponseContent,
    errors: [rolesAnywhereErrorResourceNotFoundException],
  }) as const;

const getProfileOperation = () =>
  ({
    name: "GetProfile",
    method: "GET",
    path: "/profile/:profileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ScalarProfileRequest.mapFields(
        FxStruct_pick(["profileId"]),
      ),
    },
    input: Schemas_ScalarProfileRequest,
    output: Schemas_GetProfileResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
    ],
  }) as const;

const getSubjectOperation = () =>
  ({
    name: "GetSubject",
    method: "GET",
    path: "/subject/:subjectId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ScalarSubjectRequest.mapFields(
        FxStruct_pick(["subjectId"]),
      ),
    },
    input: Schemas_ScalarSubjectRequest,
    output: Schemas_GetSubjectResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
    ],
  }) as const;

const getTrustAnchorOperation = () =>
  ({
    name: "GetTrustAnchor",
    method: "GET",
    path: "/trustanchor/:trustAnchorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ScalarTrustAnchorRequest.mapFields(
        FxStruct_pick(["trustAnchorId"]),
      ),
    },
    input: Schemas_ScalarTrustAnchorRequest,
    output: Schemas_GetTrustAnchorResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const importCrlOperation = () =>
  ({
    name: "ImportCrl",
    method: "POST",
    path: "/crls",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_ImportCrlRequest.mapFields(
        FxStruct_pick(["crlData", "name", "enabled", "tags", "trustAnchorArn"]),
      ),
    },
    input: Schemas_ImportCrlRequest,
    output: Schemas_ImportCrlResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const listCrlsOperation = () =>
  ({
    name: "ListCrls",
    method: "GET",
    path: "/crls",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRequest.mapFields(
        FxStruct_pick(["nextToken", "pageSize"]),
      ),
    },
    input: Schemas_ListRequest,
    output: Schemas_ListCrlsResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const listProfilesOperation = () =>
  ({
    name: "ListProfiles",
    method: "GET",
    path: "/profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRequest.mapFields(
        FxStruct_pick(["nextToken", "pageSize"]),
      ),
    },
    input: Schemas_ListRequest,
    output: Schemas_ListProfilesResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const listSubjectsOperation = () =>
  ({
    name: "ListSubjects",
    method: "GET",
    path: "/subjects",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRequest.mapFields(
        FxStruct_pick(["nextToken", "pageSize"]),
      ),
    },
    input: Schemas_ListRequest,
    output: Schemas_ListSubjectsResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/ListTagsForResource",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const listTrustAnchorsOperation = () =>
  ({
    name: "ListTrustAnchors",
    method: "GET",
    path: "/trustanchors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRequest.mapFields(
        FxStruct_pick(["nextToken", "pageSize"]),
      ),
    },
    input: Schemas_ListRequest,
    output: Schemas_ListTrustAnchorsResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const putAttributeMappingOperation = () =>
  ({
    name: "PutAttributeMapping",
    method: "PUT",
    path: "/profiles/:profileId/mappings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutAttributeMappingRequest.mapFields(
        FxStruct_pick(["profileId"]),
      ),
      payload: Schemas_PutAttributeMappingRequest.mapFields(
        FxStruct_pick(["mappingRules", "certificateField"]),
      ),
    },
    input: Schemas_PutAttributeMappingRequest,
    output: Schemas_PutAttributeMappingResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const putNotificationSettingsOperation = () =>
  ({
    name: "PutNotificationSettings",
    method: "PATCH",
    path: "/put-notifications-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutNotificationSettingsRequest.mapFields(
        FxStruct_pick(["trustAnchorId", "notificationSettings"]),
      ),
    },
    input: Schemas_PutNotificationSettingsRequest,
    output: Schemas_PutNotificationSettingsResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const resetNotificationSettingsOperation = () =>
  ({
    name: "ResetNotificationSettings",
    method: "PATCH",
    path: "/reset-notifications-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ResetNotificationSettingsRequest.mapFields(
        FxStruct_pick(["notificationSettingKeys", "trustAnchorId"]),
      ),
    },
    input: Schemas_ResetNotificationSettingsRequest,
    output: Schemas_ResetNotificationSettingsResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/TagResource",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn", "tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(201),
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorTooManyTagsException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/UntagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["tagKeys", "resourceArn"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const updateCrlOperation = () =>
  ({
    name: "UpdateCrl",
    method: "PATCH",
    path: "/crl/:crlId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCrlRequest.mapFields(FxStruct_pick(["crlId"])),
      payload: Schemas_UpdateCrlRequest.mapFields(
        FxStruct_pick(["crlData", "name"]),
      ),
    },
    input: Schemas_UpdateCrlRequest,
    output: Schemas_UpdateCrlResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const updateProfileOperation = () =>
  ({
    name: "UpdateProfile",
    method: "PATCH",
    path: "/profile/:profileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateProfileRequest.mapFields(
        FxStruct_pick(["profileId"]),
      ),
      payload: Schemas_UpdateProfileRequest.mapFields(
        FxStruct_pick([
          "managedPolicyArns",
          "durationSeconds",
          "acceptRoleSessionName",
          "name",
          "sessionPolicy",
          "roleArns",
        ]),
      ),
    },
    input: Schemas_UpdateProfileRequest,
    output: Schemas_UpdateProfileResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

const updateTrustAnchorOperation = () =>
  ({
    name: "UpdateTrustAnchor",
    method: "PATCH",
    path: "/trustanchor/:trustAnchorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTrustAnchorRequest.mapFields(
        FxStruct_pick(["trustAnchorId"]),
      ),
      payload: Schemas_UpdateTrustAnchorRequest.mapFields(
        FxStruct_pick(["name", "source"]),
      ),
    },
    input: Schemas_UpdateTrustAnchorRequest,
    output: Schemas_UpdateTrustAnchorResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

/** Creates a profile, a list of the roles that Roles Anywhere service is trusted to assume. You use profiles to intersect permissions with IAM managed policies. */
export const makeCreateProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(createProfileOperation()),
  );

/** Creates a trust anchor to establish trust between IAM Roles Anywhere and your certificate authority (CA). You can define a trust anchor as a reference to an Private Certificate Authority (Private CA) or by uploading a CA certificate. Your Amazon Web Services workloads can authenticate with the trust anchor using certificates issued by the CA in exchange for temporary Amazon Web Services credentials. */
export const makeCreateTrustAnchor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(createTrustAnchorOperation()),
  );

/** Delete an entry from the attribute mapping rules enforced by a given profile. */
export const makeDeleteAttributeMapping = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(deleteAttributeMappingOperation()),
  );

/** Deletes a certificate revocation list (CRL). */
export const makeDeleteCrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(deleteCrlOperation()),
  );

/** Deletes a profile. */
export const makeDeleteProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(deleteProfileOperation()),
  );

/** Deletes a trust anchor. */
export const makeDeleteTrustAnchor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(deleteTrustAnchorOperation()),
  );

/** Disables a certificate revocation list (CRL). */
export const makeDisableCrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(disableCrlOperation()),
  );

/** Disables a profile. When disabled, temporary credential requests with this profile fail. */
export const makeDisableProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(disableProfileOperation()),
  );

/** Disables a trust anchor. When disabled, temporary credential requests specifying this trust anchor are unauthorized. */
export const makeDisableTrustAnchor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(disableTrustAnchorOperation()),
  );

/** Enables a certificate revocation list (CRL). When enabled, certificates stored in the CRL are unauthorized to receive session credentials. */
export const makeEnableCrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(enableCrlOperation()),
  );

/** Enables temporary credential requests for a profile. */
export const makeEnableProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(enableProfileOperation()),
  );

/** Enables a trust anchor. When enabled, certificates in the trust anchor chain are authorized for trust validation. */
export const makeEnableTrustAnchor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(enableTrustAnchorOperation()),
  );

/** Gets a certificate revocation list (CRL). */
export const makeGetCrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(getCrlOperation()),
  );

/** Gets a profile. */
export const makeGetProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(getProfileOperation()),
  );

/** Gets a subject, which associates a certificate identity with authentication attempts. The subject stores auditing information such as the status of the last authentication attempt, the certificate data used in the attempt, and the last time the associated identity attempted authentication. */
export const makeGetSubject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(getSubjectOperation()),
  );

/** Gets a trust anchor. */
export const makeGetTrustAnchor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(getTrustAnchorOperation()),
  );

/** Imports the certificate revocation list (CRL). A CRL is a list of certificates that have been revoked by the issuing certificate Authority (CA).In order to be properly imported, a CRL must be in PEM format. IAM Roles Anywhere validates against the CRL before issuing credentials. */
export const makeImportCrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(importCrlOperation()),
  );

/** Lists all certificate revocation lists (CRL) in the authenticated account and Amazon Web Services Region. This call returns one page. Use listCrlsPages to read subsequent pages. */
export const makeListCrls = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(listCrlsOperation()),
  );

/** Lists all profiles in the authenticated account and Amazon Web Services Region. This call returns one page. Use listProfilesPages to read subsequent pages. */
export const makeListProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(listProfilesOperation()),
  );

/** Lists the subjects in the authenticated account and Amazon Web Services Region. This call returns one page. Use listSubjectsPages to read subsequent pages. */
export const makeListSubjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(listSubjectsOperation()),
  );

/** Lists the tags attached to the resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(listTagsForResourceOperation()),
  );

/** Lists the trust anchors in the authenticated account and Amazon Web Services Region. This call returns one page. Use listTrustAnchorsPages to read subsequent pages. */
export const makeListTrustAnchors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(listTrustAnchorsOperation()),
  );

/** Put an entry in the attribute mapping rules that will be enforced by a given profile. A mapping specifies a certificate field and one or more specifiers that have contextual meanings. */
export const makePutAttributeMapping = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(putAttributeMappingOperation()),
  );

/** Attaches a list of notification settings to a trust anchor. */
export const makePutNotificationSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(putNotificationSettingsOperation()),
  );

/** Resets the custom notification setting to IAM Roles Anywhere default setting. */
export const makeResetNotificationSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(
      resetNotificationSettingsOperation(),
    ),
  );

/** Attaches tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(tagResourceOperation()),
  );

/** Removes tags from the resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(untagResourceOperation()),
  );

/** Updates the certificate revocation list (CRL). A CRL is a list of certificates that have been revoked by the issuing certificate authority (CA). IAM Roles Anywhere validates against the CRL before issuing credentials. */
export const makeUpdateCrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(updateCrlOperation()),
  );

/** Updates a profile, a list of the roles that IAM Roles Anywhere service is trusted to assume. You use profiles to intersect permissions with IAM managed policies. */
export const makeUpdateProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(updateProfileOperation()),
  );

/** Updates a trust anchor. You establish trust between IAM Roles Anywhere and your certificate authority (CA) by configuring a trust anchor. You can define a trust anchor as a reference to an Private Certificate Authority (Private CA) or by uploading a CA certificate. Your Amazon Web Services workloads can authenticate with the trust anchor using certificates issued by the CA in exchange for temporary Amazon Web Services credentials. */
export const makeUpdateTrustAnchor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(updateTrustAnchorOperation()),
  );

/** The makeRolesAnywhereClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRolesAnywhereClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(rolesAnywhereService);
    const bindOperationPages = aws.bindOperationPages(rolesAnywhereService);
    const listCrlsOperationDefinition = listCrlsOperation();
    const listProfilesOperationDefinition = listProfilesOperation();
    const listSubjectsOperationDefinition = listSubjectsOperation();
    const listTrustAnchorsOperationDefinition = listTrustAnchorsOperation();
    return {
      /** Creates a profile, a list of the roles that Roles Anywhere service is trusted to assume. You use profiles to intersect permissions with IAM managed policies. */
      createProfile: bindOperation(createProfileOperation()),
      /** Creates a trust anchor to establish trust between IAM Roles Anywhere and your certificate authority (CA). You can define a trust anchor as a reference to an Private Certificate Authority (Private CA) or by uploading a CA certificate. Your Amazon Web Services workloads can authenticate with the trust anchor using certificates issued by the CA in exchange for temporary Amazon Web Services credentials. */
      createTrustAnchor: bindOperation(createTrustAnchorOperation()),
      /** Delete an entry from the attribute mapping rules enforced by a given profile. */
      deleteAttributeMapping: bindOperation(deleteAttributeMappingOperation()),
      /** Deletes a certificate revocation list (CRL). */
      deleteCrl: bindOperation(deleteCrlOperation()),
      /** Deletes a profile. */
      deleteProfile: bindOperation(deleteProfileOperation()),
      /** Deletes a trust anchor. */
      deleteTrustAnchor: bindOperation(deleteTrustAnchorOperation()),
      /** Disables a certificate revocation list (CRL). */
      disableCrl: bindOperation(disableCrlOperation()),
      /** Disables a profile. When disabled, temporary credential requests with this profile fail. */
      disableProfile: bindOperation(disableProfileOperation()),
      /** Disables a trust anchor. When disabled, temporary credential requests specifying this trust anchor are unauthorized. */
      disableTrustAnchor: bindOperation(disableTrustAnchorOperation()),
      /** Enables a certificate revocation list (CRL). When enabled, certificates stored in the CRL are unauthorized to receive session credentials. */
      enableCrl: bindOperation(enableCrlOperation()),
      /** Enables temporary credential requests for a profile. */
      enableProfile: bindOperation(enableProfileOperation()),
      /** Enables a trust anchor. When enabled, certificates in the trust anchor chain are authorized for trust validation. */
      enableTrustAnchor: bindOperation(enableTrustAnchorOperation()),
      /** Gets a certificate revocation list (CRL). */
      getCrl: bindOperation(getCrlOperation()),
      /** Gets a profile. */
      getProfile: bindOperation(getProfileOperation()),
      /** Gets a subject, which associates a certificate identity with authentication attempts. The subject stores auditing information such as the status of the last authentication attempt, the certificate data used in the attempt, and the last time the associated identity attempted authentication. */
      getSubject: bindOperation(getSubjectOperation()),
      /** Gets a trust anchor. */
      getTrustAnchor: bindOperation(getTrustAnchorOperation()),
      /** Imports the certificate revocation list (CRL). A CRL is a list of certificates that have been revoked by the issuing certificate Authority (CA).In order to be properly imported, a CRL must be in PEM format. IAM Roles Anywhere validates against the CRL before issuing credentials. */
      importCrl: bindOperation(importCrlOperation()),
      /** Lists all certificate revocation lists (CRL) in the authenticated account and Amazon Web Services Region. This call returns one page. Use listCrlsPages to read subsequent pages. */
      listCrls: bindOperation(listCrlsOperationDefinition),
      /** Lists all profiles in the authenticated account and Amazon Web Services Region. This call returns one page. Use listProfilesPages to read subsequent pages. */
      listProfiles: bindOperation(listProfilesOperationDefinition),
      /** Lists the subjects in the authenticated account and Amazon Web Services Region. This call returns one page. Use listSubjectsPages to read subsequent pages. */
      listSubjects: bindOperation(listSubjectsOperationDefinition),
      /** Lists the tags attached to the resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the trust anchors in the authenticated account and Amazon Web Services Region. This call returns one page. Use listTrustAnchorsPages to read subsequent pages. */
      listTrustAnchors: bindOperation(listTrustAnchorsOperationDefinition),
      /** Put an entry in the attribute mapping rules that will be enforced by a given profile. A mapping specifies a certificate field and one or more specifiers that have contextual meanings. */
      putAttributeMapping: bindOperation(putAttributeMappingOperation()),
      /** Attaches a list of notification settings to a trust anchor. */
      putNotificationSettings: bindOperation(
        putNotificationSettingsOperation(),
      ),
      /** Resets the custom notification setting to IAM Roles Anywhere default setting. */
      resetNotificationSettings: bindOperation(
        resetNotificationSettingsOperation(),
      ),
      /** Attaches tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from the resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the certificate revocation list (CRL). A CRL is a list of certificates that have been revoked by the issuing certificate authority (CA). IAM Roles Anywhere validates against the CRL before issuing credentials. */
      updateCrl: bindOperation(updateCrlOperation()),
      /** Updates a profile, a list of the roles that IAM Roles Anywhere service is trusted to assume. You use profiles to intersect permissions with IAM managed policies. */
      updateProfile: bindOperation(updateProfileOperation()),
      /** Updates a trust anchor. You establish trust between IAM Roles Anywhere and your certificate authority (CA) by configuring a trust anchor. You can define a trust anchor as a reference to an Private Certificate Authority (Private CA) or by uploading a CA certificate. Your Amazon Web Services workloads can authenticate with the trust anchor using certificates issued by the CA in exchange for temporary Amazon Web Services credentials. */
      updateTrustAnchor: bindOperation(updateTrustAnchorOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCrlsPages: bindOperationPages(listCrlsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProfilesPages: bindOperationPages(listProfilesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubjectsPages: bindOperationPages(listSubjectsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTrustAnchorsPages: bindOperationPages(
        listTrustAnchorsOperationDefinition,
      ),
    };
  },
);

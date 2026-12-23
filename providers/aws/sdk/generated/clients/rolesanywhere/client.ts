import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  CreateProfileRequest,
  CreateProfileResponseContent,
  CreateTrustAnchorRequest,
  CreateTrustAnchorResponseContent,
  DeleteAttributeMappingRequest,
  DeleteAttributeMappingResponseContent,
  DeleteCrlResponseContent,
  DeleteProfileResponseContent,
  DeleteTrustAnchorResponseContent,
  DisableCrlResponseContent,
  DisableProfileResponseContent,
  DisableTrustAnchorResponseContent,
  EnableCrlResponseContent,
  EnableProfileResponseContent,
  EnableTrustAnchorResponseContent,
  GetCrlResponseContent,
  GetProfileResponseContent,
  GetSubjectResponseContent,
  GetTrustAnchorResponseContent,
  ImportCrlRequest,
  ImportCrlResponseContent,
  ListCrlsResponseContent,
  ListProfilesResponseContent,
  ListRequest,
  ListSubjectsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTrustAnchorsResponseContent,
  PutAttributeMappingRequest,
  PutAttributeMappingResponseContent,
  PutNotificationSettingsRequest,
  PutNotificationSettingsResponseContent,
  ResetNotificationSettingsRequest,
  ResetNotificationSettingsResponseContent,
  ResourceNotFoundException,
  ScalarCrlRequest,
  ScalarProfileRequest,
  ScalarSubjectRequest,
  ScalarTrustAnchorRequest,
  ServiceUnavailableException,
  TagResourceRequest,
  TooManyTagsException,
  UntagResourceRequest,
  UpdateCrlRequest,
  UpdateCrlResponseContent,
  UpdateProfileRequest,
  UpdateProfileResponseContent,
  UpdateTrustAnchorRequest,
  UpdateTrustAnchorResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const rolesAnywhereErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: ServiceUnavailableException,
};

const rolesAnywhereErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const rolesAnywhereErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const rolesAnywhereErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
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
      payload: CreateProfileRequest.mapFields(
        pick([
          "aliasName",
          "managedPolicyArns",
          "durationSeconds",
          "acceptRoleSessionName",
          "name",
          "sessionPolicy",
          "tipConfiguration",
          "requireInstanceProperties",
          "enabled",
          "roleArns",
          "tags",
        ]),
      ),
    },
    input: CreateProfileRequest,
    output: CreateProfileResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorServiceUnavailableException,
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
      payload: CreateTrustAnchorRequest.mapFields(
        pick([
          "aliasName",
          "name",
          "crlDpRevocationEnabled",
          "source",
          "enabled",
          "tags",
          "notificationSettings",
        ]),
      ),
    },
    input: CreateTrustAnchorRequest,
    output: CreateTrustAnchorResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: DeleteAttributeMappingRequest.mapFields(pick(["profileId"])),
      query: DeleteAttributeMappingRequest.mapFields(
        pick(["certificateField", "specifiers"]),
      ),
    },
    input: DeleteAttributeMappingRequest,
    output: DeleteAttributeMappingResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: ScalarCrlRequest.mapFields(pick(["crlId"])),
    },
    input: ScalarCrlRequest,
    output: DeleteCrlResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: ScalarProfileRequest.mapFields(pick(["profileId"])),
    },
    input: ScalarProfileRequest,
    output: DeleteProfileResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: ScalarTrustAnchorRequest.mapFields(pick(["trustAnchorId"])),
    },
    input: ScalarTrustAnchorRequest,
    output: DeleteTrustAnchorResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: ScalarCrlRequest.mapFields(pick(["crlId"])),
    },
    input: ScalarCrlRequest,
    output: DisableCrlResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: ScalarProfileRequest.mapFields(pick(["profileId"])),
    },
    input: ScalarProfileRequest,
    output: DisableProfileResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: ScalarTrustAnchorRequest.mapFields(pick(["trustAnchorId"])),
    },
    input: ScalarTrustAnchorRequest,
    output: DisableTrustAnchorResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: ScalarCrlRequest.mapFields(pick(["crlId"])),
    },
    input: ScalarCrlRequest,
    output: EnableCrlResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: ScalarProfileRequest.mapFields(pick(["profileId"])),
    },
    input: ScalarProfileRequest,
    output: EnableProfileResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: ScalarTrustAnchorRequest.mapFields(pick(["trustAnchorId"])),
    },
    input: ScalarTrustAnchorRequest,
    output: EnableTrustAnchorResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: ScalarCrlRequest.mapFields(pick(["crlId"])),
    },
    input: ScalarCrlRequest,
    output: GetCrlResponseContent,
    errors: [
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
    ],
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
      params: ScalarProfileRequest.mapFields(pick(["profileId"])),
    },
    input: ScalarProfileRequest,
    output: GetProfileResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: ScalarSubjectRequest.mapFields(pick(["subjectId"])),
    },
    input: ScalarSubjectRequest,
    output: GetSubjectResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: ScalarTrustAnchorRequest.mapFields(pick(["trustAnchorId"])),
    },
    input: ScalarTrustAnchorRequest,
    output: GetTrustAnchorResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      payload: ImportCrlRequest.mapFields(
        pick([
          "aliasName",
          "crlData",
          "name",
          "enabled",
          "tags",
          "trustAnchorArn",
        ]),
      ),
    },
    input: ImportCrlRequest,
    output: ImportCrlResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorServiceUnavailableException,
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
      query: ListRequest.mapFields(pick(["nextToken", "pageSize"])),
    },
    input: ListRequest,
    output: ListCrlsResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorServiceUnavailableException,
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
      query: ListRequest.mapFields(pick(["nextToken", "pageSize"])),
    },
    input: ListRequest,
    output: ListProfilesResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorServiceUnavailableException,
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
      query: ListRequest.mapFields(pick(["nextToken", "pageSize"])),
    },
    input: ListRequest,
    output: ListSubjectsResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorServiceUnavailableException,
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
      query: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      query: ListRequest.mapFields(pick(["nextToken", "pageSize"])),
    },
    input: ListRequest,
    output: ListTrustAnchorsResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: PutAttributeMappingRequest.mapFields(pick(["profileId"])),
      payload: PutAttributeMappingRequest.mapFields(
        pick(["mappingRules", "certificateField"]),
      ),
    },
    input: PutAttributeMappingRequest,
    output: PutAttributeMappingResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      payload: PutNotificationSettingsRequest.mapFields(
        pick(["trustAnchorId", "notificationSettings"]),
      ),
    },
    input: PutNotificationSettingsRequest,
    output: PutNotificationSettingsResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      payload: ResetNotificationSettingsRequest.mapFields(
        pick(["notificationSettingKeys", "trustAnchorId"]),
      ),
    },
    input: ResetNotificationSettingsRequest,
    output: ResetNotificationSettingsResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      payload: TagResourceRequest.mapFields(pick(["resourceArn", "tags"])),
    },
    input: TagResourceRequest,
    output: Empty(201),
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      payload: UntagResourceRequest.mapFields(pick(["tagKeys", "resourceArn"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: UpdateCrlRequest.mapFields(pick(["crlId"])),
      payload: UpdateCrlRequest.mapFields(
        pick(["aliasName", "crlData", "name"]),
      ),
    },
    input: UpdateCrlRequest,
    output: UpdateCrlResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: UpdateProfileRequest.mapFields(pick(["profileId"])),
      payload: UpdateProfileRequest.mapFields(
        pick([
          "aliasName",
          "managedPolicyArns",
          "durationSeconds",
          "acceptRoleSessionName",
          "name",
          "sessionPolicy",
          "tipConfiguration",
          "roleArns",
        ]),
      ),
    },
    input: UpdateProfileRequest,
    output: UpdateProfileResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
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
      params: UpdateTrustAnchorRequest.mapFields(pick(["trustAnchorId"])),
      payload: UpdateTrustAnchorRequest.mapFields(
        pick(["aliasName", "name", "crlDpRevocationEnabled", "source"]),
      ),
    },
    input: UpdateTrustAnchorRequest,
    output: UpdateTrustAnchorResponseContent,
    errors: [
      rolesAnywhereErrorAccessDeniedException,
      rolesAnywhereErrorResourceNotFoundException,
      rolesAnywhereErrorServiceUnavailableException,
      rolesAnywhereErrorValidationException,
    ],
  }) as const;

/** Creates a profile, a list of the roles that Roles Anywhere service is trusted to assume. You use profiles to intersect permissions with IAM managed policies. */
export const makeCreateProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(createProfileOperation()),
  );

/** Creates a trust anchor to establish trust between IAM Roles Anywhere and your certificate authority (CA). You can define a trust anchor as a reference to an Private Certificate Authority (Private CA) or by uploading a CA certificate. Your Amazon Web Services workloads can authenticate with the trust anchor using certificates issued by the CA in exchange for temporary Amazon Web Services credentials. */
export const makeCreateTrustAnchor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(createTrustAnchorOperation()),
  );

/** Delete an entry from the attribute mapping rules enforced by a given profile. */
export const makeDeleteAttributeMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(deleteAttributeMappingOperation()),
  );

/** Deletes a certificate revocation list (CRL). */
export const makeDeleteCrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(deleteCrlOperation()),
  );

/** Deletes a profile. */
export const makeDeleteProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(deleteProfileOperation()),
  );

/** Deletes a trust anchor. */
export const makeDeleteTrustAnchor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(deleteTrustAnchorOperation()),
  );

/** Disables a certificate revocation list (CRL). */
export const makeDisableCrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(disableCrlOperation()),
  );

/** Disables a profile. When disabled, temporary credential requests with this profile fail. */
export const makeDisableProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(disableProfileOperation()),
  );

/** Disables a trust anchor. When disabled, temporary credential requests specifying this trust anchor are unauthorized. */
export const makeDisableTrustAnchor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(disableTrustAnchorOperation()),
  );

/** Enables a certificate revocation list (CRL). When enabled, certificates stored in the CRL are unauthorized to receive session credentials. */
export const makeEnableCrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(enableCrlOperation()),
  );

/** Enables temporary credential requests for a profile. */
export const makeEnableProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(enableProfileOperation()),
  );

/** Enables a trust anchor. When enabled, certificates in the trust anchor chain are authorized for trust validation. */
export const makeEnableTrustAnchor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(enableTrustAnchorOperation()),
  );

/** Gets a certificate revocation list (CRL). */
export const makeGetCrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(getCrlOperation()),
  );

/** Gets a profile. */
export const makeGetProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(getProfileOperation()),
  );

/** Gets a subject, which associates a certificate identity with authentication attempts. The subject stores auditing information such as the status of the last authentication attempt, the certificate data used in the attempt, and the last time the associated identity attempted authentication. */
export const makeGetSubject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(getSubjectOperation()),
  );

/** Gets a trust anchor. */
export const makeGetTrustAnchor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(getTrustAnchorOperation()),
  );

/** Imports the certificate revocation list (CRL). A CRL is a list of certificates that have been revoked by the issuing certificate Authority (CA).In order to be properly imported, a CRL must be in PEM format. IAM Roles Anywhere validates against the CRL before issuing credentials. */
export const makeImportCrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(importCrlOperation()),
  );

/** Lists all certificate revocation lists (CRL) in the authenticated account and Amazon Web Services Region. This call returns one page. Use listCrlsPages to read subsequent pages. */
export const makeListCrls = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(listCrlsOperation()),
  );

/** Lists all profiles in the authenticated account and Amazon Web Services Region. This call returns one page. Use listProfilesPages to read subsequent pages. */
export const makeListProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(listProfilesOperation()),
  );

/** Lists the subjects in the authenticated account and Amazon Web Services Region. This call returns one page. Use listSubjectsPages to read subsequent pages. */
export const makeListSubjects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(listSubjectsOperation()),
  );

/** Lists the tags attached to the resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(listTagsForResourceOperation()),
  );

/** Lists the trust anchors in the authenticated account and Amazon Web Services Region. This call returns one page. Use listTrustAnchorsPages to read subsequent pages. */
export const makeListTrustAnchors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(listTrustAnchorsOperation()),
  );

/** Put an entry in the attribute mapping rules that will be enforced by a given profile. A mapping specifies a certificate field and one or more specifiers that have contextual meanings. */
export const makePutAttributeMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(putAttributeMappingOperation()),
  );

/** Attaches a list of notification settings to a trust anchor. */
export const makePutNotificationSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(putNotificationSettingsOperation()),
  );

/** Resets the custom notification setting to IAM Roles Anywhere default setting. */
export const makeResetNotificationSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(
      resetNotificationSettingsOperation(),
    ),
  );

/** Attaches tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(tagResourceOperation()),
  );

/** Removes tags from the resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(untagResourceOperation()),
  );

/** Updates the certificate revocation list (CRL). A CRL is a list of certificates that have been revoked by the issuing certificate authority (CA). IAM Roles Anywhere validates against the CRL before issuing credentials. */
export const makeUpdateCrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(updateCrlOperation()),
  );

/** Updates a profile, a list of the roles that IAM Roles Anywhere service is trusted to assume. You use profiles to intersect permissions with IAM managed policies. */
export const makeUpdateProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(updateProfileOperation()),
  );

/** Updates a trust anchor. You establish trust between IAM Roles Anywhere and your certificate authority (CA) by configuring a trust anchor. You can define a trust anchor as a reference to an Private Certificate Authority (Private CA) or by uploading a CA certificate. Your Amazon Web Services workloads can authenticate with the trust anchor using certificates issued by the CA in exchange for temporary Amazon Web Services credentials. */
export const makeUpdateTrustAnchor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rolesAnywhereService)(updateTrustAnchorOperation()),
  );

/** The makeRolesAnywhereClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRolesAnywhereClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    putNotificationSettings: bindOperation(putNotificationSettingsOperation()),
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
});

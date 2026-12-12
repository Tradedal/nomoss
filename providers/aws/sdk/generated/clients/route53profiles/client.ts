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
  AssociateProfileRequest as Schemas_AssociateProfileRequest,
  AssociateProfileResponseContent as Schemas_AssociateProfileResponseContent,
  AssociateResourceToProfileRequest as Schemas_AssociateResourceToProfileRequest,
  AssociateResourceToProfileResponseContent as Schemas_AssociateResourceToProfileResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateProfileRequest as Schemas_CreateProfileRequest,
  CreateProfileResponseContent as Schemas_CreateProfileResponseContent,
  DeleteProfileRequest as Schemas_DeleteProfileRequest,
  DeleteProfileResponseContent as Schemas_DeleteProfileResponseContent,
  DisassociateProfileRequest as Schemas_DisassociateProfileRequest,
  DisassociateProfileResponseContent as Schemas_DisassociateProfileResponseContent,
  DisassociateResourceFromProfileRequest as Schemas_DisassociateResourceFromProfileRequest,
  DisassociateResourceFromProfileResponseContent as Schemas_DisassociateResourceFromProfileResponseContent,
  GetProfileAssociationRequest as Schemas_GetProfileAssociationRequest,
  GetProfileAssociationResponseContent as Schemas_GetProfileAssociationResponseContent,
  GetProfileRequest as Schemas_GetProfileRequest,
  GetProfileResourceAssociationRequest as Schemas_GetProfileResourceAssociationRequest,
  GetProfileResourceAssociationResponseContent as Schemas_GetProfileResourceAssociationResponseContent,
  GetProfileResponseContent as Schemas_GetProfileResponseContent,
  InternalServiceErrorException as Schemas_InternalServiceErrorException,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  InvalidParameterException as Schemas_InvalidParameterException,
  LimitExceededException as Schemas_LimitExceededException,
  ListProfileAssociationsRequest as Schemas_ListProfileAssociationsRequest,
  ListProfileAssociationsResponseContent as Schemas_ListProfileAssociationsResponseContent,
  ListProfileResourceAssociationsRequest as Schemas_ListProfileResourceAssociationsRequest,
  ListProfileResourceAssociationsResponseContent as Schemas_ListProfileResourceAssociationsResponseContent,
  ListProfilesRequest as Schemas_ListProfilesRequest,
  ListProfilesResponseContent as Schemas_ListProfilesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceExistsException as Schemas_ResourceExistsException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateProfileResourceAssociationRequest as Schemas_UpdateProfileResourceAssociationRequest,
  UpdateProfileResourceAssociationResponseContent as Schemas_UpdateProfileResourceAssociationResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const route53ProfilesService: AwsServiceDefinition = {
  service: "com.amazonaws.route53profiles#Route53Profiles",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "route53profiles",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53profiles.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53profiles.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53profiles.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53profiles.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53profiles.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53profiles.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53profiles-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53profiles-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53profiles-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53profiles-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53profiles-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53profiles-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53profiles.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53profiles.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53profiles.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53profiles.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53profiles.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53profiles.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53profiles-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53profiles-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53profiles-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53profiles-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53profiles-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53profiles-fips.{region}.api.amazonwebservices.eu",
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

const route53ProfilesErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const route53ProfilesErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const route53ProfilesErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const route53ProfilesErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const route53ProfilesErrorResourceExistsException = {
  name: "ResourceExistsException",
  retryable: null,
  schema: Schemas_ResourceExistsException,
};

const route53ProfilesErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const route53ProfilesErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const route53ProfilesErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const route53ProfilesErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: null,
  schema: Schemas_InternalServiceErrorException,
};

const route53ProfilesErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const associateProfileOperation = () =>
  ({
    name: "AssociateProfile",
    method: "POST",
    path: "/profileassociation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AssociateProfileRequest.mapFields(
        FxStruct_pick(["ProfileId", "ResourceId", "Tags", "Name"]),
      ),
    },
    input: Schemas_AssociateProfileRequest,
    output: Schemas_AssociateProfileResponseContent,
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorConflictException,
      route53ProfilesErrorInvalidParameterException,
      route53ProfilesErrorLimitExceededException,
      route53ProfilesErrorResourceExistsException,
      route53ProfilesErrorResourceNotFoundException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
  }) as const;

const associateResourceToProfileOperation = () =>
  ({
    name: "AssociateResourceToProfile",
    method: "POST",
    path: "/profileresourceassociation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AssociateResourceToProfileRequest.mapFields(
        FxStruct_pick([
          "ProfileId",
          "ResourceArn",
          "ResourceProperties",
          "Name",
        ]),
      ),
    },
    input: Schemas_AssociateResourceToProfileRequest,
    output: Schemas_AssociateResourceToProfileResponseContent,
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorConflictException,
      route53ProfilesErrorInternalServiceErrorException,
      route53ProfilesErrorInvalidParameterException,
      route53ProfilesErrorLimitExceededException,
      route53ProfilesErrorResourceNotFoundException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
  }) as const;

const createProfileOperation = () =>
  ({
    name: "CreateProfile",
    method: "POST",
    path: "/profile",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateProfileRequest.mapFields(
        FxStruct_pick(["ClientToken", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreateProfileRequest,
    output: Schemas_CreateProfileResponseContent,
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorInvalidParameterException,
      route53ProfilesErrorLimitExceededException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
  }) as const;

const deleteProfileOperation = () =>
  ({
    name: "DeleteProfile",
    method: "DELETE",
    path: "/profile/:ProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteProfileRequest.mapFields(
        FxStruct_pick(["ProfileId"]),
      ),
    },
    input: Schemas_DeleteProfileRequest,
    output: Schemas_DeleteProfileResponseContent,
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorConflictException,
      route53ProfilesErrorResourceNotFoundException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
  }) as const;

const disassociateProfileOperation = () =>
  ({
    name: "DisassociateProfile",
    method: "DELETE",
    path: "/profileassociation/Profileid/:ProfileId/resourceid/:ResourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateProfileRequest.mapFields(
        FxStruct_pick(["ProfileId", "ResourceId"]),
      ),
    },
    input: Schemas_DisassociateProfileRequest,
    output: Schemas_DisassociateProfileResponseContent,
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorInvalidParameterException,
      route53ProfilesErrorLimitExceededException,
      route53ProfilesErrorResourceNotFoundException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
  }) as const;

const disassociateResourceFromProfileOperation = () =>
  ({
    name: "DisassociateResourceFromProfile",
    method: "DELETE",
    path: "/profileresourceassociation/profileid/:ProfileId/resourcearn/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateResourceFromProfileRequest.mapFields(
        FxStruct_pick(["ProfileId", "ResourceArn"]),
      ),
    },
    input: Schemas_DisassociateResourceFromProfileRequest,
    output: Schemas_DisassociateResourceFromProfileResponseContent,
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorConflictException,
      route53ProfilesErrorInternalServiceErrorException,
      route53ProfilesErrorInvalidParameterException,
      route53ProfilesErrorLimitExceededException,
      route53ProfilesErrorResourceNotFoundException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
  }) as const;

const getProfileOperation = () =>
  ({
    name: "GetProfile",
    method: "GET",
    path: "/profile/:ProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProfileRequest.mapFields(FxStruct_pick(["ProfileId"])),
    },
    input: Schemas_GetProfileRequest,
    output: Schemas_GetProfileResponseContent,
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorResourceNotFoundException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
  }) as const;

const getProfileAssociationOperation = () =>
  ({
    name: "GetProfileAssociation",
    method: "GET",
    path: "/profileassociation/:ProfileAssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProfileAssociationRequest.mapFields(
        FxStruct_pick(["ProfileAssociationId"]),
      ),
    },
    input: Schemas_GetProfileAssociationRequest,
    output: Schemas_GetProfileAssociationResponseContent,
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorResourceNotFoundException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
  }) as const;

const getProfileResourceAssociationOperation = () =>
  ({
    name: "GetProfileResourceAssociation",
    method: "GET",
    path: "/profileresourceassociation/:ProfileResourceAssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProfileResourceAssociationRequest.mapFields(
        FxStruct_pick(["ProfileResourceAssociationId"]),
      ),
    },
    input: Schemas_GetProfileResourceAssociationRequest,
    output: Schemas_GetProfileResourceAssociationResponseContent,
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorInvalidParameterException,
      route53ProfilesErrorResourceNotFoundException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
  }) as const;

const listProfileAssociationsOperation = () =>
  ({
    name: "ListProfileAssociations",
    method: "GET",
    path: "/profileassociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListProfileAssociationsRequest.mapFields(
        FxStruct_pick(["ProfileId", "NextToken", "ResourceId", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          ProfileId: "profileId",
          NextToken: "nextToken",
          ResourceId: "resourceId",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListProfileAssociationsRequest,
    output: Schemas_ListProfileAssociationsResponseContent,
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorInvalidNextTokenException,
      route53ProfilesErrorInvalidParameterException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
  }) as const;

const listProfileResourceAssociationsOperation = () =>
  ({
    name: "ListProfileResourceAssociations",
    method: "GET",
    path: "/profileresourceassociations/profileid/:ProfileId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProfileResourceAssociationsRequest.mapFields(
        FxStruct_pick(["ProfileId"]),
      ),
      query: Schemas_ListProfileResourceAssociationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "ResourceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceType: "resourceType",
        }),
      ),
    },
    input: Schemas_ListProfileResourceAssociationsRequest,
    output: Schemas_ListProfileResourceAssociationsResponseContent,
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorInternalServiceErrorException,
      route53ProfilesErrorInvalidNextTokenException,
      route53ProfilesErrorInvalidParameterException,
      route53ProfilesErrorResourceNotFoundException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
  }) as const;

const listProfilesOperation = () =>
  ({
    name: "ListProfiles",
    method: "GET",
    path: "/profiles",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListProfilesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListProfilesRequest,
    output: Schemas_ListProfilesResponseContent,
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorInvalidNextTokenException,
      route53ProfilesErrorInvalidParameterException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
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
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorConflictException,
      route53ProfilesErrorResourceNotFoundException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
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
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorResourceNotFoundException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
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
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorConflictException,
      route53ProfilesErrorResourceNotFoundException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
  }) as const;

const updateProfileResourceAssociationOperation = () =>
  ({
    name: "UpdateProfileResourceAssociation",
    method: "PATCH",
    path: "/profileresourceassociation/:ProfileResourceAssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateProfileResourceAssociationRequest.mapFields(
        FxStruct_pick(["ProfileResourceAssociationId"]),
      ),
      payload: Schemas_UpdateProfileResourceAssociationRequest.mapFields(
        FxStruct_pick(["ResourceProperties", "Name"]),
      ),
    },
    input: Schemas_UpdateProfileResourceAssociationRequest,
    output: Schemas_UpdateProfileResourceAssociationResponseContent,
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorConflictException,
      route53ProfilesErrorInternalServiceErrorException,
      route53ProfilesErrorInvalidParameterException,
      route53ProfilesErrorLimitExceededException,
      route53ProfilesErrorResourceNotFoundException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
  }) as const;

/** Associates a Route 53 Profiles profile with a VPC. A VPC can have only one Profile associated with it, but a Profile can be associated with 1000 of VPCs (and you can request a higher quota). For more information, see https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DNSLimitations.html#limits-api-entities. */
export const makeAssociateProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(associateProfileOperation()),
  );

/** Associates a DNS reource configuration to a Route 53 Profile. */
export const makeAssociateResourceToProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(
      associateResourceToProfileOperation(),
    ),
  );

/** Creates an empty Route 53 Profile. */
export const makeCreateProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(createProfileOperation()),
  );

/** Deletes the specified Route 53 Profile. Before you can delete a profile, you must first disassociate it from all VPCs. */
export const makeDeleteProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(deleteProfileOperation()),
  );

/** Dissociates a specified Route 53 Profile from the specified VPC. */
export const makeDisassociateProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(disassociateProfileOperation()),
  );

/** Dissoaciated a specified resource, from the Route 53 Profile. */
export const makeDisassociateResourceFromProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(
      disassociateResourceFromProfileOperation(),
    ),
  );

/** Returns information about a specified Route 53 Profile, such as whether whether the Profile is shared, and the current status of the Profile. */
export const makeGetProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(getProfileOperation()),
  );

/** Retrieves a Route 53 Profile association for a VPC. A VPC can have only one Profile association, but a Profile can be associated with up to 5000 VPCs. */
export const makeGetProfileAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(getProfileAssociationOperation()),
  );

/** Returns information about a specified Route 53 Profile resource association. */
export const makeGetProfileResourceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(
      getProfileResourceAssociationOperation(),
    ),
  );

/** Lists all the VPCs that the specified Route 53 Profile is associated with. This call returns one page. Use listProfileAssociationsPages to read subsequent pages. */
export const makeListProfileAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(
      listProfileAssociationsOperation(),
    ),
  );

/** Lists all the resource associations for the specified Route 53 Profile. This call returns one page. Use listProfileResourceAssociationsPages to read subsequent pages. */
export const makeListProfileResourceAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(
      listProfileResourceAssociationsOperation(),
    ),
  );

/** Lists all the Route 53 Profiles associated with your Amazon Web Services account. This call returns one page. Use listProfilesPages to read subsequent pages. */
export const makeListProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(listProfilesOperation()),
  );

/** Lists the tags that you associated with the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(listTagsForResourceOperation()),
  );

/** Adds one or more tags to a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(tagResourceOperation()),
  );

/** Removes one or more tags from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(untagResourceOperation()),
  );

/** Updates the specified Route 53 Profile resourse association. */
export const makeUpdateProfileResourceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(
      updateProfileResourceAssociationOperation(),
    ),
  );

/** The makeRoute53ProfilesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRoute53ProfilesClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(route53ProfilesService);
    const bindOperationPages = aws.bindOperationPages(route53ProfilesService);
    const listProfileAssociationsOperationDefinition =
      listProfileAssociationsOperation();
    const listProfileResourceAssociationsOperationDefinition =
      listProfileResourceAssociationsOperation();
    const listProfilesOperationDefinition = listProfilesOperation();
    return {
      /** Associates a Route 53 Profiles profile with a VPC. A VPC can have only one Profile associated with it, but a Profile can be associated with 1000 of VPCs (and you can request a higher quota). For more information, see https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DNSLimitations.html#limits-api-entities. */
      associateProfile: bindOperation(associateProfileOperation()),
      /** Associates a DNS reource configuration to a Route 53 Profile. */
      associateResourceToProfile: bindOperation(
        associateResourceToProfileOperation(),
      ),
      /** Creates an empty Route 53 Profile. */
      createProfile: bindOperation(createProfileOperation()),
      /** Deletes the specified Route 53 Profile. Before you can delete a profile, you must first disassociate it from all VPCs. */
      deleteProfile: bindOperation(deleteProfileOperation()),
      /** Dissociates a specified Route 53 Profile from the specified VPC. */
      disassociateProfile: bindOperation(disassociateProfileOperation()),
      /** Dissoaciated a specified resource, from the Route 53 Profile. */
      disassociateResourceFromProfile: bindOperation(
        disassociateResourceFromProfileOperation(),
      ),
      /** Returns information about a specified Route 53 Profile, such as whether whether the Profile is shared, and the current status of the Profile. */
      getProfile: bindOperation(getProfileOperation()),
      /** Retrieves a Route 53 Profile association for a VPC. A VPC can have only one Profile association, but a Profile can be associated with up to 5000 VPCs. */
      getProfileAssociation: bindOperation(getProfileAssociationOperation()),
      /** Returns information about a specified Route 53 Profile resource association. */
      getProfileResourceAssociation: bindOperation(
        getProfileResourceAssociationOperation(),
      ),
      /** Lists all the VPCs that the specified Route 53 Profile is associated with. This call returns one page. Use listProfileAssociationsPages to read subsequent pages. */
      listProfileAssociations: bindOperation(
        listProfileAssociationsOperationDefinition,
      ),
      /** Lists all the resource associations for the specified Route 53 Profile. This call returns one page. Use listProfileResourceAssociationsPages to read subsequent pages. */
      listProfileResourceAssociations: bindOperation(
        listProfileResourceAssociationsOperationDefinition,
      ),
      /** Lists all the Route 53 Profiles associated with your Amazon Web Services account. This call returns one page. Use listProfilesPages to read subsequent pages. */
      listProfiles: bindOperation(listProfilesOperationDefinition),
      /** Lists the tags that you associated with the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds one or more tags to a specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from a specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the specified Route 53 Profile resourse association. */
      updateProfileResourceAssociation: bindOperation(
        updateProfileResourceAssociationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProfileAssociationsPages: bindOperationPages(
        listProfileAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProfileResourceAssociationsPages: bindOperationPages(
        listProfileResourceAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProfilesPages: bindOperationPages(listProfilesOperationDefinition),
    };
  },
);

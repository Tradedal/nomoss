import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  AssociateProfileRequest,
  AssociateProfileResponseContent,
  AssociateResourceToProfileRequest,
  AssociateResourceToProfileResponseContent,
  ConflictException,
  CreateProfileRequest,
  CreateProfileResponseContent,
  DeleteProfileRequest,
  DeleteProfileResponseContent,
  DisassociateProfileRequest,
  DisassociateProfileResponseContent,
  DisassociateResourceFromProfileRequest,
  DisassociateResourceFromProfileResponseContent,
  GetProfileAssociationRequest,
  GetProfileAssociationResponseContent,
  GetProfileRequest,
  GetProfileResourceAssociationRequest,
  GetProfileResourceAssociationResponseContent,
  GetProfileResponseContent,
  InternalServiceErrorException,
  InvalidNextTokenException,
  InvalidParameterException,
  LimitExceededException,
  ListProfileAssociationsRequest,
  ListProfileAssociationsResponseContent,
  ListProfileResourceAssociationsRequest,
  ListProfileResourceAssociationsResponseContent,
  ListProfilesRequest,
  ListProfilesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ResourceExistsException,
  ResourceNotFoundException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateProfileAssociationRequest,
  UpdateProfileAssociationResponseContent,
  UpdateProfileResourceAssociationRequest,
  UpdateProfileResourceAssociationResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const route53ProfilesErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const route53ProfilesErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const route53ProfilesErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const route53ProfilesErrorResourceExistsException = {
  name: "ResourceExistsException",
  retryable: null,
  schema: ResourceExistsException,
};

const route53ProfilesErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const route53ProfilesErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const route53ProfilesErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const route53ProfilesErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: {},
  schema: InternalServiceErrorException,
};

const route53ProfilesErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: InvalidNextTokenException,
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
      payload: AssociateProfileRequest.mapFields(
        pick(["ProfileId", "ResourceId", "Priority", "Tags", "Name"]),
      ),
    },
    input: AssociateProfileRequest,
    output: AssociateProfileResponseContent,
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
      payload: AssociateResourceToProfileRequest.mapFields(
        pick(["ProfileId", "ResourceArn", "ResourceProperties", "Name"]),
      ),
    },
    input: AssociateResourceToProfileRequest,
    output: AssociateResourceToProfileResponseContent,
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
      payload: CreateProfileRequest.mapFields(
        pick(["ClientToken", "Tags", "Name"]),
      ),
    },
    input: CreateProfileRequest,
    output: CreateProfileResponseContent,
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
      params: DeleteProfileRequest.mapFields(pick(["ProfileId"])),
    },
    input: DeleteProfileRequest,
    output: DeleteProfileResponseContent,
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
      params: DisassociateProfileRequest.mapFields(
        pick(["ProfileId", "ResourceId"]),
      ),
    },
    input: DisassociateProfileRequest,
    output: DisassociateProfileResponseContent,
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
      params: DisassociateResourceFromProfileRequest.mapFields(
        pick(["ProfileId", "ResourceArn"]),
      ),
    },
    input: DisassociateResourceFromProfileRequest,
    output: DisassociateResourceFromProfileResponseContent,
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
      params: GetProfileRequest.mapFields(pick(["ProfileId"])),
    },
    input: GetProfileRequest,
    output: GetProfileResponseContent,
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
      params: GetProfileAssociationRequest.mapFields(
        pick(["ProfileAssociationId"]),
      ),
    },
    input: GetProfileAssociationRequest,
    output: GetProfileAssociationResponseContent,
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
      params: GetProfileResourceAssociationRequest.mapFields(
        pick(["ProfileResourceAssociationId"]),
      ),
    },
    input: GetProfileResourceAssociationRequest,
    output: GetProfileResourceAssociationResponseContent,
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
      query: ListProfileAssociationsRequest.mapFields(
        pick(["ProfileId", "NextToken", "ResourceId", "MaxResults"]),
      ).pipe(
        encodeKeys({
          ProfileId: "profileId",
          NextToken: "nextToken",
          ResourceId: "resourceId",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListProfileAssociationsRequest,
    output: ListProfileAssociationsResponseContent,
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
      params: ListProfileResourceAssociationsRequest.mapFields(
        pick(["ProfileId"]),
      ),
      query: ListProfileResourceAssociationsRequest.mapFields(
        pick(["ResourceArn", "NextToken", "MaxResults", "ResourceType"]),
      ).pipe(
        encodeKeys({
          ResourceArn: "resourceArn",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceType: "resourceType",
        }),
      ),
    },
    input: ListProfileResourceAssociationsRequest,
    output: ListProfileResourceAssociationsResponseContent,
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
      query: ListProfilesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListProfilesRequest,
    output: ListProfilesResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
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
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(204),
    errors: [
      route53ProfilesErrorAccessDeniedException,
      route53ProfilesErrorConflictException,
      route53ProfilesErrorResourceNotFoundException,
      route53ProfilesErrorThrottlingException,
      route53ProfilesErrorValidationException,
    ],
  }) as const;

const updateProfileAssociationOperation = () =>
  ({
    name: "UpdateProfileAssociation",
    method: "PATCH",
    path: "/profileassociation/:ProfileAssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateProfileAssociationRequest.mapFields(
        pick(["ProfileAssociationId"]),
      ),
      payload: UpdateProfileAssociationRequest.mapFields(
        pick(["Priority", "Name"]),
      ),
    },
    input: UpdateProfileAssociationRequest,
    output: UpdateProfileAssociationResponseContent,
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

const updateProfileResourceAssociationOperation = () =>
  ({
    name: "UpdateProfileResourceAssociation",
    method: "PATCH",
    path: "/profileresourceassociation/:ProfileResourceAssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateProfileResourceAssociationRequest.mapFields(
        pick(["ProfileResourceAssociationId"]),
      ),
      payload: UpdateProfileResourceAssociationRequest.mapFields(
        pick(["ResourceProperties", "Name"]),
      ),
    },
    input: UpdateProfileResourceAssociationRequest,
    output: UpdateProfileResourceAssociationResponseContent,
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

/** Associates a Route 53 Profiles profile with a VPC. A VPC can have up to two Profile associations. A Profile can be associated with up to 1,000 VPCs, and you can request a higher quota for the number of VPCs. For more information, see Quotas on Route 53 Profiles. */
export const makeAssociateProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(associateProfileOperation()),
  );

/** Associates a DNS resource configuration to a Route 53 Profile. */
export const makeAssociateResourceToProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(
      associateResourceToProfileOperation(),
    ),
  );

/** Creates an empty Route 53 Profile. */
export const makeCreateProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(createProfileOperation()),
  );

/** Deletes the specified Route 53 Profile. Before you can delete a profile, you must first disassociate it from all VPCs. */
export const makeDeleteProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(deleteProfileOperation()),
  );

/** Dissociates a specified Route 53 Profile from the specified VPC. */
export const makeDisassociateProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(disassociateProfileOperation()),
  );

/** Dissoaciated a specified resource, from the Route 53 Profile. */
export const makeDisassociateResourceFromProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(
      disassociateResourceFromProfileOperation(),
    ),
  );

/** Returns information about a specified Route 53 Profile, such as whether whether the Profile is shared, and the current status of the Profile. */
export const makeGetProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(getProfileOperation()),
  );

/** Retrieves a Route 53 Profile association for a VPC. A VPC can have up to two Profile associations, and a Profile can be associated with up to 1,000 VPCs. */
export const makeGetProfileAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(getProfileAssociationOperation()),
  );

/** Returns information about a specified Route 53 Profile resource association. */
export const makeGetProfileResourceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(
      getProfileResourceAssociationOperation(),
    ),
  );

/** Lists all the VPCs that the specified Route 53 Profile is associated with. This call returns one page. Use listProfileAssociationsPages to read subsequent pages. */
export const makeListProfileAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(
      listProfileAssociationsOperation(),
    ),
  );

/** Lists all the resource associations for the specified Route 53 Profile. This call returns one page. Use listProfileResourceAssociationsPages to read subsequent pages. */
export const makeListProfileResourceAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(
      listProfileResourceAssociationsOperation(),
    ),
  );

/** Lists all the Route 53 Profiles associated with your Amazon Web Services account. This call returns one page. Use listProfilesPages to read subsequent pages. */
export const makeListProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(listProfilesOperation()),
  );

/** Lists the tags that you associated with the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(listTagsForResourceOperation()),
  );

/** Adds one or more tags to a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(tagResourceOperation()),
  );

/** Removes one or more tags from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(untagResourceOperation()),
  );

/** Updates the name or priority of the specified Route 53 Profile association with a VPC. Route 53 VPC Resolver evaluates the Profile associations for a VPC in priority order, starting with the lowest value. Only the account that created the association can update it. */
export const makeUpdateProfileAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(
      updateProfileAssociationOperation(),
    ),
  );

/** Updates the specified Route 53 Profile resourse association. */
export const makeUpdateProfileResourceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ProfilesService)(
      updateProfileResourceAssociationOperation(),
    ),
  );

/** The makeRoute53ProfilesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRoute53ProfilesClient = /* @__PURE__ */ map(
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
      /** Associates a Route 53 Profiles profile with a VPC. A VPC can have up to two Profile associations. A Profile can be associated with up to 1,000 VPCs, and you can request a higher quota for the number of VPCs. For more information, see Quotas on Route 53 Profiles. */
      associateProfile: bindOperation(associateProfileOperation()),
      /** Associates a DNS resource configuration to a Route 53 Profile. */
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
      /** Retrieves a Route 53 Profile association for a VPC. A VPC can have up to two Profile associations, and a Profile can be associated with up to 1,000 VPCs. */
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
      /** Updates the name or priority of the specified Route 53 Profile association with a VPC. Route 53 VPC Resolver evaluates the Profile associations for a VPC in priority order, starting with the lowest value. Only the account that created the association can update it. */
      updateProfileAssociation: bindOperation(
        updateProfileAssociationOperation(),
      ),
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

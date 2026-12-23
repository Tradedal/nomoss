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
  ConflictException,
  CreateProfileEntryInput,
  CreateProfileEntryResponseContent,
  CreateProfileInput,
  CreateProfileResponseContent,
  DeleteProfileEntryInput,
  DeleteProfileInput,
  GetExtensionInput,
  GetExtensionResponseContent,
  GetProfileEntryInput,
  GetProfileEntryResponseContent,
  GetProfileInput,
  GetProfileResponseContent,
  InternalServerException,
  ListExtensionsInput,
  ListExtensionsResponseContent,
  ListExtensionVersionsInput,
  ListExtensionVersionsResponseContent,
  ListProfileEntriesInput,
  ListProfileEntriesResponseContent,
  ListProfilesInput,
  ListProfilesResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateProfileEntryInput,
  UpdateProfileEntryResponseContent,
  UpdateProfileInput,
  UpdateProfileResponseContent,
  ValidationException,
} from "./schemas.js";

export const cloudExtensionsService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudextensions#ControlPlane",
  version: "2026-11-29",
  protocol: "restJson1",
  signingName: "cloudextensions",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudextensions.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudextensions.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudextensions.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudextensions.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudextensions.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudextensions.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudextensions-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudextensions-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudextensions-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudextensions-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudextensions-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudextensions-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const cloudExtensionsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const cloudExtensionsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const cloudExtensionsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const cloudExtensionsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const cloudExtensionsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const cloudExtensionsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const cloudExtensionsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const createProfileOperation = () =>
  ({
    name: "CreateProfile",
    method: "POST",
    path: "/profiles",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateProfileInput.mapFields(
        pick([
          "clientToken",
          "name",
          "extensionDefaults",
          "description",
          "tags",
        ]),
      ),
    },
    input: CreateProfileInput,
    output: CreateProfileResponseContent,
    errors: [
      cloudExtensionsErrorConflictException,
      cloudExtensionsErrorServiceQuotaExceededException,
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

const createProfileEntryOperation = () =>
  ({
    name: "CreateProfileEntry",
    method: "POST",
    path: "/profiles/:profileIdentifier/entries",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateProfileEntryInput.mapFields(pick(["profileIdentifier"])),
      payload: CreateProfileEntryInput.mapFields(
        pick([
          "settings",
          "interfaces",
          "extensionIdentifier",
          "clientToken",
          "approve",
          "name",
          "description",
          "executionRole",
          "versionPolicy",
          "tags",
        ]),
      ),
    },
    input: CreateProfileEntryInput,
    output: CreateProfileEntryResponseContent,
    errors: [
      cloudExtensionsErrorConflictException,
      cloudExtensionsErrorResourceNotFoundException,
      cloudExtensionsErrorServiceQuotaExceededException,
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

const deleteProfileOperation = () =>
  ({
    name: "DeleteProfile",
    method: "DELETE",
    path: "/profiles/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteProfileInput.mapFields(pick(["identifier"])),
    },
    input: DeleteProfileInput,
    output: Empty(204),
    errors: [
      cloudExtensionsErrorConflictException,
      cloudExtensionsErrorResourceNotFoundException,
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

const deleteProfileEntryOperation = () =>
  ({
    name: "DeleteProfileEntry",
    method: "DELETE",
    path: "/profiles/:profileIdentifier/entries/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteProfileEntryInput.mapFields(
        pick(["identifier", "profileIdentifier"]),
      ),
    },
    input: DeleteProfileEntryInput,
    output: Empty(204),
    errors: [
      cloudExtensionsErrorConflictException,
      cloudExtensionsErrorResourceNotFoundException,
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

const getExtensionOperation = () =>
  ({
    name: "GetExtension",
    method: "GET",
    path: "/extensions/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetExtensionInput.mapFields(pick(["identifier"])),
      query: GetExtensionInput.mapFields(pick(["extensionVersion"])).pipe(
        encodeKeys({
          extensionVersion: "version",
        }),
      ),
    },
    input: GetExtensionInput,
    output: GetExtensionResponseContent,
    errors: [
      cloudExtensionsErrorResourceNotFoundException,
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

const getProfileOperation = () =>
  ({
    name: "GetProfile",
    method: "GET",
    path: "/profiles/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetProfileInput.mapFields(pick(["identifier"])),
    },
    input: GetProfileInput,
    output: GetProfileResponseContent,
    errors: [
      cloudExtensionsErrorResourceNotFoundException,
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

const getProfileEntryOperation = () =>
  ({
    name: "GetProfileEntry",
    method: "GET",
    path: "/profiles/:profileIdentifier/entries/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetProfileEntryInput.mapFields(
        pick(["identifier", "profileIdentifier"]),
      ),
    },
    input: GetProfileEntryInput,
    output: GetProfileEntryResponseContent,
    errors: [
      cloudExtensionsErrorResourceNotFoundException,
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

const listExtensionVersionsOperation = () =>
  ({
    name: "ListExtensionVersions",
    method: "GET",
    path: "/extensions/:identifier/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListExtensionVersionsInput.mapFields(pick(["identifier"])),
      query: ListExtensionVersionsInput.mapFields(
        pick(["versionSelector", "maxResults", "nextToken"]),
      ),
    },
    input: ListExtensionVersionsInput,
    output: ListExtensionVersionsResponseContent,
    errors: [
      cloudExtensionsErrorResourceNotFoundException,
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

const listExtensionsOperation = () =>
  ({
    name: "ListExtensions",
    method: "GET",
    path: "/extensions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListExtensionsInput.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListExtensionsInput,
    output: ListExtensionsResponseContent,
    errors: [
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

const listProfileEntriesOperation = () =>
  ({
    name: "ListProfileEntries",
    method: "GET",
    path: "/profiles/:profileIdentifier/entries",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListProfileEntriesInput.mapFields(pick(["profileIdentifier"])),
      query: ListProfileEntriesInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListProfileEntriesInput,
    output: ListProfileEntriesResponseContent,
    errors: [
      cloudExtensionsErrorResourceNotFoundException,
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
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
      query: ListProfilesInput.mapFields(
        pick(["maxResults", "nextToken", "name"]),
      ),
    },
    input: ListProfilesInput,
    output: ListProfilesResponseContent,
    errors: [
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceInput.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
    errors: [
      cloudExtensionsErrorResourceNotFoundException,
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: TagResourceInput.mapFields(pick(["resourceArn"])),
      payload: TagResourceInput.mapFields(pick(["tags"])),
    },
    input: TagResourceInput,
    output: Empty(204),
    errors: [
      cloudExtensionsErrorResourceNotFoundException,
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: UntagResourceInput.mapFields(pick(["resourceArn"])),
      query: UntagResourceInput.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(204),
    errors: [
      cloudExtensionsErrorResourceNotFoundException,
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

const updateProfileOperation = () =>
  ({
    name: "UpdateProfile",
    method: "PATCH",
    path: "/profiles/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateProfileInput.mapFields(pick(["identifier"])),
      payload: UpdateProfileInput.mapFields(
        pick(["name", "extensionDefaults", "description"]),
      ),
    },
    input: UpdateProfileInput,
    output: UpdateProfileResponseContent,
    errors: [
      cloudExtensionsErrorConflictException,
      cloudExtensionsErrorResourceNotFoundException,
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

const updateProfileEntryOperation = () =>
  ({
    name: "UpdateProfileEntry",
    method: "PATCH",
    path: "/profiles/:profileIdentifier/entries/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateProfileEntryInput.mapFields(
        pick(["identifier", "profileIdentifier"]),
      ),
      payload: UpdateProfileEntryInput.mapFields(
        pick([
          "settings",
          "interfaces",
          "approve",
          "name",
          "description",
          "executionRole",
          "versionPolicy",
        ]),
      ),
    },
    input: UpdateProfileEntryInput,
    output: UpdateProfileEntryResponseContent,
    errors: [
      cloudExtensionsErrorConflictException,
      cloudExtensionsErrorResourceNotFoundException,
      cloudExtensionsErrorValidationException,
      cloudExtensionsErrorAccessDeniedException,
      cloudExtensionsErrorInternalServerException,
      cloudExtensionsErrorThrottlingException,
    ],
  }) as const;

/** Creates a new profile. The profile name must be unique within the account. */
export const makeCreateProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(createProfileOperation()),
  );

/** Creates a profile entry that binds an extension to a profile. The extension must exist and the profile must not already have an entry for that extension. */
export const makeCreateProfileEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(createProfileEntryOperation()),
  );

/** Deletes a profile and its profile entries. Success means AWS accepted the request. */
export const makeDeleteProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(deleteProfileOperation()),
  );

/** Removes a profile entry, unbinding the extension from the profile. Success means AWS accepted the request. */
export const makeDeleteProfileEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(deleteProfileEntryOperation()),
  );

/** Retrieves a released extension by its id. By default returns the latest version; use the version parameter to retrieve a specific release. */
export const makeGetExtension = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(getExtensionOperation()),
  );

/** Retrieves a profile by its identifier (id or name). */
export const makeGetProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(getProfileOperation()),
  );

/** Retrieves a profile entry by its profile identifier and entry identifier. */
export const makeGetProfileEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(getProfileEntryOperation()),
  );

/** Lists the released versions of an extension, newest first, optionally filtered by a version selector. This call returns one page. Use listExtensionVersionsPages to read subsequent pages. */
export const makeListExtensionVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(listExtensionVersionsOperation()),
  );

/** Lists released extensions. Returns the latest version of each extension. This call returns one page. Use listExtensionsPages to read subsequent pages. */
export const makeListExtensions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(listExtensionsOperation()),
  );

/** Lists profile entries for a given profile. This call returns one page. Use listProfileEntriesPages to read subsequent pages. */
export const makeListProfileEntries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(listProfileEntriesOperation()),
  );

/** Lists profiles in the account, optionally filtered by name. This call returns one page. Use listProfilesPages to read subsequent pages. */
export const makeListProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(listProfilesOperation()),
  );

/** Lists the tags on a profile or profile entry. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(listTagsForResourceOperation()),
  );

/** Adds tags to a profile or profile entry. A tag whose key the resource already has replaces that tag's value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(tagResourceOperation()),
  );

/** Removes tags from a profile or profile entry. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(untagResourceOperation()),
  );

/** Updates a profile's mutable properties. Only provided fields are changed; omitted fields remain unchanged. */
export const makeUpdateProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(updateProfileOperation()),
  );

/** Updates a profile entry's configuration. Only provided fields are changed; omitted fields remain unchanged. */
export const makeUpdateProfileEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudExtensionsService)(updateProfileEntryOperation()),
  );

/** The makeCloudExtensionsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudExtensionsClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloudExtensionsService);
    const bindOperationPages = aws.bindOperationPages(cloudExtensionsService);
    const listExtensionVersionsOperationDefinition =
      listExtensionVersionsOperation();
    const listExtensionsOperationDefinition = listExtensionsOperation();
    const listProfileEntriesOperationDefinition = listProfileEntriesOperation();
    const listProfilesOperationDefinition = listProfilesOperation();
    return {
      /** Creates a new profile. The profile name must be unique within the account. */
      createProfile: bindOperation(createProfileOperation()),
      /** Creates a profile entry that binds an extension to a profile. The extension must exist and the profile must not already have an entry for that extension. */
      createProfileEntry: bindOperation(createProfileEntryOperation()),
      /** Deletes a profile and its profile entries. Success means AWS accepted the request. */
      deleteProfile: bindOperation(deleteProfileOperation()),
      /** Removes a profile entry, unbinding the extension from the profile. Success means AWS accepted the request. */
      deleteProfileEntry: bindOperation(deleteProfileEntryOperation()),
      /** Retrieves a released extension by its id. By default returns the latest version; use the version parameter to retrieve a specific release. */
      getExtension: bindOperation(getExtensionOperation()),
      /** Retrieves a profile by its identifier (id or name). */
      getProfile: bindOperation(getProfileOperation()),
      /** Retrieves a profile entry by its profile identifier and entry identifier. */
      getProfileEntry: bindOperation(getProfileEntryOperation()),
      /** Lists the released versions of an extension, newest first, optionally filtered by a version selector. This call returns one page. Use listExtensionVersionsPages to read subsequent pages. */
      listExtensionVersions: bindOperation(
        listExtensionVersionsOperationDefinition,
      ),
      /** Lists released extensions. Returns the latest version of each extension. This call returns one page. Use listExtensionsPages to read subsequent pages. */
      listExtensions: bindOperation(listExtensionsOperationDefinition),
      /** Lists profile entries for a given profile. This call returns one page. Use listProfileEntriesPages to read subsequent pages. */
      listProfileEntries: bindOperation(listProfileEntriesOperationDefinition),
      /** Lists profiles in the account, optionally filtered by name. This call returns one page. Use listProfilesPages to read subsequent pages. */
      listProfiles: bindOperation(listProfilesOperationDefinition),
      /** Lists the tags on a profile or profile entry. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds tags to a profile or profile entry. A tag whose key the resource already has replaces that tag's value. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a profile or profile entry. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a profile's mutable properties. Only provided fields are changed; omitted fields remain unchanged. */
      updateProfile: bindOperation(updateProfileOperation()),
      /** Updates a profile entry's configuration. Only provided fields are changed; omitted fields remain unchanged. */
      updateProfileEntry: bindOperation(updateProfileEntryOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExtensionVersionsPages: bindOperationPages(
        listExtensionVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExtensionsPages: bindOperationPages(
        listExtensionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProfileEntriesPages: bindOperationPages(
        listProfileEntriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProfilesPages: bindOperationPages(listProfilesOperationDefinition),
    };
  },
);

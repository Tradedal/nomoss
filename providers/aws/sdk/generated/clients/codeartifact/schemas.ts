// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { AwsUploadBody } from "@nomoss/aws-sdk-core/model";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z][a-z0-9\\-]{0,48}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9._\\-:]{1,99}$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^#/\\s]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[^\\p{C}\\u0009-\\u000D\\u0020\\u0085\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\P{C}*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\P{C}+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-f]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\P{C}\\s]+$", "u")),
);

export const AssociateExternalConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      repository: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      externalConnection: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
    }),
  );

export type AssociateExternalConnectionRequest =
  typeof AssociateExternalConnectionRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const DeleteDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteDomainRequest = typeof DeleteDomainRequest.Type;

export const DeleteDomainPermissionsPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      policyRevision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type DeleteDomainPermissionsPolicyRequest =
  typeof DeleteDomainPermissionsPolicyRequest.Type;

export const DeletePackageGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    packageGroup: Schema_String,
  }),
);

export type DeletePackageGroupRequest = typeof DeletePackageGroupRequest.Type;

export const DeleteRepositoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    repository: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
  }),
);

export type DeleteRepositoryRequest = typeof DeleteRepositoryRequest.Type;

export const DeleteRepositoryPermissionsPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      repository: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      policyRevision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type DeleteRepositoryPermissionsPolicyRequest =
  typeof DeleteRepositoryPermissionsPolicyRequest.Type;

export const DescribeDomainRequest = DeleteDomainRequest;

export type DescribeDomainRequest = typeof DescribeDomainRequest.Type;

export const DescribePackageGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      packageGroup: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(520),
        schemaPattern_7,
      ),
    }),
);

export type DescribePackageGroupRequest =
  typeof DescribePackageGroupRequest.Type;

export const DescribeRepositoryRequest = DeleteRepositoryRequest;

export type DescribeRepositoryRequest = typeof DescribeRepositoryRequest.Type;

export const DisassociateExternalConnectionRequest =
  AssociateExternalConnectionRequest;

export type DisassociateExternalConnectionRequest =
  typeof DisassociateExternalConnectionRequest.Type;

export const GetAuthorizationTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      durationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(43200).annotate({
              expected: "a value less than or equal to 43200",
            }),
          ),
        ),
      ),
    }),
);

export type GetAuthorizationTokenRequest =
  typeof GetAuthorizationTokenRequest.Type;

export const GetAuthorizationTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      authorizationToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      expiration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ format: "password" }),
  );

export type GetAuthorizationTokenResponseContent =
  typeof GetAuthorizationTokenResponseContent.Type;

export const GetDomainPermissionsPolicyRequest = DeleteDomainRequest;

export type GetDomainPermissionsPolicyRequest =
  typeof GetDomainPermissionsPolicyRequest.Type;

export const GetPackageVersionAssetResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      asset: Schema_optionalKey(
        Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
      assetName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_9,
          ),
        ),
      ),
      packageVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      packageVersionRevision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type GetPackageVersionAssetResult =
  typeof GetPackageVersionAssetResult.Type;

export const GetRepositoryEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetRepositoryEndpointResponseContent =
  typeof GetRepositoryEndpointResponseContent.Type;

export const GetRepositoryPermissionsPolicyRequest = DeleteRepositoryRequest;

export type GetRepositoryPermissionsPolicyRequest =
  typeof GetRepositoryPermissionsPolicyRequest.Type;

export const ListAllowedRepositoriesForGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      allowedRepositories: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(2),
              Schema_isMaxCodePoints(100),
              schemaPattern_3,
            ),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListAllowedRepositoriesForGroupResponseContent =
  typeof ListAllowedRepositoriesForGroupResponseContent.Type;

export const ListAssociatedPackagesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      packageGroup: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(520),
        schemaPattern_7,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      ),
      preview: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type ListAssociatedPackagesRequest =
  typeof ListAssociatedPackagesRequest.Type;

export const ListDomainsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type ListDomainsRequest = typeof ListDomainsRequest.Type;

export const ListPackageGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_6,
        ),
      ),
    ),
    prefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(520),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type ListPackageGroupsRequest = typeof ListPackageGroupsRequest.Type;

export const ListRepositoriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type ListRepositoriesRequest = typeof ListRepositoriesRequest.Type;

export const ListRepositoriesInDomainRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      administratorAccount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      repositoryPrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(100),
            schemaPattern_3,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type ListRepositoriesInDomainRequest =
  typeof ListRepositoriesInDomainRequest.Type;

export const ListSubPackageGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      packageGroup: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(520),
        schemaPattern_7,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type ListSubPackageGroupsRequest =
  typeof ListSubPackageGroupsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_6,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutDomainPermissionsPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      policyRevision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_6,
          ),
        ),
      ),
      policyDocument: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(7168),
        schemaPattern_11,
      ),
    }),
  );

export type PutDomainPermissionsPolicyRequest =
  typeof PutDomainPermissionsPolicyRequest.Type;

export const PutRepositoryPermissionsPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      repository: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      policyRevision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_6,
          ),
        ),
      ),
      policyDocument: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(7168),
        schemaPattern_11,
      ),
    }),
  );

export type PutRepositoryPermissionsPolicyRequest =
  typeof PutRepositoryPermissionsPolicyRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_6,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_9,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdatePackageGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    packageGroup: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(520),
      schemaPattern_7,
    ),
    contactInfo: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type UpdatePackageGroupRequest = typeof UpdatePackageGroupRequest.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const PackageFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageFormat" }),
);

export type PackageFormat = typeof PackageFormat.Type;

export const PackageVersionRevisionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_6,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "PackageVersionRevisionMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PackageVersionRevisionMap = typeof PackageVersionRevisionMap.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_9,
    ),
    value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const UpstreamRepository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "UpstreamRepository" }),
);

export type UpstreamRepository = typeof UpstreamRepository.Type;

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
    revision: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_6,
        ),
      ),
    ),
    document: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(7168),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "ResourcePolicy" }),
);

export type ResourcePolicy = typeof ResourcePolicy.Type;

export const PackageVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageVersionStatus" }),
);

export type PackageVersionStatus = typeof PackageVersionStatus.Type;

export const PackageGroupAssociationType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PackageGroupAssociationType" }),
);

export type PackageGroupAssociationType =
  typeof PackageGroupAssociationType.Type;

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointType" }),
);

export type EndpointType = typeof EndpointType.Type;

export const PackageGroupOriginRestrictionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "PackageGroupOriginRestrictionType" }),
  );

export type PackageGroupOriginRestrictionType =
  typeof PackageGroupOriginRestrictionType.Type;

export const PackageDependency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    package: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    dependencyType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    versionRequirement: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "PackageDependency" }),
);

export type PackageDependency = typeof PackageDependency.Type;

export const PackageVersionSortType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageVersionSortType" }),
);

export type PackageVersionSortType = typeof PackageVersionSortType.Type;

export const PackageVersionOriginType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageVersionOriginType" }),
);

export type PackageVersionOriginType = typeof PackageVersionOriginType.Type;

export const AllowPublish = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AllowPublish" }),
);

export type AllowPublish = typeof AllowPublish.Type;

export const AllowUpstream = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AllowUpstream" }),
);

export type AllowUpstream = typeof AllowUpstream.Type;

export const RepositorySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    administratorAccount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    domainName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
    createdTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RepositorySummary" }),
);

export type RepositorySummary = typeof RepositorySummary.Type;

export const UpstreamRepositoryInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "UpstreamRepositoryInfo" }),
);

export type UpstreamRepositoryInfo = typeof UpstreamRepositoryInfo.Type;

export const DomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainStatus" }),
);

export type DomainStatus = typeof DomainStatus.Type;

export const PackageGroupReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
    pattern: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(520),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "PackageGroupReference" }),
);

export type PackageGroupReference = typeof PackageGroupReference.Type;

export const LicenseInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LicenseInfo" }),
);

export type LicenseInfo = typeof LicenseInfo.Type;

export const AssetHashes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(512),
      schemaPattern_10,
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AssetHashes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AssetHashes = typeof AssetHashes.Type;

export const PackageGroupOriginRestrictionMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "PackageGroupOriginRestrictionMode" }),
  );

export type PackageGroupOriginRestrictionMode =
  typeof PackageGroupOriginRestrictionMode.Type;

export const PackageGroupAllowedRepositoryUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "PackageGroupAllowedRepositoryUpdate",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type PackageGroupAllowedRepositoryUpdate =
  typeof PackageGroupAllowedRepositoryUpdate.Type;

export const ExternalConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExternalConnectionStatus" }),
);

export type ExternalConnectionStatus = typeof ExternalConnectionStatus.Type;

export const PackageVersionErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageVersionErrorCode" }),
);

export type PackageVersionErrorCode = typeof PackageVersionErrorCode.Type;

export const DomainEntryPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    externalConnectionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "DomainEntryPoint" }),
);

export type DomainEntryPoint = typeof DomainEntryPoint.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = ConflictException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DeletePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    repository: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    format: PackageFormat,
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    package: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
  }),
);

export type DeletePackageRequest = typeof DeletePackageRequest.Type;

export const DescribePackageRequest = DeletePackageRequest;

export type DescribePackageRequest = typeof DescribePackageRequest.Type;

export const DescribePackageVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      repository: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      format: PackageFormat,
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
      packageVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
    }),
);

export type DescribePackageVersionRequest =
  typeof DescribePackageVersionRequest.Type;

export const GetAssociatedPackageGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      format: PackageFormat,
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
    }),
  );

export type GetAssociatedPackageGroupRequest =
  typeof GetAssociatedPackageGroupRequest.Type;

export const GetPackageVersionAssetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      repository: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      format: PackageFormat,
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
      packageVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
      asset: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_9,
      ),
      packageVersionRevision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type GetPackageVersionAssetRequest =
  typeof GetPackageVersionAssetRequest.Type;

export const GetPackageVersionReadmeRequest = DescribePackageVersionRequest;

export type GetPackageVersionReadmeRequest =
  typeof GetPackageVersionReadmeRequest.Type;

export const GetPackageVersionReadmeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      format: Schema_optionalKey(optionalRestJsonMember(PackageFormat)),
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      versionRevision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_6,
          ),
        ),
      ),
      readme: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetPackageVersionReadmeResponseContent =
  typeof GetPackageVersionReadmeResponseContent.Type;

export const ListPackageVersionAssetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      repository: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      format: PackageFormat,
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
      packageVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type ListPackageVersionAssetsRequest =
  typeof ListPackageVersionAssetsRequest.Type;

export const ListPackageVersionDependenciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      repository: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      format: PackageFormat,
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
      packageVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListPackageVersionDependenciesRequest =
  typeof ListPackageVersionDependenciesRequest.Type;

export const PublishPackageVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      repository: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      format: PackageFormat,
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
      packageVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
      assetContent: AwsUploadBody,
      assetName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_9,
      ),
      assetSHA256: Schema_String.check(
        Schema_isMinCodePoints(64),
        Schema_isMaxCodePoints(64),
        schemaPattern_10,
      ),
      unfinished: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type PublishPackageVersionRequest =
  typeof PublishPackageVersionRequest.Type;

export const CopyPackageVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    sourceRepository: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    destinationRepository: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    format: PackageFormat,
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    package: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
    versions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
      ),
    ),
    versionRevisions: Schema_optionalKey(
      optionalRestJsonMember(PackageVersionRevisionMap),
    ),
    allowOverwrite: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    includeFromUpstream: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type CopyPackageVersionsRequest = typeof CopyPackageVersionsRequest.Type;

export const CreateDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    encryptionKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateDomainRequest = typeof CreateDomainRequest.Type;

export const CreatePackageGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    packageGroup: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(520),
      schemaPattern_7,
    ),
    contactInfo: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreatePackageGroupRequest = typeof CreatePackageGroupRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_6,
    ),
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateRepositoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    repository: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
    upstreams: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UpstreamRepository)),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateRepositoryRequest = typeof CreateRepositoryRequest.Type;

export const UpdateRepositoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    repository: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
    upstreams: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UpstreamRepository)),
    ),
  }),
);

export type UpdateRepositoryRequest = typeof UpdateRepositoryRequest.Type;

export const DeleteDomainPermissionsPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policy: Schema_optionalKey(optionalRestJsonMember(ResourcePolicy)),
    }),
  );

export type DeleteDomainPermissionsPolicyResponseContent =
  typeof DeleteDomainPermissionsPolicyResponseContent.Type;

export const DeleteRepositoryPermissionsPolicyResponseContent =
  DeleteDomainPermissionsPolicyResponseContent;

export type DeleteRepositoryPermissionsPolicyResponseContent =
  typeof DeleteRepositoryPermissionsPolicyResponseContent.Type;

export const GetDomainPermissionsPolicyResponseContent =
  DeleteDomainPermissionsPolicyResponseContent;

export type GetDomainPermissionsPolicyResponseContent =
  typeof GetDomainPermissionsPolicyResponseContent.Type;

export const GetRepositoryPermissionsPolicyResponseContent =
  DeleteDomainPermissionsPolicyResponseContent;

export type GetRepositoryPermissionsPolicyResponseContent =
  typeof GetRepositoryPermissionsPolicyResponseContent.Type;

export const PutDomainPermissionsPolicyResponseContent =
  DeleteDomainPermissionsPolicyResponseContent;

export type PutDomainPermissionsPolicyResponseContent =
  typeof PutDomainPermissionsPolicyResponseContent.Type;

export const PutRepositoryPermissionsPolicyResponseContent =
  DeleteDomainPermissionsPolicyResponseContent;

export type PutRepositoryPermissionsPolicyResponseContent =
  typeof PutRepositoryPermissionsPolicyResponseContent.Type;

export const DeletePackageVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      repository: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      format: PackageFormat,
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
      versions: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
      expectedStatus: Schema_optionalKey(
        optionalRestJsonMember(PackageVersionStatus),
      ),
    }),
);

export type DeletePackageVersionsRequest =
  typeof DeletePackageVersionsRequest.Type;

export const DisposePackageVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      repository: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      format: PackageFormat,
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
      versions: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
      versionRevisions: Schema_optionalKey(
        optionalRestJsonMember(PackageVersionRevisionMap),
      ),
      expectedStatus: Schema_optionalKey(
        optionalRestJsonMember(PackageVersionStatus),
      ),
    }),
);

export type DisposePackageVersionsRequest =
  typeof DisposePackageVersionsRequest.Type;

export const UpdatePackageVersionsStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      repository: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      format: PackageFormat,
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
      versions: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
      versionRevisions: Schema_optionalKey(
        optionalRestJsonMember(PackageVersionRevisionMap),
      ),
      expectedStatus: Schema_optionalKey(
        optionalRestJsonMember(PackageVersionStatus),
      ),
      targetStatus: PackageVersionStatus,
    }),
  );

export type UpdatePackageVersionsStatusRequest =
  typeof UpdatePackageVersionsStatusRequest.Type;

export const SuccessfulPackageVersionInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      revision: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(PackageVersionStatus)),
    }).annotate({ identifier: "SuccessfulPackageVersionInfo" }),
);

export type SuccessfulPackageVersionInfo =
  typeof SuccessfulPackageVersionInfo.Type;

export const AssociatedPackage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: Schema_optionalKey(optionalRestJsonMember(PackageFormat)),
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    package: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    associationType: Schema_optionalKey(
      optionalRestJsonMember(PackageGroupAssociationType),
    ),
  }).annotate({ identifier: "AssociatedPackage" }),
);

export type AssociatedPackage = typeof AssociatedPackage.Type;

export const GetRepositoryEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      repository: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      format: PackageFormat,
      endpointType: Schema_optionalKey(optionalRestJsonMember(EndpointType)),
    }),
);

export type GetRepositoryEndpointRequest =
  typeof GetRepositoryEndpointRequest.Type;

export const ListAllowedRepositoriesForGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      packageGroup: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(520),
        schemaPattern_7,
      ),
      originRestrictionType: PackageGroupOriginRestrictionType,
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListAllowedRepositoriesForGroupRequest =
  typeof ListAllowedRepositoriesForGroupRequest.Type;

export const PackageGroupAllowedRepository = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      repositoryName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(100),
            schemaPattern_3,
          ),
        ),
      ),
      originRestrictionType: Schema_optionalKey(
        optionalRestJsonMember(PackageGroupOriginRestrictionType),
      ),
    }).annotate({ identifier: "PackageGroupAllowedRepository" }),
);

export type PackageGroupAllowedRepository =
  typeof PackageGroupAllowedRepository.Type;

export const ListPackageVersionDependenciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      format: Schema_optionalKey(optionalRestJsonMember(PackageFormat)),
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      versionRevision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_6,
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      ),
      dependencies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PackageDependency)),
      ),
    }),
  );

export type ListPackageVersionDependenciesResponseContent =
  typeof ListPackageVersionDependenciesResponseContent.Type;

export const ListPackageVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    repository: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    format: PackageFormat,
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    package: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
    status: Schema_optionalKey(optionalRestJsonMember(PackageVersionStatus)),
    sortBy: Schema_optionalKey(optionalRestJsonMember(PackageVersionSortType)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_6,
        ),
      ),
    ),
    originType: Schema_optionalKey(
      optionalRestJsonMember(PackageVersionOriginType),
    ),
  }),
);

export type ListPackageVersionsRequest = typeof ListPackageVersionsRequest.Type;

export const ListPackagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    repository: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_3,
    ),
    format: Schema_optionalKey(optionalRestJsonMember(PackageFormat)),
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    packagePrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_6,
        ),
      ),
    ),
    publish: Schema_optionalKey(optionalRestJsonMember(AllowPublish)),
    upstream: Schema_optionalKey(optionalRestJsonMember(AllowUpstream)),
  }),
);

export type ListPackagesRequest = typeof ListPackagesRequest.Type;

export const PackageOriginRestrictions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    publish: AllowPublish,
    upstream: AllowUpstream,
  }).annotate({ identifier: "PackageOriginRestrictions" }),
);

export type PackageOriginRestrictions = typeof PackageOriginRestrictions.Type;

export const ListRepositoriesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      repositories: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RepositorySummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type ListRepositoriesResponseContent =
  typeof ListRepositoriesResponseContent.Type;

export const ListRepositoriesInDomainResponseContent =
  ListRepositoriesResponseContent;

export type ListRepositoriesInDomainResponseContent =
  typeof ListRepositoriesInDomainResponseContent.Type;

export const DomainDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(DomainStatus)),
    createdTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    encryptionKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
    repositoryCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    assetSizeBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    s3BucketArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "DomainDescription" }),
);

export type DomainDescription = typeof DomainDescription.Type;

export const DomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(DomainStatus)),
    createdTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    encryptionKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "DomainSummary" }),
);

export type DomainSummary = typeof DomainSummary.Type;

export const AssetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_9,
    ),
    size: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    hashes: Schema_optionalKey(optionalRestJsonMember(AssetHashes)),
  }).annotate({ identifier: "AssetSummary" }),
);

export type AssetSummary = typeof AssetSummary.Type;

export const OriginRestrictions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PackageGroupOriginRestrictionMode).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "OriginRestrictions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OriginRestrictions = typeof OriginRestrictions.Type;

export const PackageGroupOriginRestriction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      mode: Schema_optionalKey(
        optionalRestJsonMember(PackageGroupOriginRestrictionMode),
      ),
      effectiveMode: Schema_optionalKey(
        optionalRestJsonMember(PackageGroupOriginRestrictionMode),
      ),
      inheritedFrom: Schema_optionalKey(
        optionalRestJsonMember(PackageGroupReference),
      ),
      repositoriesCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "PackageGroupOriginRestriction" }),
);

export type PackageGroupOriginRestriction =
  typeof PackageGroupOriginRestriction.Type;

export const PackageGroupAllowedRepositoryUpdates =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, PackageGroupAllowedRepositoryUpdate).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "PackageGroupAllowedRepositoryUpdates",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type PackageGroupAllowedRepositoryUpdates =
  typeof PackageGroupAllowedRepositoryUpdates.Type;

export const RepositoryExternalConnectionInfo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      externalConnectionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      packageFormat: Schema_optionalKey(optionalRestJsonMember(PackageFormat)),
      status: Schema_optionalKey(
        optionalRestJsonMember(ExternalConnectionStatus),
      ),
    }).annotate({ identifier: "RepositoryExternalConnectionInfo" }),
  );

export type RepositoryExternalConnectionInfo =
  typeof RepositoryExternalConnectionInfo.Type;

export const PackageVersionError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_optionalKey(
      optionalRestJsonMember(PackageVersionErrorCode),
    ),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PackageVersionError" }),
);

export type PackageVersionError = typeof PackageVersionError.Type;

export const PackageVersionOrigin = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainEntryPoint: Schema_optionalKey(
      optionalRestJsonMember(DomainEntryPoint),
    ),
    originType: Schema_optionalKey(
      optionalRestJsonMember(PackageVersionOriginType),
    ),
  }).annotate({ identifier: "PackageVersionOrigin" }),
);

export type PackageVersionOrigin = typeof PackageVersionOrigin.Type;

export const SuccessfulPackageVersionInfoMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, SuccessfulPackageVersionInfo).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ).annotate({
        identifier: "SuccessfulPackageVersionInfoMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type SuccessfulPackageVersionInfoMap =
  typeof SuccessfulPackageVersionInfoMap.Type;

export const ListAssociatedPackagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssociatedPackage)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListAssociatedPackagesResponseContent =
  typeof ListAssociatedPackagesResponseContent.Type;

export const PutPackageOriginConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      repository: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
      format: PackageFormat,
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
      restrictions: PackageOriginRestrictions,
    }),
  );

export type PutPackageOriginConfigurationRequest =
  typeof PutPackageOriginConfigurationRequest.Type;

export const PackageOriginConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    restrictions: Schema_optionalKey(
      optionalRestJsonMember(PackageOriginRestrictions),
    ),
  }).annotate({ identifier: "PackageOriginConfiguration" }),
);

export type PackageOriginConfiguration = typeof PackageOriginConfiguration.Type;

export const CreateDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_optionalKey(optionalRestJsonMember(DomainDescription)),
    }),
);

export type CreateDomainResponseContent =
  typeof CreateDomainResponseContent.Type;

export const DeleteDomainResponseContent = CreateDomainResponseContent;

export type DeleteDomainResponseContent =
  typeof DeleteDomainResponseContent.Type;

export const DescribeDomainResponseContent = CreateDomainResponseContent;

export type DescribeDomainResponseContent =
  typeof DescribeDomainResponseContent.Type;

export const ListDomainsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domains: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DomainSummary)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type ListDomainsResponseContent = typeof ListDomainsResponseContent.Type;

export const ListPackageVersionAssetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      format: Schema_optionalKey(optionalRestJsonMember(PackageFormat)),
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      versionRevision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_6,
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      ),
      assets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetSummary)),
      ),
    }),
  );

export type ListPackageVersionAssetsResponseContent =
  typeof ListPackageVersionAssetsResponseContent.Type;

export const PublishPackageVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      format: Schema_optionalKey(optionalRestJsonMember(PackageFormat)),
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      versionRevision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_6,
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(PackageVersionStatus)),
      asset: Schema_optionalKey(optionalRestJsonMember(AssetSummary)),
    }),
  );

export type PublishPackageVersionResponseContent =
  typeof PublishPackageVersionResponseContent.Type;

export const UpdatePackageGroupOriginConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domain: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      domainOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      packageGroup: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(520),
        schemaPattern_7,
      ),
      restrictions: Schema_optionalKey(
        optionalRestJsonMember(OriginRestrictions),
      ),
      addAllowedRepositories: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PackageGroupAllowedRepository)),
      ),
      removeAllowedRepositories: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PackageGroupAllowedRepository)),
      ),
    }),
  );

export type UpdatePackageGroupOriginConfigurationRequest =
  typeof UpdatePackageGroupOriginConfigurationRequest.Type;

export const PackageGroupOriginRestrictions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, PackageGroupOriginRestriction).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "PackageGroupOriginRestrictions",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type PackageGroupOriginRestrictions =
  typeof PackageGroupOriginRestrictions.Type;

export const RepositoryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    administratorAccount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    domainName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
    upstreams: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UpstreamRepositoryInfo)),
    ),
    externalConnections: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RepositoryExternalConnectionInfo)),
    ),
    createdTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RepositoryDescription" }),
);

export type RepositoryDescription = typeof RepositoryDescription.Type;

export const PackageVersionErrorMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PackageVersionError).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "PackageVersionErrorMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PackageVersionErrorMap = typeof PackageVersionErrorMap.Type;

export const PackageVersionDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: Schema_optionalKey(optionalRestJsonMember(PackageFormat)),
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    packageName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    summary: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    homePage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sourceCodeRepository: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    publishedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    licenses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LicenseInfo)),
    ),
    revision: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_6,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(PackageVersionStatus)),
    origin: Schema_optionalKey(optionalRestJsonMember(PackageVersionOrigin)),
  }).annotate({ identifier: "PackageVersionDescription" }),
);

export type PackageVersionDescription = typeof PackageVersionDescription.Type;

export const PackageVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
    revision: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_6,
        ),
      ),
    ),
    status: PackageVersionStatus,
    origin: Schema_optionalKey(optionalRestJsonMember(PackageVersionOrigin)),
  }).annotate({ identifier: "PackageVersionSummary" }),
);

export type PackageVersionSummary = typeof PackageVersionSummary.Type;

export const PutPackageOriginConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      originConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PackageOriginConfiguration),
      ),
    }),
  );

export type PutPackageOriginConfigurationResponseContent =
  typeof PutPackageOriginConfigurationResponseContent.Type;

export const PackageSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: Schema_optionalKey(optionalRestJsonMember(PackageFormat)),
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    package: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    originConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PackageOriginConfiguration),
    ),
  }).annotate({ identifier: "PackageSummary" }),
);

export type PackageSummary = typeof PackageSummary.Type;

export const PackageDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: Schema_optionalKey(optionalRestJsonMember(PackageFormat)),
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    originConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PackageOriginConfiguration),
    ),
  }).annotate({ identifier: "PackageDescription" }),
);

export type PackageDescription = typeof PackageDescription.Type;

export const PackageGroupOriginConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      restrictions: Schema_optionalKey(
        optionalRestJsonMember(PackageGroupOriginRestrictions),
      ),
    }).annotate({ identifier: "PackageGroupOriginConfiguration" }),
);

export type PackageGroupOriginConfiguration =
  typeof PackageGroupOriginConfiguration.Type;

export const AssociateExternalConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repository: Schema_optionalKey(
        optionalRestJsonMember(RepositoryDescription),
      ),
    }),
  );

export type AssociateExternalConnectionResponseContent =
  typeof AssociateExternalConnectionResponseContent.Type;

export const CreateRepositoryResponseContent =
  AssociateExternalConnectionResponseContent;

export type CreateRepositoryResponseContent =
  typeof CreateRepositoryResponseContent.Type;

export const DeleteRepositoryResponseContent =
  AssociateExternalConnectionResponseContent;

export type DeleteRepositoryResponseContent =
  typeof DeleteRepositoryResponseContent.Type;

export const DescribeRepositoryResponseContent =
  AssociateExternalConnectionResponseContent;

export type DescribeRepositoryResponseContent =
  typeof DescribeRepositoryResponseContent.Type;

export const DisassociateExternalConnectionResponseContent =
  AssociateExternalConnectionResponseContent;

export type DisassociateExternalConnectionResponseContent =
  typeof DisassociateExternalConnectionResponseContent.Type;

export const UpdateRepositoryResponseContent =
  AssociateExternalConnectionResponseContent;

export type UpdateRepositoryResponseContent =
  typeof UpdateRepositoryResponseContent.Type;

export const CopyPackageVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      successfulVersions: Schema_optionalKey(
        optionalRestJsonMember(SuccessfulPackageVersionInfoMap),
      ),
      failedVersions: Schema_optionalKey(
        optionalRestJsonMember(PackageVersionErrorMap),
      ),
    }),
  );

export type CopyPackageVersionsResponseContent =
  typeof CopyPackageVersionsResponseContent.Type;

export const DeletePackageVersionsResponseContent =
  CopyPackageVersionsResponseContent;

export type DeletePackageVersionsResponseContent =
  typeof DeletePackageVersionsResponseContent.Type;

export const DisposePackageVersionsResponseContent =
  CopyPackageVersionsResponseContent;

export type DisposePackageVersionsResponseContent =
  typeof DisposePackageVersionsResponseContent.Type;

export const UpdatePackageVersionsStatusResponseContent =
  CopyPackageVersionsResponseContent;

export type UpdatePackageVersionsStatusResponseContent =
  typeof UpdatePackageVersionsStatusResponseContent.Type;

export const DescribePackageVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packageVersion: PackageVersionDescription,
    }),
  );

export type DescribePackageVersionResponseContent =
  typeof DescribePackageVersionResponseContent.Type;

export const ListPackageVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      defaultDisplayVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      format: Schema_optionalKey(optionalRestJsonMember(PackageFormat)),
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      package: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      versions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PackageVersionSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListPackageVersionsResponseContent =
  typeof ListPackageVersionsResponseContent.Type;

export const DeletePackageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      deletedPackage: Schema_optionalKey(
        optionalRestJsonMember(PackageSummary),
      ),
    }),
);

export type DeletePackageResponseContent =
  typeof DeletePackageResponseContent.Type;

export const ListPackagesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      packages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PackageSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type ListPackagesResponseContent =
  typeof ListPackagesResponseContent.Type;

export const DescribePackageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      package: PackageDescription,
    }),
);

export type DescribePackageResponseContent =
  typeof DescribePackageResponseContent.Type;

export const PackageGroupDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
    pattern: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(520),
          schemaPattern_7,
        ),
      ),
    ),
    domainName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    createdTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    contactInfo: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
    originConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PackageGroupOriginConfiguration),
    ),
    parent: Schema_optionalKey(optionalRestJsonMember(PackageGroupReference)),
  }).annotate({ identifier: "PackageGroupDescription" }),
);

export type PackageGroupDescription = typeof PackageGroupDescription.Type;

export const PackageGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
    pattern: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(520),
          schemaPattern_7,
        ),
      ),
    ),
    domainName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    domainOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    createdTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    contactInfo: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
    originConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PackageGroupOriginConfiguration),
    ),
    parent: Schema_optionalKey(optionalRestJsonMember(PackageGroupReference)),
  }).annotate({ identifier: "PackageGroupSummary" }),
);

export type PackageGroupSummary = typeof PackageGroupSummary.Type;

export const CreatePackageGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packageGroup: Schema_optionalKey(
        optionalRestJsonMember(PackageGroupDescription),
      ),
    }),
  );

export type CreatePackageGroupResponseContent =
  typeof CreatePackageGroupResponseContent.Type;

export const DeletePackageGroupResponseContent =
  CreatePackageGroupResponseContent;

export type DeletePackageGroupResponseContent =
  typeof DeletePackageGroupResponseContent.Type;

export const DescribePackageGroupResponseContent =
  CreatePackageGroupResponseContent;

export type DescribePackageGroupResponseContent =
  typeof DescribePackageGroupResponseContent.Type;

export const GetAssociatedPackageGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packageGroup: Schema_optionalKey(
        optionalRestJsonMember(PackageGroupDescription),
      ),
      associationType: Schema_optionalKey(
        optionalRestJsonMember(PackageGroupAssociationType),
      ),
    }),
  );

export type GetAssociatedPackageGroupResponseContent =
  typeof GetAssociatedPackageGroupResponseContent.Type;

export const UpdatePackageGroupResponseContent =
  CreatePackageGroupResponseContent;

export type UpdatePackageGroupResponseContent =
  typeof UpdatePackageGroupResponseContent.Type;

export const UpdatePackageGroupOriginConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packageGroup: Schema_optionalKey(
        optionalRestJsonMember(PackageGroupDescription),
      ),
      allowedRepositoryUpdates: Schema_optionalKey(
        optionalRestJsonMember(PackageGroupAllowedRepositoryUpdates),
      ),
    }),
  );

export type UpdatePackageGroupOriginConfigurationResponseContent =
  typeof UpdatePackageGroupOriginConfigurationResponseContent.Type;

export const ListPackageGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packageGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PackageGroupSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListPackageGroupsResponseContent =
  typeof ListPackageGroupsResponseContent.Type;

export const ListSubPackageGroupsResponseContent =
  ListPackageGroupsResponseContent;

export type ListSubPackageGroupsResponseContent =
  typeof ListSubPackageGroupsResponseContent.Type;

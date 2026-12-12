// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Code: Schema.String,
    Message: Schema.String,
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const ForbiddenException = BadRequestException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const InternalServerErrorException = BadRequestException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const ServiceUnavailableException = BadRequestException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const UnauthorizedException = BadRequestException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const DeleteDiscovererRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DiscovererId: Schema.String,
  }),
);

export type DeleteDiscovererRequest = typeof DeleteDiscovererRequest.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const DeleteRegistryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegistryName: Schema.String,
  }),
);

export type DeleteRegistryRequest = typeof DeleteRegistryRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RegistryName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteSchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegistryName: Schema.String,
    SchemaName: Schema.String,
  }),
);

export type DeleteSchemaRequest = typeof DeleteSchemaRequest.Type;

export const DeleteSchemaVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegistryName: Schema.String,
    SchemaName: Schema.String,
    SchemaVersion: Schema.String,
  }),
);

export type DeleteSchemaVersionRequest = typeof DeleteSchemaVersionRequest.Type;

export const DescribeCodeBindingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Language: Schema.String,
    RegistryName: Schema.String,
    SchemaName: Schema.String,
    SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type DescribeCodeBindingRequest = typeof DescribeCodeBindingRequest.Type;

export const TooManyRequestsException = BadRequestException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const DescribeDiscovererRequest = DeleteDiscovererRequest;

export type DescribeDiscovererRequest = typeof DescribeDiscovererRequest.Type;

export const DescribeRegistryRequest = DeleteRegistryRequest;

export type DescribeRegistryRequest = typeof DescribeRegistryRequest.Type;

export const DescribeSchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegistryName: Schema.String,
    SchemaName: Schema.String,
    SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type DescribeSchemaRequest = typeof DescribeSchemaRequest.Type;

export const ExportSchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegistryName: Schema.String,
    SchemaName: Schema.String,
    SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Type: Schema.String,
  }),
);

export type ExportSchemaRequest = typeof ExportSchemaRequest.Type;

export const ExportSchemaResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Content: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      SchemaArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      SchemaName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ExportSchemaResponseContent =
  typeof ExportSchemaResponseContent.Type;

export const GetCodeBindingSourceRequest = DescribeCodeBindingRequest;

export type GetCodeBindingSourceRequest =
  typeof GetCodeBindingSourceRequest.Type;

export const GetCodeBindingSourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Body: Schema.optionalKey(
        Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
    }),
);

export type GetCodeBindingSourceResponse =
  typeof GetCodeBindingSourceResponse.Type;

export const GetDiscoveredSchemaResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Content: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetDiscoveredSchemaResponseContent =
  typeof GetDiscoveredSchemaResponseContent.Type;

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;

export const ListDiscoverersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DiscovererIdPrefix: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    Limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SourceArnPrefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListDiscoverersRequest = typeof ListDiscoverersRequest.Type;

export const ListRegistriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RegistryNamePrefix: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    Scope: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListRegistriesRequest = typeof ListRegistriesRequest.Type;

export const ListSchemaVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RegistryName: Schema.String,
    SchemaName: Schema.String,
  }),
);

export type ListSchemaVersionsRequest = typeof ListSchemaVersionsRequest.Type;

export const ListSchemasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RegistryName: Schema.String,
    SchemaNamePrefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListSchemasRequest = typeof ListSchemasRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutCodeBindingRequest = DescribeCodeBindingRequest;

export type PutCodeBindingRequest = typeof PutCodeBindingRequest.Type;

export const GoneException = BadRequestException;

export type GoneException = typeof GoneException.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Policy: Schema.String,
    RegistryName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutResourcePolicyResponseContent =
  GetResourcePolicyResponseContent;

export type PutResourcePolicyResponseContent =
  typeof PutResourcePolicyResponseContent.Type;

export const PreconditionFailedException = BadRequestException;

export type PreconditionFailedException =
  typeof PreconditionFailedException.Type;

export const SearchSchemasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Keywords: Schema.String,
    Limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RegistryName: Schema.String,
  }),
);

export type SearchSchemasRequest = typeof SearchSchemasRequest.Type;

export const StartDiscovererRequest = DeleteDiscovererRequest;

export type StartDiscovererRequest = typeof StartDiscovererRequest.Type;

export const StopDiscovererRequest = DeleteDiscovererRequest;

export type StopDiscovererRequest = typeof StopDiscovererRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String,
    TagKeys: Schema.Array(Schema.String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateDiscovererRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    ),
    DiscovererId: Schema.String,
    CrossAccount: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }),
);

export type UpdateDiscovererRequest = typeof UpdateDiscovererRequest.Type;

export const UpdateRegistryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    ),
    RegistryName: Schema.String,
  }),
);

export type UpdateRegistryRequest = typeof UpdateRegistryRequest.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const DiscovererState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "DiscovererState" }),
);

export type DiscovererState = typeof DiscovererState.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "Type" }),
);

export type Type = typeof Type.Type;

export const CodeGenerationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "CodeGenerationStatus" }),
);

export type CodeGenerationStatus = typeof CodeGenerationStatus.Type;

export const CreateDiscovererRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    ),
    SourceArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
    CrossAccount: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateDiscovererRequest = typeof CreateDiscovererRequest.Type;

export const CreateRegistryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    ),
    RegistryName: Schema.String,
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateRegistryRequest = typeof CreateRegistryRequest.Type;

export const CreateRegistryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RegistryArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RegistryName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateRegistryResponseContent =
  typeof CreateRegistryResponseContent.Type;

export const CreateSchemaResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      LastModified: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      SchemaArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      SchemaName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
      Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      VersionCreatedDate: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
    }),
);

export type CreateSchemaResponseContent =
  typeof CreateSchemaResponseContent.Type;

export const DescribeRegistryResponseContent = CreateRegistryResponseContent;

export type DescribeRegistryResponseContent =
  typeof DescribeRegistryResponseContent.Type;

export const DescribeSchemaResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Content: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      LastModified: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      SchemaArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      SchemaName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
      Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      VersionCreatedDate: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
    }),
);

export type DescribeSchemaResponseContent =
  typeof DescribeSchemaResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String,
    tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const UpdateRegistryResponseContent = CreateRegistryResponseContent;

export type UpdateRegistryResponseContent =
  typeof UpdateRegistryResponseContent.Type;

export const UpdateSchemaResponseContent = CreateSchemaResponseContent;

export type UpdateSchemaResponseContent =
  typeof UpdateSchemaResponseContent.Type;

export const RegistrySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegistryArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RegistryName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "RegistrySummary" }),
);

export type RegistrySummary = typeof RegistrySummary.Type;

export const SchemaSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LastModified: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
    SchemaArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SchemaName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    VersionCount: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "SchemaSummary" }),
);

export type SchemaSummary = typeof SchemaSummary.Type;

export const CreateDiscovererResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      DiscovererArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      DiscovererId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      SourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      State: Schema.optionalKey(optionalRestJsonMember(DiscovererState)),
      CrossAccount: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
      tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateDiscovererResponseContent =
  typeof CreateDiscovererResponseContent.Type;

export const DescribeDiscovererResponseContent =
  CreateDiscovererResponseContent;

export type DescribeDiscovererResponseContent =
  typeof DescribeDiscovererResponseContent.Type;

export const StartDiscovererResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DiscovererId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      State: Schema.optionalKey(optionalRestJsonMember(DiscovererState)),
    }),
);

export type StartDiscovererResponseContent =
  typeof StartDiscovererResponseContent.Type;

export const StopDiscovererResponseContent = StartDiscovererResponseContent;

export type StopDiscovererResponseContent =
  typeof StopDiscovererResponseContent.Type;

export const UpdateDiscovererResponseContent = CreateDiscovererResponseContent;

export type UpdateDiscovererResponseContent =
  typeof UpdateDiscovererResponseContent.Type;

export const DiscovererSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DiscovererArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    DiscovererId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    State: Schema.optionalKey(optionalRestJsonMember(DiscovererState)),
    CrossAccount: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "DiscovererSummary" }),
);

export type DiscovererSummary = typeof DiscovererSummary.Type;

export const CreateSchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Content: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(100000).annotate({
        expected: "a string with at most 100000 code points",
      }),
    ),
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    ),
    RegistryName: Schema.String,
    SchemaName: Schema.String,
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    Type: Type,
  }),
);

export type CreateSchemaRequest = typeof CreateSchemaRequest.Type;

export const GetDiscoveredSchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Events: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
    Type: Type,
  }),
);

export type GetDiscoveredSchemaRequest = typeof GetDiscoveredSchemaRequest.Type;

export const UpdateSchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientTokenId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        ),
      ),
    ),
    Content: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(100000).annotate({
            expected: "a string with at most 100000 code points",
          }),
        ),
      ),
    ),
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    ),
    RegistryName: Schema.String,
    SchemaName: Schema.String,
    Type: Schema.optionalKey(optionalRestJsonMember(Type)),
  }),
);

export type UpdateSchemaRequest = typeof UpdateSchemaRequest.Type;

export const SchemaVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SchemaArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SchemaName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Type: Schema.optionalKey(optionalRestJsonMember(Type)),
  }).annotate({ identifier: "SchemaVersionSummary" }),
);

export type SchemaVersionSummary = typeof SchemaVersionSummary.Type;

export const SearchSchemaVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CreatedDate: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
    SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Type: Schema.optionalKey(optionalRestJsonMember(Type)),
  }).annotate({ identifier: "SearchSchemaVersionSummary" }),
);

export type SearchSchemaVersionSummary = typeof SearchSchemaVersionSummary.Type;

export const DescribeCodeBindingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      LastModified: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Status: Schema.optionalKey(optionalRestJsonMember(CodeGenerationStatus)),
    }),
  );

export type DescribeCodeBindingResponseContent =
  typeof DescribeCodeBindingResponseContent.Type;

export const PutCodeBindingResponseContent = DescribeCodeBindingResponseContent;

export type PutCodeBindingResponseContent =
  typeof PutCodeBindingResponseContent.Type;

export const ListRegistriesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Registries: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(RegistrySummary)),
      ),
    }),
);

export type ListRegistriesResponseContent =
  typeof ListRegistriesResponseContent.Type;

export const ListSchemasResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Schemas: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(SchemaSummary)),
    ),
  }),
);

export type ListSchemasResponseContent = typeof ListSchemasResponseContent.Type;

export const ListDiscoverersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Discoverers: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(DiscovererSummary)),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListDiscoverersResponseContent =
  typeof ListDiscoverersResponseContent.Type;

export const ListSchemaVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      SchemaVersions: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(SchemaVersionSummary)),
      ),
    }),
  );

export type ListSchemaVersionsResponseContent =
  typeof ListSchemaVersionsResponseContent.Type;

export const SearchSchemaSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegistryName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SchemaArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SchemaName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SchemaVersions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(SearchSchemaVersionSummary)),
    ),
  }).annotate({ identifier: "SearchSchemaSummary" }),
);

export type SearchSchemaSummary = typeof SearchSchemaSummary.Type;

export const SearchSchemasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Schemas: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(SearchSchemaSummary)),
      ),
    }),
);

export type SearchSchemasResponseContent =
  typeof SearchSchemasResponseContent.Type;

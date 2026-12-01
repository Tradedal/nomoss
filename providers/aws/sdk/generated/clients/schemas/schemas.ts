// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/json-codecs";
import { Schema } from "effect";

export type Tags = { readonly [x: string]: string };

export const Tags = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Tags",
  }),
);

export type DiscovererState = string;

export const DiscovererState = Schema.String.annotate({
  identifier: "DiscovererState",
});

export type Type = string;

export const Type = Schema.String.annotate({ identifier: "Type" });

export type CodeGenerationStatus = string;

export const CodeGenerationStatus = Schema.String.annotate({
  identifier: "CodeGenerationStatus",
});

export type DiscovererSummary = {
  readonly DiscovererArn?: string;
  readonly DiscovererId?: string;
  readonly SourceArn?: string;
  readonly State?: DiscovererState;
  readonly CrossAccount?: boolean;
  readonly tags?: Tags;
};

export const DiscovererSummary = Schema.Struct({
  DiscovererArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DiscovererId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  State: Schema.optionalKey(optionalRestJsonMember(DiscovererState)),
  CrossAccount: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
}).annotate({ identifier: "DiscovererSummary" });

export type RegistrySummary = {
  readonly RegistryArn?: string;
  readonly RegistryName?: string;
  readonly tags?: Tags;
};

export const RegistrySummary = Schema.Struct({
  RegistryArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RegistryName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
}).annotate({ identifier: "RegistrySummary" });

export type SchemaVersionSummary = {
  readonly SchemaArn?: string;
  readonly SchemaName?: string;
  readonly SchemaVersion?: string;
  readonly Type?: Type;
};

export const SchemaVersionSummary = Schema.Struct({
  SchemaArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SchemaName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(Type)),
}).annotate({ identifier: "SchemaVersionSummary" });

export type SchemaSummary = {
  readonly LastModified?: string;
  readonly SchemaArn?: string;
  readonly SchemaName?: string;
  readonly tags?: Tags;
  readonly VersionCount?: number;
};

export const SchemaSummary = Schema.Struct({
  LastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  SchemaArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SchemaName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  VersionCount: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
}).annotate({ identifier: "SchemaSummary" });

export type SearchSchemaVersionSummary = {
  readonly CreatedDate?: string;
  readonly SchemaVersion?: string;
  readonly Type?: Type;
};

export const SearchSchemaVersionSummary = Schema.Struct({
  CreatedDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(Type)),
}).annotate({ identifier: "SearchSchemaVersionSummary" });

export type SearchSchemaSummary = {
  readonly RegistryName?: string;
  readonly SchemaArn?: string;
  readonly SchemaName?: string;
  readonly SchemaVersions?: globalThis.ReadonlyArray<SearchSchemaVersionSummary>;
};

export const SearchSchemaSummary = Schema.Struct({
  RegistryName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SchemaArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SchemaName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SchemaVersions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(SearchSchemaVersionSummary)),
  ),
}).annotate({ identifier: "SearchSchemaSummary" });

export type CreateDiscovererRequest = {
  readonly Description?: string;
  readonly SourceArn: string;
  readonly CrossAccount?: boolean;
  readonly tags?: Tags;
};

export const CreateDiscovererRequest = Schema.Struct({
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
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
  ).check(
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
  ),
  CrossAccount: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type CreateDiscovererResponseContent = {
  readonly Description?: string;
  readonly DiscovererArn?: string;
  readonly DiscovererId?: string;
  readonly SourceArn?: string;
  readonly State?: DiscovererState;
  readonly CrossAccount?: boolean;
  readonly tags?: Tags;
};

export const CreateDiscovererResponseContent = Schema.Struct({
  Description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DiscovererArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DiscovererId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  State: Schema.optionalKey(optionalRestJsonMember(DiscovererState)),
  CrossAccount: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type BadRequestException = {
  readonly Code: string;
  readonly Message: string;
};

export const BadRequestException = Schema.Struct({
  Code: Schema.String,
  Message: Schema.String,
});

export type ConflictException = {
  readonly Code: string;
  readonly Message: string;
};

export const ConflictException = Schema.Struct({
  Code: Schema.String,
  Message: Schema.String,
});

export type ForbiddenException = {
  readonly Code: string;
  readonly Message: string;
};

export const ForbiddenException = Schema.Struct({
  Code: Schema.String,
  Message: Schema.String,
});

export type InternalServerErrorException = {
  readonly Code: string;
  readonly Message: string;
};

export const InternalServerErrorException = Schema.Struct({
  Code: Schema.String,
  Message: Schema.String,
});

export type ServiceUnavailableException = {
  readonly Code: string;
  readonly Message: string;
};

export const ServiceUnavailableException = Schema.Struct({
  Code: Schema.String,
  Message: Schema.String,
});

export type UnauthorizedException = {
  readonly Code: string;
  readonly Message: string;
};

export const UnauthorizedException = Schema.Struct({
  Code: Schema.String,
  Message: Schema.String,
});

export type CreateRegistryRequest = {
  readonly Description?: string;
  readonly RegistryName: string;
  readonly tags?: Tags;
};

export const CreateRegistryRequest = Schema.Struct({
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  RegistryName: Schema.String,
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type CreateRegistryResponseContent = {
  readonly Description?: string;
  readonly RegistryArn?: string;
  readonly RegistryName?: string;
  readonly tags?: Tags;
};

export const CreateRegistryResponseContent = Schema.Struct({
  Description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RegistryArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RegistryName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type CreateSchemaRequest = {
  readonly Content: string;
  readonly Description?: string;
  readonly RegistryName: string;
  readonly SchemaName: string;
  readonly tags?: Tags;
  readonly Type: Type;
};

export const CreateSchemaRequest = Schema.Struct({
  Content: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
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
      ).check(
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
});

export type CreateSchemaResponseContent = {
  readonly Description?: string;
  readonly LastModified?: string;
  readonly SchemaArn?: string;
  readonly SchemaName?: string;
  readonly SchemaVersion?: string;
  readonly tags?: Tags;
  readonly Type?: string;
  readonly VersionCreatedDate?: string;
};

export const CreateSchemaResponseContent = Schema.Struct({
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
});

export type DeleteDiscovererRequest = { readonly DiscovererId: string };

export const DeleteDiscovererRequest = Schema.Struct({
  DiscovererId: Schema.String,
});

export type NotFoundException = {
  readonly Code: string;
  readonly Message: string;
};

export const NotFoundException = Schema.Struct({
  Code: Schema.String,
  Message: Schema.String,
});

export type DeleteRegistryRequest = { readonly RegistryName: string };

export const DeleteRegistryRequest = Schema.Struct({
  RegistryName: Schema.String,
});

export type DeleteResourcePolicyRequest = { readonly RegistryName?: string };

export const DeleteResourcePolicyRequest = Schema.Struct({
  RegistryName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DeleteSchemaRequest = {
  readonly RegistryName: string;
  readonly SchemaName: string;
};

export const DeleteSchemaRequest = Schema.Struct({
  RegistryName: Schema.String,
  SchemaName: Schema.String,
});

export type DeleteSchemaVersionRequest = {
  readonly RegistryName: string;
  readonly SchemaName: string;
  readonly SchemaVersion: string;
};

export const DeleteSchemaVersionRequest = Schema.Struct({
  RegistryName: Schema.String,
  SchemaName: Schema.String,
  SchemaVersion: Schema.String,
});

export type DescribeCodeBindingRequest = {
  readonly Language: string;
  readonly RegistryName: string;
  readonly SchemaName: string;
  readonly SchemaVersion?: string;
};

export const DescribeCodeBindingRequest = Schema.Struct({
  Language: Schema.String,
  RegistryName: Schema.String,
  SchemaName: Schema.String,
  SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DescribeCodeBindingResponseContent = {
  readonly CreationDate?: string;
  readonly LastModified?: string;
  readonly SchemaVersion?: string;
  readonly Status?: CodeGenerationStatus;
};

export const DescribeCodeBindingResponseContent = Schema.Struct({
  CreationDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  LastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Status: Schema.optionalKey(optionalRestJsonMember(CodeGenerationStatus)),
});

export type TooManyRequestsException = {
  readonly Code: string;
  readonly Message: string;
};

export const TooManyRequestsException = Schema.Struct({
  Code: Schema.String,
  Message: Schema.String,
});

export type DescribeDiscovererRequest = { readonly DiscovererId: string };

export const DescribeDiscovererRequest = Schema.Struct({
  DiscovererId: Schema.String,
});

export type DescribeDiscovererResponseContent = {
  readonly Description?: string;
  readonly DiscovererArn?: string;
  readonly DiscovererId?: string;
  readonly SourceArn?: string;
  readonly State?: DiscovererState;
  readonly CrossAccount?: boolean;
  readonly tags?: Tags;
};

export const DescribeDiscovererResponseContent = Schema.Struct({
  Description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DiscovererArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DiscovererId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  State: Schema.optionalKey(optionalRestJsonMember(DiscovererState)),
  CrossAccount: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type DescribeRegistryRequest = { readonly RegistryName: string };

export const DescribeRegistryRequest = Schema.Struct({
  RegistryName: Schema.String,
});

export type DescribeRegistryResponseContent = {
  readonly Description?: string;
  readonly RegistryArn?: string;
  readonly RegistryName?: string;
  readonly tags?: Tags;
};

export const DescribeRegistryResponseContent = Schema.Struct({
  Description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RegistryArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RegistryName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type DescribeSchemaRequest = {
  readonly RegistryName: string;
  readonly SchemaName: string;
  readonly SchemaVersion?: string;
};

export const DescribeSchemaRequest = Schema.Struct({
  RegistryName: Schema.String,
  SchemaName: Schema.String,
  SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DescribeSchemaResponseContent = {
  readonly Content?: string;
  readonly Description?: string;
  readonly LastModified?: string;
  readonly SchemaArn?: string;
  readonly SchemaName?: string;
  readonly SchemaVersion?: string;
  readonly tags?: Tags;
  readonly Type?: string;
  readonly VersionCreatedDate?: string;
};

export const DescribeSchemaResponseContent = Schema.Struct({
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
});

export type ExportSchemaRequest = {
  readonly RegistryName: string;
  readonly SchemaName: string;
  readonly SchemaVersion?: string;
  readonly Type: string;
};

export const ExportSchemaRequest = Schema.Struct({
  RegistryName: Schema.String,
  SchemaName: Schema.String,
  SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.String,
});

export type ExportSchemaResponseContent = {
  readonly Content?: string;
  readonly SchemaArn?: string;
  readonly SchemaName?: string;
  readonly SchemaVersion?: string;
  readonly Type?: string;
};

export const ExportSchemaResponseContent = Schema.Struct({
  Content: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SchemaArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SchemaName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetCodeBindingSourceRequest = {
  readonly Language: string;
  readonly RegistryName: string;
  readonly SchemaName: string;
  readonly SchemaVersion?: string;
};

export const GetCodeBindingSourceRequest = Schema.Struct({
  Language: Schema.String,
  RegistryName: Schema.String,
  SchemaName: Schema.String,
  SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetCodeBindingSourceResponse = {
  readonly Body?: globalThis.Uint8Array;
};

export const GetCodeBindingSourceResponse = Schema.Struct({
  Body: Schema.optionalKey(
    Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
  ),
});

export type GetDiscoveredSchemaRequest = {
  readonly Events: globalThis.ReadonlyArray<string>;
  readonly Type: Type;
};

export const GetDiscoveredSchemaRequest = Schema.Struct({
  Events: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(100000).annotate({
        expected: "a string with at most 100000 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  Type: Type,
});

export type GetDiscoveredSchemaResponseContent = { readonly Content?: string };

export const GetDiscoveredSchemaResponseContent = Schema.Struct({
  Content: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetResourcePolicyRequest = { readonly RegistryName?: string };

export const GetResourcePolicyRequest = Schema.Struct({
  RegistryName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetResourcePolicyResponseContent = {
  readonly Policy?: string;
  readonly RevisionId?: string;
};

export const GetResourcePolicyResponseContent = Schema.Struct({
  Policy: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ contentMediaType: "application/json" }),
    ),
  ),
  RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListDiscoverersRequest = {
  readonly DiscovererIdPrefix?: string;
  readonly Limit?: number;
  readonly NextToken?: string;
  readonly SourceArnPrefix?: string;
};

export const ListDiscoverersRequest = Schema.Struct({
  DiscovererIdPrefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SourceArnPrefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListDiscoverersResponseContent = {
  readonly Discoverers?: globalThis.ReadonlyArray<DiscovererSummary>;
  readonly NextToken?: string;
};

export const ListDiscoverersResponseContent = Schema.Struct({
  Discoverers: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DiscovererSummary)),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListRegistriesRequest = {
  readonly Limit?: number;
  readonly NextToken?: string;
  readonly RegistryNamePrefix?: string;
  readonly Scope?: string;
};

export const ListRegistriesRequest = Schema.Struct({
  Limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RegistryNamePrefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Scope: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListRegistriesResponseContent = {
  readonly NextToken?: string;
  readonly Registries?: globalThis.ReadonlyArray<RegistrySummary>;
};

export const ListRegistriesResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Registries: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RegistrySummary)),
  ),
});

export type ListSchemaVersionsRequest = {
  readonly Limit?: number;
  readonly NextToken?: string;
  readonly RegistryName: string;
  readonly SchemaName: string;
};

export const ListSchemaVersionsRequest = Schema.Struct({
  Limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RegistryName: Schema.String,
  SchemaName: Schema.String,
});

export type ListSchemaVersionsResponseContent = {
  readonly NextToken?: string;
  readonly SchemaVersions?: globalThis.ReadonlyArray<SchemaVersionSummary>;
};

export const ListSchemaVersionsResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SchemaVersions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(SchemaVersionSummary)),
  ),
});

export type ListSchemasRequest = {
  readonly Limit?: number;
  readonly NextToken?: string;
  readonly RegistryName: string;
  readonly SchemaNamePrefix?: string;
};

export const ListSchemasRequest = Schema.Struct({
  Limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RegistryName: Schema.String,
  SchemaNamePrefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListSchemasResponseContent = {
  readonly NextToken?: string;
  readonly Schemas?: globalThis.ReadonlyArray<SchemaSummary>;
};

export const ListSchemasResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Schemas: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(SchemaSummary)),
  ),
});

export type ListTagsForResourceRequest = { readonly ResourceArn: string };

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceArn: Schema.String,
});

export type ListTagsForResourceResponseContent = { readonly tags?: Tags };

export const ListTagsForResourceResponseContent = Schema.Struct({
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type PutCodeBindingRequest = {
  readonly Language: string;
  readonly RegistryName: string;
  readonly SchemaName: string;
  readonly SchemaVersion?: string;
};

export const PutCodeBindingRequest = Schema.Struct({
  Language: Schema.String,
  RegistryName: Schema.String,
  SchemaName: Schema.String,
  SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type PutCodeBindingResponseContent = {
  readonly CreationDate?: string;
  readonly LastModified?: string;
  readonly SchemaVersion?: string;
  readonly Status?: CodeGenerationStatus;
};

export const PutCodeBindingResponseContent = Schema.Struct({
  CreationDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  LastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  SchemaVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Status: Schema.optionalKey(optionalRestJsonMember(CodeGenerationStatus)),
});

export type GoneException = { readonly Code: string; readonly Message: string };

export const GoneException = Schema.Struct({
  Code: Schema.String,
  Message: Schema.String,
});

export type PutResourcePolicyRequest = {
  readonly Policy: string;
  readonly RegistryName?: string;
  readonly RevisionId?: string;
};

export const PutResourcePolicyRequest = Schema.Struct({
  Policy: Schema.String.annotate({ contentMediaType: "application/json" }),
  RegistryName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type PutResourcePolicyResponseContent = {
  readonly Policy?: string;
  readonly RevisionId?: string;
};

export const PutResourcePolicyResponseContent = Schema.Struct({
  Policy: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ contentMediaType: "application/json" }),
    ),
  ),
  RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type PreconditionFailedException = {
  readonly Code: string;
  readonly Message: string;
};

export const PreconditionFailedException = Schema.Struct({
  Code: Schema.String,
  Message: Schema.String,
});

export type SearchSchemasRequest = {
  readonly Keywords: string;
  readonly Limit?: number;
  readonly NextToken?: string;
  readonly RegistryName: string;
};

export const SearchSchemasRequest = Schema.Struct({
  Keywords: Schema.String,
  Limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RegistryName: Schema.String,
});

export type SearchSchemasResponseContent = {
  readonly NextToken?: string;
  readonly Schemas?: globalThis.ReadonlyArray<SearchSchemaSummary>;
};

export const SearchSchemasResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Schemas: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(SearchSchemaSummary)),
  ),
});

export type StartDiscovererRequest = { readonly DiscovererId: string };

export const StartDiscovererRequest = Schema.Struct({
  DiscovererId: Schema.String,
});

export type StartDiscovererResponseContent = {
  readonly DiscovererId?: string;
  readonly State?: DiscovererState;
};

export const StartDiscovererResponseContent = Schema.Struct({
  DiscovererId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  State: Schema.optionalKey(optionalRestJsonMember(DiscovererState)),
});

export type StopDiscovererRequest = { readonly DiscovererId: string };

export const StopDiscovererRequest = Schema.Struct({
  DiscovererId: Schema.String,
});

export type StopDiscovererResponseContent = {
  readonly DiscovererId?: string;
  readonly State?: DiscovererState;
};

export const StopDiscovererResponseContent = Schema.Struct({
  DiscovererId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  State: Schema.optionalKey(optionalRestJsonMember(DiscovererState)),
});

export type TagResourceRequest = {
  readonly ResourceArn: string;
  readonly tags: Tags;
};

export const TagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String,
  tags: Tags,
});

export type UntagResourceRequest = {
  readonly ResourceArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String,
  TagKeys: Schema.Array(Schema.String),
});

export type UpdateDiscovererRequest = {
  readonly Description?: string;
  readonly DiscovererId: string;
  readonly CrossAccount?: boolean;
};

export const UpdateDiscovererRequest = Schema.Struct({
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  DiscovererId: Schema.String,
  CrossAccount: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
});

export type UpdateDiscovererResponseContent = {
  readonly Description?: string;
  readonly DiscovererArn?: string;
  readonly DiscovererId?: string;
  readonly SourceArn?: string;
  readonly State?: DiscovererState;
  readonly CrossAccount?: boolean;
  readonly tags?: Tags;
};

export const UpdateDiscovererResponseContent = Schema.Struct({
  Description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DiscovererArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DiscovererId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  State: Schema.optionalKey(optionalRestJsonMember(DiscovererState)),
  CrossAccount: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type UpdateRegistryRequest = {
  readonly Description?: string;
  readonly RegistryName: string;
};

export const UpdateRegistryRequest = Schema.Struct({
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  RegistryName: Schema.String,
});

export type UpdateRegistryResponseContent = {
  readonly Description?: string;
  readonly RegistryArn?: string;
  readonly RegistryName?: string;
  readonly tags?: Tags;
};

export const UpdateRegistryResponseContent = Schema.Struct({
  Description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RegistryArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RegistryName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type UpdateSchemaRequest = {
  readonly ClientTokenId?: string;
  readonly Content?: string;
  readonly Description?: string;
  readonly RegistryName: string;
  readonly SchemaName: string;
  readonly Type?: Type;
};

export const UpdateSchemaRequest = Schema.Struct({
  ClientTokenId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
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
      ).check(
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
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  RegistryName: Schema.String,
  SchemaName: Schema.String,
  Type: Schema.optionalKey(optionalRestJsonMember(Type)),
});

export type UpdateSchemaResponseContent = {
  readonly Description?: string;
  readonly LastModified?: string;
  readonly SchemaArn?: string;
  readonly SchemaName?: string;
  readonly SchemaVersion?: string;
  readonly tags?: Tags;
  readonly Type?: string;
  readonly VersionCreatedDate?: string;
};

export const UpdateSchemaResponseContent = Schema.Struct({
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
});

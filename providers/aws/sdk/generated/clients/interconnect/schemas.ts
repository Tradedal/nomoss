// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Literal,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-a-zA-Z0-9_ ]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d+[MG]bps$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(mcc|lmcc)-[a-z0-9]{8}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:interconnect:[^:]+:[0-9]{12}:connection\\/(mcc|lmcc)-[a-z0-9]{8}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-a-zA-Z0-9_@\\.]+$", "u")),
);

export const InterconnectClientException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
    }),
);

export type InterconnectClientException =
  typeof InterconnectClientException.Type;

export const InterconnectValidationException = InterconnectClientException;

export type InterconnectValidationException =
  typeof InterconnectValidationException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(Schema_String),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = ServiceQuotaExceededException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = ServiceQuotaExceededException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = ServiceQuotaExceededException;

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = ServiceQuotaExceededException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InterconnectServerException = InterconnectClientException;

export type InterconnectServerException =
  typeof InterconnectServerException.Type;

export const ActivationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "ActivationKey" }),
  ),
);

export type ActivationKey = typeof ActivationKey.Type;

export const ConnectionDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "ConnectionDescription" }),
  ),
);

export type ConnectionDescription = typeof ConnectionDescription.Type;

export const ConnectionBandwidth = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(8),
    schemaPattern_2.annotate({ identifier: "ConnectionBandwidth" }),
  ),
);

export type ConnectionBandwidth = typeof ConnectionBandwidth.Type;

export const EnvironmentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "EnvironmentId" }),
  ),
);

export type EnvironmentId = typeof EnvironmentId.Type;

export const ConnectionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_3.annotate({ identifier: "ConnectionId" }),
  ),
);

export type ConnectionId = typeof ConnectionId.Type;

export const Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(255).annotate({ identifier: "Location" }),
  ),
);

export type Location = typeof Location.Type;

export const SearchIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_4.annotate({ identifier: "SearchIdentifier" }),
  ),
);

export type SearchIdentifier = typeof SearchIdentifier.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("available"),
    Literal("requested"),
    Literal("pending"),
    Literal("down"),
    Literal("deleting"),
    Literal("deleted"),
    Literal("failed"),
    Literal("updating"),
  ]).annotate({ identifier: "ConnectionState" }),
);

export type ConnectionState = typeof ConnectionState.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(59),
    isMaxCodePoints(150),
    schemaPattern_5.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    street: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    addressNumber: optionalKey(Schema_String.check(isMaxCodePoints(64))),
    locality: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    region: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    postalCode: Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
    country: Schema_String.check(isMinCodePoints(2), isMaxCodePoints(3)),
  }).annotate({ identifier: "Address", format: "password" }),
);

export type Address = typeof Address.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const DirectConnectGatewayAttachPoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_4.annotate({
        identifier: "DirectConnectGatewayAttachPoint",
      }),
    ),
);

export type DirectConnectGatewayAttachPoint =
  typeof DirectConnectGatewayAttachPoint.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ProductType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(32).annotate({ identifier: "ProductType" }),
  ),
);

export type ProductType = typeof ProductType.Type;

export const ConnectionSharedId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_4.annotate({ identifier: "ConnectionSharedId" }),
  ),
);

export type ConnectionSharedId = typeof ConnectionSharedId.Type;

export const OwnerAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_6.annotate({ identifier: "OwnerAccountId" }),
  ),
);

export type OwnerAccountId = typeof OwnerAccountId.Type;

export const RemoteOwnerAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_7.annotate({ identifier: "RemoteOwnerAccount" }),
  ),
);

export type RemoteOwnerAccount = typeof RemoteOwnerAccount.Type;

export const CloudServiceProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(32).annotate({ identifier: "CloudServiceProvider" }),
  ),
);

export type CloudServiceProvider = typeof CloudServiceProvider.Type;

export const LastMileProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(32).annotate({ identifier: "LastMileProvider" }),
  ),
);

export type LastMileProvider = typeof LastMileProvider.Type;

export const EnvironmentState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("available"),
    Literal("limited"),
    Literal("unavailable"),
  ]).annotate({ identifier: "EnvironmentState" }),
);

export type EnvironmentState = typeof EnvironmentState.Type;

export const RemoteAccountIdentifierType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("account"), Literal("email")]).annotate({
      identifier: "RemoteAccountIdentifierType",
    }),
);

export type RemoteAccountIdentifierType =
  typeof RemoteAccountIdentifierType.Type;

export const SearchStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("PARTIAL"),
    Literal("COMPLETE"),
    Literal("FAILED"),
  ]).annotate({ identifier: "SearchStatus" }),
);

export type SearchStatus = typeof SearchStatus.Type;

export const PortType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "PortType" }),
  ),
);

export type PortType = typeof PortType.Type;

export const AttachPointType = /* @__PURE__ */ initializeSchema(() =>
  Literal("DirectConnectGateway").annotate({ identifier: "AttachPointType" }),
);

export type AttachPointType = typeof AttachPointType.Type;

export const EstimatedInstallationTimeUnit = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CALENDAR_DAYS"),
      Literal("BUSINESS_DAYS"),
      Literal("WEEKS"),
    ]).annotate({ identifier: "EstimatedInstallationTimeUnit" }),
);

export type EstimatedInstallationTimeUnit =
  typeof EstimatedInstallationTimeUnit.Type;

export const DescribeConnectionProposalRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      activationKey: ActivationKey,
    }),
  );

export type DescribeConnectionProposalRequest =
  typeof DescribeConnectionProposalRequest.Type;

export const Bandwidths = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    available: optionalKey(Schema_Array(ConnectionBandwidth)),
    supported: optionalKey(Schema_Array(ConnectionBandwidth)),
  }).annotate({ identifier: "Bandwidths" }),
);

export type Bandwidths = typeof Bandwidths.Type;

export const GetEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: EnvironmentId,
  }),
);

export type GetEnvironmentRequest = typeof GetEnvironmentRequest.Type;

export const DeleteConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: ConnectionId,
    clientToken: optionalKey(Schema_String),
  }),
);

export type DeleteConnectionRequest = typeof DeleteConnectionRequest.Type;

export const GetConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: ConnectionId,
  }),
);

export type GetConnectionRequest = typeof GetConnectionRequest.Type;

export const UpdateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: ConnectionId,
    description: optionalKey(ConnectionDescription),
    bandwidth: optionalKey(ConnectionBandwidth),
    clientToken: optionalKey(Schema_String),
  }),
);

export type UpdateConnectionRequest = typeof UpdateConnectionRequest.Type;

export const GetPartnerAvailabilitySearchRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      searchIdentifier: SearchIdentifier,
    }),
  );

export type GetPartnerAvailabilitySearchRequest =
  typeof GetPartnerAvailabilitySearchRequest.Type;

export const ListAttachPointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: EnvironmentId,
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListAttachPointsRequest = typeof ListAttachPointsRequest.Type;

export const ListPartnerAvailabilitySearchesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListPartnerAvailabilitySearchesRequest =
  typeof ListPartnerAvailabilitySearchesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartPartnerAvailabilitySearchRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      address: Address,
      bandwidth: optionalKey(ConnectionBandwidth),
      clientToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    }),
  );

export type StartPartnerAvailabilitySearchRequest =
  typeof StartPartnerAvailabilitySearchRequest.Type;

export const StartPartnerAvailabilitySearchResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: SearchIdentifier,
      canonicalAddress: Address,
    }),
  );

export type StartPartnerAvailabilitySearchResponse =
  typeof StartPartnerAvailabilitySearchResponse.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: AmazonResourceName,
    tagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const AttachPoint = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        directConnectGateway: DirectConnectGatewayAttachPoint,
      }).annotate({ title: "directConnectGateway" }),
      Struct({
        arn: AmazonResourceName,
      }).annotate({ title: "arn" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AttachPoint" }),
);

export type AttachPoint = typeof AttachPoint.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const RemoteAccountIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        identifier: RemoteOwnerAccount,
      }).annotate({ title: "identifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RemoteAccountIdentifier" }),
);

export type RemoteAccountIdentifier = typeof RemoteAccountIdentifier.Type;

export const Provider = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        cloudServiceProvider: CloudServiceProvider,
      }).annotate({ title: "cloudServiceProvider" }),
      Struct({
        lastMileProvider: LastMileProvider,
      }).annotate({ title: "lastMileProvider" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Provider" }),
);

export type Provider = typeof Provider.Type;

export const PartnerAvailabilitySearchMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: SearchIdentifier,
      status: SearchStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      address: Address,
    }).annotate({ identifier: "PartnerAvailabilitySearchMetadata" }),
  );

export type PartnerAvailabilitySearchMetadata =
  typeof PartnerAvailabilitySearchMetadata.Type;

export const PartnerAvailabilitySearchSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: SearchIdentifier,
      status: SearchStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "PartnerAvailabilitySearchSummary" }),
  );

export type PartnerAvailabilitySearchSummary =
  typeof PartnerAvailabilitySearchSummary.Type;

export const AttachPointDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: AttachPointType,
    identifier: Schema_String,
    name: Schema_String,
  }).annotate({ identifier: "AttachPointDescriptor" }),
);

export type AttachPointDescriptor = typeof AttachPointDescriptor.Type;

export const EstimatedInstallationTime = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    min: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    max: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    unit: EstimatedInstallationTimeUnit,
  }).annotate({ identifier: "EstimatedInstallationTime" }),
);

export type EstimatedInstallationTime = typeof EstimatedInstallationTime.Type;

export const AcceptConnectionProposalRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      attachPoint: AttachPoint,
      activationKey: ActivationKey,
      description: optionalKey(ConnectionDescription),
      tags: optionalKey(TagMap),
      clientToken: optionalKey(Schema_String),
    }),
);

export type AcceptConnectionProposalRequest =
  typeof AcceptConnectionProposalRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tags: optionalKey(TagMap),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: AmazonResourceName,
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(ConnectionDescription),
    bandwidth: ConnectionBandwidth,
    attachPoint: AttachPoint,
    environmentId: EnvironmentId,
    remoteAccount: optionalKey(RemoteAccountIdentifier),
    tags: optionalKey(TagMap),
    clientToken: optionalKey(Schema_String),
  }),
);

export type CreateConnectionRequest = typeof CreateConnectionRequest.Type;

export const DescribeConnectionProposalResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bandwidth: ConnectionBandwidth,
      environmentId: EnvironmentId,
      provider: Provider,
      location: Location,
    }),
  );

export type DescribeConnectionProposalResponse =
  typeof DescribeConnectionProposalResponse.Type;

export const ListConnectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: optionalKey(NextToken),
    state: optionalKey(ConnectionState),
    environmentId: optionalKey(EnvironmentId),
    provider: optionalKey(Provider),
    attachPoint: optionalKey(AttachPoint),
  }),
);

export type ListConnectionsRequest = typeof ListConnectionsRequest.Type;

export const ListEnvironmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: optionalKey(NextToken),
    provider: optionalKey(Provider),
    location: optionalKey(Location),
  }),
);

export type ListEnvironmentsRequest = typeof ListEnvironmentsRequest.Type;

export const Connection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: ConnectionId,
    arn: AmazonResourceName,
    description: ConnectionDescription,
    bandwidth: ConnectionBandwidth,
    attachPoint: AttachPoint,
    environmentId: EnvironmentId,
    provider: Provider,
    location: Location,
    type: ProductType,
    state: ConnectionState,
    sharedId: ConnectionSharedId,
    billingTier: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(8).annotate({
          expected: "a value less than or equal to 8",
        }),
      ),
    ),
    ownerAccount: OwnerAccountId,
    activationKey: ActivationKey,
    tags: optionalKey(TagMap),
  }).annotate({ identifier: "Connection" }),
);

export type Connection = typeof Connection.Type;

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    provider: Provider,
    location: Location,
    environmentId: EnvironmentId,
    state: EnvironmentState,
    bandwidths: Bandwidths,
    type: ProductType,
    activationPageUrl: optionalKey(Schema_String),
    remoteIdentifierType: optionalKey(RemoteAccountIdentifierType),
  }).annotate({ identifier: "Environment" }),
);

export type Environment = typeof Environment.Type;

export const ConnectionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: ConnectionId,
    arn: AmazonResourceName,
    description: ConnectionDescription,
    bandwidth: ConnectionBandwidth,
    attachPoint: AttachPoint,
    environmentId: EnvironmentId,
    provider: Provider,
    location: Location,
    type: ProductType,
    state: ConnectionState,
    sharedId: ConnectionSharedId,
    billingTier: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(8).annotate({
          expected: "a value less than or equal to 8",
        }),
      ),
    ),
  }).annotate({ identifier: "ConnectionSummary" }),
);

export type ConnectionSummary = typeof ConnectionSummary.Type;

export const ListPartnerAvailabilitySearchesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(PartnerAvailabilitySearchSummary).check(
        isMaxLength(100),
      ),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListPartnerAvailabilitySearchesResponse =
  typeof ListPartnerAvailabilitySearchesResponse.Type;

export const ListAttachPointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attachPoints: Schema_Array(AttachPointDescriptor),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListAttachPointsResponse = typeof ListAttachPointsResponse.Type;

export const PartnerAvailabilitySearchResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      partnerId: Schema_String,
      partnerName: Schema_String,
      canonicalAddress: Address,
      availableBandwidths: Schema_Array(ConnectionBandwidth),
      status: Schema_String,
      estimatedInstallationTime: optionalKey(EstimatedInstallationTime),
      portTypes: optionalKey(Schema_Array(PortType).check(isMaxLength(10))),
      sla: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      partnerPortal: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
      moreInformationUri: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    }).annotate({ identifier: "PartnerAvailabilitySearchResult" }),
);

export type PartnerAvailabilitySearchResult =
  typeof PartnerAvailabilitySearchResult.Type;

export const AcceptConnectionProposalResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connection: optionalKey(Connection),
    }),
  );

export type AcceptConnectionProposalResponse =
  typeof AcceptConnectionProposalResponse.Type;

export const CreateConnectionResponse = AcceptConnectionProposalResponse;

export type CreateConnectionResponse = typeof CreateConnectionResponse.Type;

export const DeleteConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connection: Connection,
  }),
);

export type DeleteConnectionResponse = typeof DeleteConnectionResponse.Type;

export const GetConnectionResponse = AcceptConnectionProposalResponse;

export type GetConnectionResponse = typeof GetConnectionResponse.Type;

export const UpdateConnectionResponse = AcceptConnectionProposalResponse;

export type UpdateConnectionResponse = typeof UpdateConnectionResponse.Type;

export const GetEnvironmentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environment: Environment,
  }),
);

export type GetEnvironmentResponse = typeof GetEnvironmentResponse.Type;

export const ListEnvironmentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environments: Schema_Array(Environment),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListEnvironmentsResponse = typeof ListEnvironmentsResponse.Type;

export const ListConnectionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connections: optionalKey(Schema_Array(ConnectionSummary)),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListConnectionsResponse = typeof ListConnectionsResponse.Type;

export const GetPartnerAvailabilitySearchResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      metadata: PartnerAvailabilitySearchMetadata,
      results: Schema_Array(PartnerAvailabilitySearchResult).check(
        isMaxLength(100),
      ),
    }),
  );

export type GetPartnerAvailabilitySearchResponse =
  typeof GetPartnerAvailabilitySearchResponse.Type;

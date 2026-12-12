// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-a-zA-Z0-9_ ]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d+[MG]bps$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(mcc|lmcc)-[a-z0-9]{8}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:interconnect:[^:]+:[0-9]{12}:connection\\/(mcc|lmcc)-[a-z0-9]{8}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-a-zA-Z0-9_@\\.]+$", "u")),
);

export const InterconnectClientException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = ServiceQuotaExceededException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = ServiceQuotaExceededException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = ServiceQuotaExceededException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InterconnectServerException = InterconnectClientException;

export type InterconnectServerException =
  typeof InterconnectServerException.Type;

export const ActivationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "ActivationKey" }),
  ),
);

export type ActivationKey = typeof ActivationKey.Type;

export const ConnectionDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "ConnectionDescription" }),
  ),
);

export type ConnectionDescription = typeof ConnectionDescription.Type;

export const ConnectionBandwidth = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8),
    schemaPattern_2.annotate({ identifier: "ConnectionBandwidth" }),
  ),
);

export type ConnectionBandwidth = typeof ConnectionBandwidth.Type;

export const EnvironmentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "EnvironmentId" }),
  ),
);

export type EnvironmentId = typeof EnvironmentId.Type;

export const ConnectionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_3.annotate({ identifier: "ConnectionId" }),
  ),
);

export type ConnectionId = typeof ConnectionId.Type;

export const Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(255).annotate({ identifier: "Location" }),
  ),
);

export type Location = typeof Location.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("available"),
    Schema_Literal("requested"),
    Schema_Literal("pending"),
    Schema_Literal("down"),
    Schema_Literal("deleting"),
    Schema_Literal("deleted"),
    Schema_Literal("failed"),
    Schema_Literal("updating"),
  ]).annotate({ identifier: "ConnectionState" }),
);

export type ConnectionState = typeof ConnectionState.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(59),
    Schema_isMaxCodePoints(150),
    schemaPattern_4.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const DirectConnectGatewayAttachPoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_5.annotate({
        identifier: "DirectConnectGatewayAttachPoint",
      }),
    ),
);

export type DirectConnectGatewayAttachPoint =
  typeof DirectConnectGatewayAttachPoint.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ProductType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(5),
    Schema_isMaxCodePoints(32).annotate({ identifier: "ProductType" }),
  ),
);

export type ProductType = typeof ProductType.Type;

export const ConnectionSharedId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_5.annotate({ identifier: "ConnectionSharedId" }),
  ),
);

export type ConnectionSharedId = typeof ConnectionSharedId.Type;

export const OwnerAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_6.annotate({ identifier: "OwnerAccountId" }),
  ),
);

export type OwnerAccountId = typeof OwnerAccountId.Type;

export const RemoteOwnerAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_7.annotate({ identifier: "RemoteOwnerAccount" }),
  ),
);

export type RemoteOwnerAccount = typeof RemoteOwnerAccount.Type;

export const CloudServiceProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(32).annotate({ identifier: "CloudServiceProvider" }),
  ),
);

export type CloudServiceProvider = typeof CloudServiceProvider.Type;

export const LastMileProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(32).annotate({ identifier: "LastMileProvider" }),
  ),
);

export type LastMileProvider = typeof LastMileProvider.Type;

export const EnvironmentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("available"),
    Schema_Literal("limited"),
    Schema_Literal("unavailable"),
  ]).annotate({ identifier: "EnvironmentState" }),
);

export type EnvironmentState = typeof EnvironmentState.Type;

export const RemoteAccountIdentifierType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("account"), Schema_Literal("email")]).annotate(
      { identifier: "RemoteAccountIdentifierType" },
    ),
);

export type RemoteAccountIdentifierType =
  typeof RemoteAccountIdentifierType.Type;

export const AttachPointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("DirectConnectGateway").annotate({
    identifier: "AttachPointType",
  }),
);

export type AttachPointType = typeof AttachPointType.Type;

export const DescribeConnectionProposalRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      activationKey: ActivationKey,
    }),
  );

export type DescribeConnectionProposalRequest =
  typeof DescribeConnectionProposalRequest.Type;

export const Bandwidths = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    available: Schema_optionalKey(Schema_Array(ConnectionBandwidth)),
    supported: Schema_optionalKey(Schema_Array(ConnectionBandwidth)),
  }).annotate({ identifier: "Bandwidths" }),
);

export type Bandwidths = typeof Bandwidths.Type;

export const GetEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: EnvironmentId,
  }),
);

export type GetEnvironmentRequest = typeof GetEnvironmentRequest.Type;

export const DeleteConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: ConnectionId,
    clientToken: Schema_optionalKey(Schema_String),
  }),
);

export type DeleteConnectionRequest = typeof DeleteConnectionRequest.Type;

export const GetConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: ConnectionId,
  }),
);

export type GetConnectionRequest = typeof GetConnectionRequest.Type;

export const UpdateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: ConnectionId,
    description: Schema_optionalKey(ConnectionDescription),
    bandwidth: Schema_optionalKey(ConnectionBandwidth),
    clientToken: Schema_optionalKey(Schema_String),
  }),
);

export type UpdateConnectionRequest = typeof UpdateConnectionRequest.Type;

export const ListAttachPointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: EnvironmentId,
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListAttachPointsRequest = typeof ListAttachPointsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: AmazonResourceName,
    tagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const AttachPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        directConnectGateway: DirectConnectGatewayAttachPoint,
      }).annotate({ title: "directConnectGateway" }),
      Schema_Struct({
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
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const RemoteAccountIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        cloudServiceProvider: CloudServiceProvider,
      }).annotate({ title: "cloudServiceProvider" }),
      Schema_Struct({
        lastMileProvider: LastMileProvider,
      }).annotate({ title: "lastMileProvider" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Provider" }),
);

export type Provider = typeof Provider.Type;

export const AttachPointDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: AttachPointType,
    identifier: Schema_String,
    name: Schema_String,
  }).annotate({ identifier: "AttachPointDescriptor" }),
);

export type AttachPointDescriptor = typeof AttachPointDescriptor.Type;

export const AcceptConnectionProposalRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      attachPoint: AttachPoint,
      activationKey: ActivationKey,
      description: Schema_optionalKey(ConnectionDescription),
      tags: Schema_optionalKey(TagMap),
      clientToken: Schema_optionalKey(Schema_String),
    }),
);

export type AcceptConnectionProposalRequest =
  typeof AcceptConnectionProposalRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(TagMap),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: AmazonResourceName,
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(ConnectionDescription),
    bandwidth: ConnectionBandwidth,
    attachPoint: AttachPoint,
    environmentId: EnvironmentId,
    remoteAccount: Schema_optionalKey(RemoteAccountIdentifier),
    tags: Schema_optionalKey(TagMap),
    clientToken: Schema_optionalKey(Schema_String),
  }),
);

export type CreateConnectionRequest = typeof CreateConnectionRequest.Type;

export const DescribeConnectionProposalResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bandwidth: ConnectionBandwidth,
      environmentId: EnvironmentId,
      provider: Provider,
      location: Location,
    }),
  );

export type DescribeConnectionProposalResponse =
  typeof DescribeConnectionProposalResponse.Type;

export const ListConnectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
    state: Schema_optionalKey(ConnectionState),
    environmentId: Schema_optionalKey(EnvironmentId),
    provider: Schema_optionalKey(Provider),
    attachPoint: Schema_optionalKey(AttachPoint),
  }),
);

export type ListConnectionsRequest = typeof ListConnectionsRequest.Type;

export const ListEnvironmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
    provider: Schema_optionalKey(Provider),
    location: Schema_optionalKey(Location),
  }),
);

export type ListEnvironmentsRequest = typeof ListEnvironmentsRequest.Type;

export const Connection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    billingTier: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(8).annotate({
          expected: "a value less than or equal to 8",
        }),
      ),
    ),
    ownerAccount: OwnerAccountId,
    activationKey: ActivationKey,
    tags: Schema_optionalKey(TagMap),
  }).annotate({ identifier: "Connection" }),
);

export type Connection = typeof Connection.Type;

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    provider: Provider,
    location: Location,
    environmentId: EnvironmentId,
    state: EnvironmentState,
    bandwidths: Bandwidths,
    type: ProductType,
    activationPageUrl: Schema_optionalKey(Schema_String),
    remoteIdentifierType: Schema_optionalKey(RemoteAccountIdentifierType),
  }).annotate({ identifier: "Environment" }),
);

export type Environment = typeof Environment.Type;

export const ConnectionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    billingTier: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(8).annotate({
          expected: "a value less than or equal to 8",
        }),
      ),
    ),
  }).annotate({ identifier: "ConnectionSummary" }),
);

export type ConnectionSummary = typeof ConnectionSummary.Type;

export const ListAttachPointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attachPoints: Schema_Array(AttachPointDescriptor),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListAttachPointsResponse = typeof ListAttachPointsResponse.Type;

export const AcceptConnectionProposalResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connection: Schema_optionalKey(Connection),
    }),
  );

export type AcceptConnectionProposalResponse =
  typeof AcceptConnectionProposalResponse.Type;

export const CreateConnectionResponse = AcceptConnectionProposalResponse;

export type CreateConnectionResponse = typeof CreateConnectionResponse.Type;

export const DeleteConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connection: Connection,
  }),
);

export type DeleteConnectionResponse = typeof DeleteConnectionResponse.Type;

export const GetConnectionResponse = AcceptConnectionProposalResponse;

export type GetConnectionResponse = typeof GetConnectionResponse.Type;

export const UpdateConnectionResponse = AcceptConnectionProposalResponse;

export type UpdateConnectionResponse = typeof UpdateConnectionResponse.Type;

export const GetEnvironmentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environment: Environment,
  }),
);

export type GetEnvironmentResponse = typeof GetEnvironmentResponse.Type;

export const ListEnvironmentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environments: Schema_Array(Environment),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListEnvironmentsResponse = typeof ListEnvironmentsResponse.Type;

export const ListConnectionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connections: Schema_optionalKey(Schema_Array(ConnectionSummary)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListConnectionsResponse = typeof ListConnectionsResponse.Type;

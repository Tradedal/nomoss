// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:pca-connector-scep:[a-z]+(-[a-z]+)+-[1-9]\\d*:\\d{12}:connector\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:acm-pca:[a-z]+(-[a-z]+)+-[1-9]\\d*:\\d{12}:certificate-authority\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^vpce-[0-9a-f]{8}([0-9a-f]{9})?$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:pca-connector-scep:[a-z]+(-[a-z]+)+-[1-9]\\d*:\\d{12}:connector\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\\/challenge\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2}==|[A-Za-z0-9_-]{3}=)?$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]{2,15}-[a-zA-Z0-9]{2,15}-[a-zA-Z0-9]{2,15}-[a-zA-Z0-9]{2,15}-[a-zA-Z0-9]{2,15}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const BadRequestException = AccessDeniedException;

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ResourceId: Schema_String,
    ResourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_String,
      ResourceType: Schema_String,
      ServiceCode: Schema_String,
      QuotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreateConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectorArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(200),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type CreateConnectorResponseContent =
  typeof CreateConnectorResponseContent.Type;

export const DeleteChallengeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChallengeArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(200),
      schemaPattern_5,
    ),
  }),
);

export type DeleteChallengeRequest = typeof DeleteChallengeRequest.Type;

export const DeleteConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
  }),
);

export type DeleteConnectorRequest = typeof DeleteConnectorRequest.Type;

export const GetChallengeMetadataRequest = DeleteChallengeRequest;

export type GetChallengeMetadataRequest =
  typeof GetChallengeMetadataRequest.Type;

export const GetChallengePasswordRequest = DeleteChallengeRequest;

export type GetChallengePasswordRequest =
  typeof GetChallengePasswordRequest.Type;

export const GetChallengePasswordResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Password: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }),
  );

export type GetChallengePasswordResponseContent =
  typeof GetChallengePasswordResponseContent.Type;

export const GetConnectorRequest = DeleteConnectorRequest;

export type GetConnectorRequest = typeof GetConnectorRequest.Type;

export const ListChallengeMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_6,
          ),
        ),
      ),
      ConnectorArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(200),
        schemaPattern,
      ),
    }),
);

export type ListChallengeMetadataRequest =
  typeof ListChallengeMetadataRequest.Type;

export const ListConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type ListConnectorsRequest = typeof ListConnectorsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const Challenge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(200),
          schemaPattern_5,
        ),
      ),
    ),
    ConnectorArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(200),
          schemaPattern,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Password: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "Challenge" }),
);

export type Challenge = typeof Challenge.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ChallengeMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(200),
          schemaPattern_5,
        ),
      ),
    ),
    ConnectorArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(200),
          schemaPattern,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ChallengeMetadata" }),
);

export type ChallengeMetadata = typeof ChallengeMetadata.Type;

export const ChallengeMetadataSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(200),
          schemaPattern_5,
        ),
      ),
    ),
    ConnectorArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(200),
          schemaPattern,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ChallengeMetadataSummary" }),
);

export type ChallengeMetadataSummary = typeof ChallengeMetadataSummary.Type;

export const IntuneConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AzureApplicationId: Schema_String.check(
      Schema_isMinCodePoints(15),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
    Domain: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "IntuneConfiguration" }),
);

export type IntuneConfiguration = typeof IntuneConfiguration.Type;

export const ConnectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorType" }),
);

export type ConnectorType = typeof ConnectorType.Type;

export const OpenIdConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Issuer: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Subject: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Audience: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "OpenIdConfiguration" }),
);

export type OpenIdConfiguration = typeof OpenIdConfiguration.Type;

export const ConnectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorStatus" }),
);

export type ConnectorStatus = typeof ConnectorStatus.Type;

export const ConnectorStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorStatusReason" }),
);

export type ConnectorStatusReason = typeof ConnectorStatusReason.Type;

export const CreateChallengeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateChallengeRequest = typeof CreateChallengeRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateChallengeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Challenge: Schema_optionalKey(optionalRestJsonMember(Challenge)),
    }),
);

export type CreateChallengeResponseContent =
  typeof CreateChallengeResponseContent.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const GetChallengeMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChallengeMetadata: Schema_optionalKey(
        optionalRestJsonMember(ChallengeMetadata),
      ),
    }),
  );

export type GetChallengeMetadataResponseContent =
  typeof GetChallengeMetadataResponseContent.Type;

export const ListChallengeMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Challenges: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChallengeMetadataSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListChallengeMetadataResponseContent =
  typeof ListChallengeMetadataResponseContent.Type;

export const MobileDeviceManagement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Intune: IntuneConfiguration,
      }).annotate({ title: "Intune" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MobileDeviceManagement" }),
);

export type MobileDeviceManagement = typeof MobileDeviceManagement.Type;

export const CreateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateAuthorityArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(200),
      schemaPattern_3,
    ),
    MobileDeviceManagement: Schema_optionalKey(
      optionalRestJsonMember(MobileDeviceManagement),
    ),
    VpcEndpointId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(13),
          Schema_isMaxCodePoints(22),
          schemaPattern_4,
        ),
      ),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateConnectorRequest = typeof CreateConnectorRequest.Type;

export const Connector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(200),
          schemaPattern,
        ),
      ),
    ),
    CertificateAuthorityArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(200),
          schemaPattern_3,
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ConnectorType)),
    MobileDeviceManagement: Schema_optionalKey(
      optionalRestJsonMember(MobileDeviceManagement),
    ),
    OpenIdConfiguration: Schema_optionalKey(
      optionalRestJsonMember(OpenIdConfiguration),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ConnectorStatus)),
    StatusReason: Schema_optionalKey(
      optionalRestJsonMember(ConnectorStatusReason),
    ),
    Endpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Connector" }),
);

export type Connector = typeof Connector.Type;

export const ConnectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(200),
          schemaPattern,
        ),
      ),
    ),
    CertificateAuthorityArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(200),
          schemaPattern_3,
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ConnectorType)),
    MobileDeviceManagement: Schema_optionalKey(
      optionalRestJsonMember(MobileDeviceManagement),
    ),
    OpenIdConfiguration: Schema_optionalKey(
      optionalRestJsonMember(OpenIdConfiguration),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ConnectorStatus)),
    StatusReason: Schema_optionalKey(
      optionalRestJsonMember(ConnectorStatusReason),
    ),
    Endpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ConnectorSummary" }),
);

export type ConnectorSummary = typeof ConnectorSummary.Type;

export const GetConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Connector: Schema_optionalKey(optionalRestJsonMember(Connector)),
    }),
);

export type GetConnectorResponseContent =
  typeof GetConnectorResponseContent.Type;

export const ListConnectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Connectors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectorSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type ListConnectorsResponseContent =
  typeof ListConnectorsResponseContent.Type;

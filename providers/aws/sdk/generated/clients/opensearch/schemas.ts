// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Json,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9\\-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9_]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_])*[\\\\a-zA-Z0-9_@#%*+=:?./!\\s-]*$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:[a-z]+:[a-z0-9\\-]+:[0-9]+:domain\\/[a-z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([FG][0-9]+)$|^(pkg-[a-f0-9]+)$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{3,30}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9-]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^Elasticsearch_[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      '^(?!\\.\\.?$)[^_ ,:"+/*\\\\|?#><A-Z-][^ ,:"+/*\\\\|?#><A-Z]*$',
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z0-9][a-z0-9._-]*|\\.[a-z0-9_-][a-z0-9._-]*|\\.\\.[a-z0-9._-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws[a-z-]*:iam::\\d{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9\\-_]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^aos-[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^((\\d+)|(NotAvailable))$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\s\\S]*)$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*\\..*\\.search$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$|^GLOBAL$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):iam::[0-9]+:role\\/",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\\\-]*:[a-z]+:[a-z0-9\\\\-]*:[0-9]*:[a-z0-9\\\\-]+\\/[a-z0-9\\\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:es:[a-z0-9-]+:[0-9]{12}:domain\\/[a-z][a-z0-9-]{2,27}\\/ingestion-job\\/[a-z0-9]{20,64}$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:es:[a-z0-9-]+:[0-9]{12}:domain\\/[a-z][a-z0-9-]{2,27}\\/ingestion-stream\\/[a-z0-9]{20,64}$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-\\.]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?!.*\\/\\.{2,})(?!.*\\.\\.)[a-zA-Z0-9_.-]+(?:\\/[a-zA-Z0-9_.-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]+$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-z][a-z0-9\\-]+|\\d{12})$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z*\\._\\\\\\/?-]+$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:iam::\\d{12}:role(\\/service-role)?\\/[A-Za-z0-9+=,.@\\-_]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:aps:[a-z0-9-]+:[0-9]{12}:workspace\\/ws-[a-z0-9-]*$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^$|^https:\\/\\/(?!(?:10|127|169\\.254|192\\.168|172\\.(?:1[6-9]|2[0-9]|3[01]))\\.)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\\.[a-zA-Z]{2,}(?::[0-9]{1,5})?(?:\\/[a-zA-Z0-9\\-._~%!$&'()*+,;=:'@]*(?:\\/[a-zA-Z0-9\\-._~%!$&'()*+,;=:'@]*)*)?(?:\\?[a-zA-Z0-9\\-._~%!$&'()*+,;=:'/@?]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(null|[A-Za-z][A-Za-z0-9_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\\\-]*:[a-z]+:[a-z0-9\\\\-]*:[0-9]*:[a-z0-9\\\\-]+\\/[a-z0-9\\\\-]+\\/[a-z0-9\\\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^d-[0-9a-f]{10}$|^[0-9a-f]{8}\\\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\\\b[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z0-9\\-]+:s3:::[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]|[a-z0-9][a-z0-9.-]{1,61}[a-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws[a-z-]*:sqs:[a-z0-9-]+:\\d{12}:.+$", "u"),
  ),
);

export const AcceptInboundConnectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectionId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(256),
        schemaPattern,
      ),
    }),
);

export type AcceptInboundConnectionRequest =
  typeof AcceptInboundConnectionRequest.Type;

export const DisabledOperationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DisabledOperationException = typeof DisabledOperationException.Type;

export const LimitExceededException = DisabledOperationException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceNotFoundException = DisabledOperationException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const AddDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type AddDataSourceResponseContent =
  typeof AddDataSourceResponseContent.Type;

export const BaseException = DisabledOperationException;

export type BaseException = typeof BaseException.Type;

export const DependencyFailureException = DisabledOperationException;

export type DependencyFailureException = typeof DependencyFailureException.Type;

export const InternalException = DisabledOperationException;

export type InternalException = typeof InternalException.Type;

export const ValidationException = DisabledOperationException;

export type ValidationException = typeof ValidationException.Type;

export const AddDirectQueryDataSourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataSourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AddDirectQueryDataSourceResponseContent =
  typeof AddDirectQueryDataSourceResponseContent.Type;

export const AddReplicationPeerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    PeerDomainArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_5,
    ),
    DryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type AddReplicationPeerRequest = typeof AddReplicationPeerRequest.Type;

export const ResourceAlreadyExistsException = DisabledOperationException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const AccessDeniedException = DisabledOperationException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = DisabledOperationException;

export type ConflictException = typeof ConflictException.Type;

export const CancelDomainConfigChangeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      DryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type CancelDomainConfigChangeRequest =
  typeof CancelDomainConfigChangeRequest.Type;

export const CancelIngestionJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    IngestionJobId: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
  }),
);

export type CancelIngestionJobRequest = typeof CancelIngestionJobRequest.Type;

export const ThrottlingException = DisabledOperationException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const CancelServiceSoftwareUpdateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
    }),
  );

export type CancelServiceSoftwareUpdateRequest =
  typeof CancelServiceSoftwareUpdateRequest.Type;

export const CompareDomainConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceDomainArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_5,
      ),
      TargetDomainArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_5,
      ),
      Categories: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ).check(isMinLength(1), isMaxLength(20)),
    }),
  );

export type CompareDomainConfigurationRequest =
  typeof CompareDomainConfigurationRequest.Type;

export const InvalidTypeException = DisabledOperationException;

export type InvalidTypeException = typeof InvalidTypeException.Type;

export const CreateIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    IndexName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_14,
    ),
    IndexSchema: Json.annotate({ expected: "JSON value" }),
  }),
);

export type CreateIndexRequest = typeof CreateIndexRequest.Type;

export const ServiceQuotaExceededException = DisabledOperationException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_7),
  }),
);

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DeleteDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    Name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(80),
      schemaPattern_2,
    ),
  }),
);

export type DeleteDataSourceRequest = typeof DeleteDataSourceRequest.Type;

export const DeleteDataSourceResponseContent = AddDataSourceResponseContent;

export type DeleteDataSourceResponseContent =
  typeof DeleteDataSourceResponseContent.Type;

export const DeleteDirectQueryDataSourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataSourceName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(80),
        schemaPattern_2,
      ),
    }),
  );

export type DeleteDirectQueryDataSourceRequest =
  typeof DeleteDirectQueryDataSourceRequest.Type;

export const DeleteDomainRequest = CancelServiceSoftwareUpdateRequest;

export type DeleteDomainRequest = typeof DeleteDomainRequest.Type;

export const DeleteInboundConnectionRequest = AcceptInboundConnectionRequest;

export type DeleteInboundConnectionRequest =
  typeof DeleteInboundConnectionRequest.Type;

export const DeleteIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    IndexName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_14,
    ),
  }),
);

export type DeleteIndexRequest = typeof DeleteIndexRequest.Type;

export const DeleteIngestionStreamRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      IngestionStreamId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
    }),
);

export type DeleteIngestionStreamRequest =
  typeof DeleteIngestionStreamRequest.Type;

export const DeleteOutboundConnectionRequest = AcceptInboundConnectionRequest;

export type DeleteOutboundConnectionRequest =
  typeof DeleteOutboundConnectionRequest.Type;

export const DeletePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageID: Schema_String.check(schemaPattern_6),
  }),
);

export type DeletePackageRequest = typeof DeletePackageRequest.Type;

export const DeleteVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcEndpointId: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(256),
      schemaPattern_18,
    ),
  }),
);

export type DeleteVpcEndpointRequest = typeof DeleteVpcEndpointRequest.Type;

export const DeregisterCapabilityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      applicationId: Schema_String.check(schemaPattern_7),
      capabilityName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(30),
        schemaPattern_19,
      ),
    }),
);

export type DeregisterCapabilityRequest =
  typeof DeregisterCapabilityRequest.Type;

export const DescribeDataSourceAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_7),
      dataSourceArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_4,
      ),
    }),
  );

export type DescribeDataSourceAttachmentRequest =
  typeof DescribeDataSourceAttachmentRequest.Type;

export const DescribeDomainRequest = CancelServiceSoftwareUpdateRequest;

export type DescribeDomainRequest = typeof DescribeDomainRequest.Type;

export const DescribeDomainAutoTunesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeDomainAutoTunesRequest =
  typeof DescribeDomainAutoTunesRequest.Type;

export const DescribeDomainChangeProgressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      ChangeId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_9,
          ),
        ),
      ),
    }),
  );

export type DescribeDomainChangeProgressRequest =
  typeof DescribeDomainChangeProgressRequest.Type;

export const DescribeDomainConfigRequest = CancelServiceSoftwareUpdateRequest;

export type DescribeDomainConfigRequest =
  typeof DescribeDomainConfigRequest.Type;

export const DescribeDomainHealthRequest = CancelServiceSoftwareUpdateRequest;

export type DescribeDomainHealthRequest =
  typeof DescribeDomainHealthRequest.Type;

export const DescribeDomainNodesRequest = CancelServiceSoftwareUpdateRequest;

export type DescribeDomainNodesRequest = typeof DescribeDomainNodesRequest.Type;

export const DescribeDomainReplicationRequest =
  CancelServiceSoftwareUpdateRequest;

export type DescribeDomainReplicationRequest =
  typeof DescribeDomainReplicationRequest.Type;

export const DescribeDomainsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainNames: Schema_Array(
      Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
    ),
  }),
);

export type DescribeDomainsRequest = typeof DescribeDomainsRequest.Type;

export const DescribeDryRunProgressRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      DryRunId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_9,
          ),
        ),
      ),
      LoadDryRunConfig: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type DescribeDryRunProgressRequest =
  typeof DescribeDryRunProgressRequest.Type;

export const InvalidPaginationTokenException = DisabledOperationException;

export type InvalidPaginationTokenException =
  typeof InvalidPaginationTokenException.Type;

export const DescribeReservedInstanceOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedInstanceOfferingId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_9,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeReservedInstanceOfferingsRequest =
  typeof DescribeReservedInstanceOfferingsRequest.Type;

export const DescribeReservedInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedInstanceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_9,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeReservedInstancesRequest =
  typeof DescribeReservedInstancesRequest.Type;

export const DescribeVpcEndpointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpcEndpointIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(256),
          schemaPattern_18,
        ),
      ),
    }),
);

export type DescribeVpcEndpointsRequest =
  typeof DescribeVpcEndpointsRequest.Type;

export const DetachDataSourceRequest = DescribeDataSourceAttachmentRequest;

export type DetachDataSourceRequest = typeof DetachDataSourceRequest.Type;

export const DetachDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      dataSourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type DetachDataSourceResponseContent =
  typeof DetachDataSourceResponseContent.Type;

export const DissociatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageID: Schema_String.check(schemaPattern_6),
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
  }),
);

export type DissociatePackageRequest = typeof DissociatePackageRequest.Type;

export const DissociatePackagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageList: Schema_Array(Schema_String.check(schemaPattern_6)),
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
  }),
);

export type DissociatePackagesRequest = typeof DissociatePackagesRequest.Type;

export const FailoverReplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    PeerDomainArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_5,
    ),
    AllowDataLoss: Schema_Boolean,
  }),
);

export type FailoverReplicationRequest = typeof FailoverReplicationRequest.Type;

export const GetApplicationRequest = DeleteApplicationRequest;

export type GetApplicationRequest = typeof GetApplicationRequest.Type;

export const GetCapabilityRequest = DeregisterCapabilityRequest;

export type GetCapabilityRequest = typeof GetCapabilityRequest.Type;

export const GetCompatibleVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(28),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type GetCompatibleVersionsRequest =
  typeof GetCompatibleVersionsRequest.Type;

export const GetDataSourceRequest = DeleteDataSourceRequest;

export type GetDataSourceRequest = typeof GetDataSourceRequest.Type;

export const GetDefaultApplicationSettingRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type GetDefaultApplicationSettingRequest =
  typeof GetDefaultApplicationSettingRequest.Type;

export const GetDefaultApplicationSettingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      applicationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type GetDefaultApplicationSettingResponseContent =
  typeof GetDefaultApplicationSettingResponseContent.Type;

export const GetDirectQueryDataSourceRequest =
  DeleteDirectQueryDataSourceRequest;

export type GetDirectQueryDataSourceRequest =
  typeof GetDirectQueryDataSourceRequest.Type;

export const GetDomainMaintenanceStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      MaintenanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_21,
      ),
    }),
  );

export type GetDomainMaintenanceStatusRequest =
  typeof GetDomainMaintenanceStatusRequest.Type;

export const GetIndexRequest = DeleteIndexRequest;

export type GetIndexRequest = typeof GetIndexRequest.Type;

export const GetIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IndexSchema: Json.annotate({ expected: "JSON value" }),
  }),
);

export type GetIndexResponseContent = typeof GetIndexResponseContent.Type;

export const GetIngestionJobRequest = CancelIngestionJobRequest;

export type GetIngestionJobRequest = typeof GetIngestionJobRequest.Type;

export const GetIngestionStreamRequest = DeleteIngestionStreamRequest;

export type GetIngestionStreamRequest = typeof GetIngestionStreamRequest.Type;

export const GetMigrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    migrationId: Schema_String,
  }),
);

export type GetMigrationRequest = typeof GetMigrationRequest.Type;

export const GetPackageVersionHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PackageID: Schema_String.check(schemaPattern_6),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetPackageVersionHistoryRequest =
  typeof GetPackageVersionHistoryRequest.Type;

export const GetUpgradeHistoryRequest = DescribeDomainAutoTunesRequest;

export type GetUpgradeHistoryRequest = typeof GetUpgradeHistoryRequest.Type;

export const GetUpgradeStatusRequest = CancelServiceSoftwareUpdateRequest;

export type GetUpgradeStatusRequest = typeof GetUpgradeStatusRequest.Type;

export const ListDataSourceAttachmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_7),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type ListDataSourceAttachmentsRequest =
  typeof ListDataSourceAttachmentsRequest.Type;

export const ListDataSourcesRequest = CancelServiceSoftwareUpdateRequest;

export type ListDataSourcesRequest = typeof ListDataSourcesRequest.Type;

export const ListDirectQueryDataSourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDirectQueryDataSourcesRequest =
  typeof ListDirectQueryDataSourcesRequest.Type;

export const ListDomainsForPackageRequest = GetPackageVersionHistoryRequest;

export type ListDomainsForPackageRequest =
  typeof ListDomainsForPackageRequest.Type;

export const ListIngestionJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListIngestionJobsRequest = typeof ListIngestionJobsRequest.Type;

export const ListIngestionStreamsRequest = ListIngestionJobsRequest;

export type ListIngestionStreamsRequest =
  typeof ListIngestionStreamsRequest.Type;

export const ListInstanceTypeDetailsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EngineVersion: Schema_String.check(
        isMinCodePoints(14),
        isMaxCodePoints(18),
        schemaPattern_13,
      ),
      DomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(28),
            schemaPattern,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RetrieveAZs: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      InstanceType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(40),
            schemaPattern_22,
          ),
        ),
      ),
    }),
);

export type ListInstanceTypeDetailsRequest =
  typeof ListInstanceTypeDetailsRequest.Type;

export const ListMigrationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationId: Schema_String.check(schemaPattern_7),
    status: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMigrationsRequest = typeof ListMigrationsRequest.Type;

export const ListPackagesForDomainRequest = DescribeDomainAutoTunesRequest;

export type ListPackagesForDomainRequest =
  typeof ListPackagesForDomainRequest.Type;

export const ListScheduledActionsRequest = DescribeDomainAutoTunesRequest;

export type ListScheduledActionsRequest =
  typeof ListScheduledActionsRequest.Type;

export const ListTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
  }),
);

export type ListTagsRequest = typeof ListTagsRequest.Type;

export const ListVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListVersionsRequest = typeof ListVersionsRequest.Type;

export const ListVersionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Versions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(14),
              isMaxCodePoints(18),
              schemaPattern_13,
            ),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListVersionsResponseContent =
  typeof ListVersionsResponseContent.Type;

export const ListVpcEndpointAccessRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListVpcEndpointAccessRequest =
  typeof ListVpcEndpointAccessRequest.Type;

export const ListVpcEndpointsRequest = ListDirectQueryDataSourcesRequest;

export type ListVpcEndpointsRequest = typeof ListVpcEndpointsRequest.Type;

export const ListVpcEndpointsForDomainRequest = ListVpcEndpointAccessRequest;

export type ListVpcEndpointsForDomainRequest =
  typeof ListVpcEndpointsForDomainRequest.Type;

export const PurchaseReservedInstanceOfferingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedInstanceOfferingId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_9,
      ),
      ReservationName: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      InstanceCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type PurchaseReservedInstanceOfferingRequest =
  typeof PurchaseReservedInstanceOfferingRequest.Type;

export const PurchaseReservedInstanceOfferingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedInstanceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_9,
          ),
        ),
      ),
      ReservationName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type PurchaseReservedInstanceOfferingResponseContent =
  typeof PurchaseReservedInstanceOfferingResponseContent.Type;

export const PutDefaultApplicationSettingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      applicationArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      setAsDefault: Schema_Boolean,
    }),
  );

export type PutDefaultApplicationSettingRequest =
  typeof PutDefaultApplicationSettingRequest.Type;

export const PutDefaultApplicationSettingResponseContent =
  GetDefaultApplicationSettingResponseContent;

export type PutDefaultApplicationSettingResponseContent =
  typeof PutDefaultApplicationSettingResponseContent.Type;

export const RejectInboundConnectionRequest = AcceptInboundConnectionRequest;

export type RejectInboundConnectionRequest =
  typeof RejectInboundConnectionRequest.Type;

export const RemoveReplicationPeerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      PeerDomainArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_5,
      ),
    }),
);

export type RemoveReplicationPeerRequest =
  typeof RemoveReplicationPeerRequest.Type;

export const RemoveTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type RemoveTagsRequest = typeof RemoveTagsRequest.Type;

export const RollbackServiceSoftwareUpdateRequest =
  CancelServiceSoftwareUpdateRequest;

export type RollbackServiceSoftwareUpdateRequest =
  typeof RollbackServiceSoftwareUpdateRequest.Type;

export const StartDomainMaintenanceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaintenanceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_21,
          ),
        ),
      ),
    }),
  );

export type StartDomainMaintenanceResponseContent =
  typeof StartDomainMaintenanceResponseContent.Type;

export const StartMigrationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      migrationId: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type StartMigrationResponseContent =
  typeof StartMigrationResponseContent.Type;

export const SwitchoverReplicationRequest = RemoveReplicationPeerRequest;

export type SwitchoverReplicationRequest =
  typeof SwitchoverReplicationRequest.Type;

export const UpdateDataSourceResponseContent = AddDataSourceResponseContent;

export type UpdateDataSourceResponseContent =
  typeof UpdateDataSourceResponseContent.Type;

export const UpdateDirectQueryDataSourceResponseContent =
  AddDirectQueryDataSourceResponseContent;

export type UpdateDirectQueryDataSourceResponseContent =
  typeof UpdateDirectQueryDataSourceResponseContent.Type;

export const UpdateIndexRequest = CreateIndexRequest;

export type UpdateIndexRequest = typeof UpdateIndexRequest.Type;

export const SlotNotAvailableException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SlotSuggestions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SlotNotAvailableException = typeof SlotNotAvailableException.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    Value: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationStatus" }),
);

export type ReplicationStatus = typeof ReplicationStatus.Type;

export const WorkspaceConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String,
      workspaceType: Schema_String,
    }).annotate({ identifier: "WorkspaceConfigurationInput" }),
);

export type WorkspaceConfigurationInput =
  typeof WorkspaceConfigurationInput.Type;

export const DataSourceAttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceAttachmentStatus" }),
);

export type DataSourceAttachmentStatus = typeof DataSourceAttachmentStatus.Type;

export const AWSServicePrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AWSServicePrincipal" }),
);

export type AWSServicePrincipal = typeof AWSServicePrincipal.Type;

export const ServiceOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SupportedRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(30),
            schemaPattern,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ServiceOptions" }),
);

export type ServiceOptions = typeof ServiceOptions.Type;

export const CancelledChangeProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PropertyName: optionalKey(optionalRestJsonMember(Schema_String)),
    CancelledValue: optionalKey(optionalRestJsonMember(Schema_String)),
    ActiveValue: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CancelledChangeProperty" }),
);

export type CancelledChangeProperty = typeof CancelledChangeProperty.Type;

export const IngestionJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionJobStatus" }),
);

export type IngestionJobStatus = typeof IngestionJobStatus.Type;

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataSourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    dataSourceDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    iamRoleForDataSourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_24,
        ),
      ),
    ),
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = typeof DataSource.Type;

export const IamIdentityCenterOptionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      iamIdentityCenterInstanceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      iamRoleForIdentityCenterApplicationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_24,
          ),
        ),
      ),
    }).annotate({ identifier: "IamIdentityCenterOptionsInput" }),
);

export type IamIdentityCenterOptionsInput =
  typeof IamIdentityCenterOptionsInput.Type;

export const IamIdentityCenterOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    iamIdentityCenterInstanceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    iamRoleForIdentityCenterApplicationArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_24,
        ),
      ),
    ),
    iamIdentityCenterApplicationArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "IamIdentityCenterOptions" }),
);

export type IamIdentityCenterOptions = typeof IamIdentityCenterOptions.Type;

export const IPAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IPAddressType" }),
);

export type IPAddressType = typeof IPAddressType.Type;

export const SnapshotOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutomatedSnapshotStartHour: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SnapshotOptions" }),
);

export type SnapshotOptions = typeof SnapshotOptions.Type;

export const VPCOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetIds: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    SecurityGroupIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    EgressEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VPCOptions" }),
);

export type VPCOptions = typeof VPCOptions.Type;

export const CognitoOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    UserPoolId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(55),
          schemaPattern_25,
        ),
      ),
    ),
    IdentityPoolId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(55),
          schemaPattern_26,
        ),
      ),
    ),
    RoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_24,
        ),
      ),
    ),
  }).annotate({ identifier: "CognitoOptions" }),
);

export type CognitoOptions = typeof CognitoOptions.Type;

export const NodeToNodeEncryptionOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "NodeToNodeEncryptionOptions" }),
);

export type NodeToNodeEncryptionOptions =
  typeof NodeToNodeEncryptionOptions.Type;

export const AdvancedOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "AdvancedOptions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdvancedOptions = typeof AdvancedOptions.Type;

export const SoftwareUpdateOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoSoftwareUpdateEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    UseLatestServiceSoftwareForBlueGreen: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "SoftwareUpdateOptions" }),
);

export type SoftwareUpdateOptions = typeof SoftwareUpdateOptions.Type;

export const AutomatedSnapshotPauseRequestOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: Schema_Boolean,
      StartTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "AutomatedSnapshotPauseRequestOptions" }),
  );

export type AutomatedSnapshotPauseRequestOptions =
  typeof AutomatedSnapshotPauseRequestOptions.Type;

export const DomainUseCase = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainUseCase" }),
);

export type DomainUseCase = typeof DomainUseCase.Type;

export const EngineMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EngineMode" }),
);

export type EngineMode = typeof EngineMode.Type;

export const IndexStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IndexStatus" }),
);

export type IndexStatus = typeof IndexStatus.Type;

export const ConnectionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionMode" }),
);

export type ConnectionMode = typeof ConnectionMode.Type;

export const PackageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageType" }),
);

export type PackageType = typeof PackageType.Type;

export const PackageSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3BucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    S3Key: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "PackageSource" }),
);

export type PackageSource = typeof PackageSource.Type;

export const PackageVendingOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VendingEnabled: Schema_Boolean,
  }).annotate({ identifier: "PackageVendingOptions" }),
);

export type PackageVendingOptions = typeof PackageVendingOptions.Type;

export const PackageEncryptionOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KmsKeyIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_4,
        ),
      ),
    ),
    EncryptionEnabled: Schema_Boolean,
  }).annotate({ identifier: "PackageEncryptionOptions" }),
);

export type PackageEncryptionOptions = typeof PackageEncryptionOptions.Type;

export const IngestionStreamStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionStreamStatus" }),
);

export type IngestionStreamStatus = typeof IngestionStreamStatus.Type;

export const CapabilityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapabilityStatus" }),
);

export type CapabilityStatus = typeof CapabilityStatus.Type;

export const DomainState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainState" }),
);

export type DomainState = typeof DomainState.Type;

export const MasterNodeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MasterNodeStatus" }),
);

export type MasterNodeStatus = typeof MasterNodeStatus.Type;

export const DomainHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainHealth" }),
);

export type DomainHealth = typeof DomainHealth.Type;

export const ReplicationRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationRole" }),
);

export type ReplicationRole = typeof ReplicationRole.Type;

export const DryRunResults = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeploymentType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(128)),
      ),
    ),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "DryRunResults" }),
);

export type DryRunResults = typeof DryRunResults.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_33,
        ),
      ),
    ),
    Values: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_33,
          ),
        ).check(isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const OpenSearchPartitionInstanceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "OpenSearchPartitionInstanceType" }),
);

export type OpenSearchPartitionInstanceType =
  typeof OpenSearchPartitionInstanceType.Type;

export const ApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationStatus" }),
);

export type ApplicationStatus = typeof ApplicationStatus.Type;

export const CompatibleVersionsMap = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(14),
          isMaxCodePoints(18),
          schemaPattern_13,
        ),
      ),
    ),
    TargetVersions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(14),
            isMaxCodePoints(18),
            schemaPattern_13,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "CompatibleVersionsMap" }),
);

export type CompatibleVersionsMap = typeof CompatibleVersionsMap.Type;

export const DataSourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceStatus" }),
);

export type DataSourceStatus = typeof DataSourceStatus.Type;

export const MaintenanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MaintenanceStatus" }),
);

export type MaintenanceStatus = typeof MaintenanceStatus.Type;

export const MaintenanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MaintenanceType" }),
);

export type MaintenanceType = typeof MaintenanceType.Type;

export const MigrationSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    datasourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "MigrationSource" }),
);

export type MigrationSource = typeof MigrationSource.Type;

export const MigrationError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MigrationError" }),
);

export type MigrationError = typeof MigrationError.Type;

export const UpgradeStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpgradeStep" }),
);

export type UpgradeStep = typeof UpgradeStep.Type;

export const UpgradeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpgradeStatus" }),
);

export type UpgradeStatus = typeof UpgradeStatus.Type;

export const InsightFeedbackThumbs = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightFeedbackThumbs" }),
);

export type InsightFeedbackThumbs = typeof InsightFeedbackThumbs.Type;

export const InsightResponseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightResponseStatus" }),
);

export type InsightResponseStatus = typeof InsightResponseStatus.Type;

export const EngineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EngineType" }),
);

export type EngineType = typeof EngineType.Type;

export const InsightTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    From: Schema_Number.check(Schema_isFinite()),
    To: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "InsightTimeRange" }),
);

export type InsightTimeRange = typeof InsightTimeRange.Type;

export const InsightSortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightSortOrder" }),
);

export type InsightSortOrder = typeof InsightSortOrder.Type;

export const RollbackServiceSoftwareOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CurrentVersion: optionalKey(optionalRestJsonMember(Schema_String)),
      NewVersion: optionalKey(optionalRestJsonMember(Schema_String)),
      RollbackAvailable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RollbackServiceSoftwareOptions" }),
);

export type RollbackServiceSoftwareOptions =
  typeof RollbackServiceSoftwareOptions.Type;

export const ScheduleAt = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScheduleAt" }),
);

export type ScheduleAt = typeof ScheduleAt.Type;

export const DryRunMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DryRunMode" }),
);

export type DryRunMode = typeof DryRunMode.Type;

export const PackageScopeOperationEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageScopeOperationEnum" }),
);

export type PackageScopeOperationEnum = typeof PackageScopeOperationEnum.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof ActionType.Type;

export const S3GlueDataCatalog = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_24,
        ),
      ),
    ),
  }).annotate({ identifier: "S3GlueDataCatalog" }),
);

export type S3GlueDataCatalog = typeof S3GlueDataCatalog.Type;

export const CloudWatchDirectQueryDataSource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RoleArn: Schema_String.check(
        isMinCodePoints(32),
        isMaxCodePoints(200),
        schemaPattern_36,
      ),
    }).annotate({ identifier: "CloudWatchDirectQueryDataSource" }),
);

export type CloudWatchDirectQueryDataSource =
  typeof CloudWatchDirectQueryDataSource.Type;

export const SecurityLakeDirectQueryDataSource =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RoleArn: Schema_String.check(
        isMinCodePoints(32),
        isMaxCodePoints(200),
        schemaPattern_36,
      ),
    }).annotate({ identifier: "SecurityLakeDirectQueryDataSource" }),
  );

export type SecurityLakeDirectQueryDataSource =
  typeof SecurityLakeDirectQueryDataSource.Type;

export const PrometheusDirectQueryDataSource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RoleArn: Schema_String.check(
        isMinCodePoints(32),
        isMaxCodePoints(200),
        schemaPattern_36,
      ),
      WorkspaceArn: Schema_String.check(schemaPattern_37),
    }).annotate({ identifier: "PrometheusDirectQueryDataSource" }),
);

export type PrometheusDirectQueryDataSource =
  typeof PrometheusDirectQueryDataSource.Type;

export const KeyStoreAccessOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyAccessRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_24,
        ),
      ),
    ),
    KeyStoreAccessEnabled: Schema_Boolean,
  }).annotate({ identifier: "KeyStoreAccessOption" }),
);

export type KeyStoreAccessOption = typeof KeyStoreAccessOption.Type;

export const DomainPackageStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainPackageStatus" }),
);

export type DomainPackageStatus = typeof DomainPackageStatus.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorType: optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const PrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrincipalType" }),
);

export type PrincipalType = typeof PrincipalType.Type;

export const DeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentStatus" }),
);

export type DeploymentStatus = typeof DeploymentStatus.Type;

export const AppConfigType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppConfigType" }),
);

export type AppConfigType = typeof AppConfigType.Type;

export const ZoneAwarenessConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZoneCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ZoneAwarenessConfig" }),
);

export type ZoneAwarenessConfig = typeof ZoneAwarenessConfig.Type;

export const OpenSearchWarmPartitionInstanceType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "OpenSearchWarmPartitionInstanceType",
    }),
  );

export type OpenSearchWarmPartitionInstanceType =
  typeof OpenSearchWarmPartitionInstanceType.Type;

export const ColdStorageOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
  }).annotate({ identifier: "ColdStorageOptions" }),
);

export type ColdStorageOptions = typeof ColdStorageOptions.Type;

export const VolumeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VolumeType" }),
);

export type VolumeType = typeof VolumeType.Type;

export const EncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionMode" }),
);

export type EncryptionMode = typeof EncryptionMode.Type;

export const LogPublishingOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudWatchLogsLogGroupArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "LogPublishingOption" }),
);

export type LogPublishingOption = typeof LogPublishingOption.Type;

export const TLSSecurityPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TLSSecurityPolicy" }),
);

export type TLSSecurityPolicy = typeof TLSSecurityPolicy.Type;

export const MasterUserOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MasterUserARN: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    MasterUserName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    MasterUserPassword: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(8),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "MasterUserOptions" }),
);

export type MasterUserOptions = typeof MasterUserOptions.Type;

export const JWTOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SubjectKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    RolesKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    JwksUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_38,
        ),
      ),
    ),
    PublicKey: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "JWTOptionsInput" }),
);

export type JWTOptionsInput = typeof JWTOptionsInput.Type;

export const IAMFederationOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SubjectKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_39,
        ),
      ),
    ),
    RolesKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_39,
        ),
      ),
    ),
  }).annotate({ identifier: "IAMFederationOptionsInput" }),
);

export type IAMFederationOptionsInput = typeof IAMFederationOptionsInput.Type;

export const SubjectKeyIdCOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubjectKeyIdCOption" }),
);

export type SubjectKeyIdCOption = typeof SubjectKeyIdCOption.Type;

export const RolesKeyIdCOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RolesKeyIdCOption" }),
);

export type RolesKeyIdCOption = typeof RolesKeyIdCOption.Type;

export const AutoTuneDesiredState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoTuneDesiredState" }),
);

export type AutoTuneDesiredState = typeof AutoTuneDesiredState.Type;

export const S3VectorsEngine = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "S3VectorsEngine" }),
);

export type S3VectorsEngine = typeof S3VectorsEngine.Type;

export const ServerlessVectorAcceleration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "ServerlessVectorAcceleration" }),
);

export type ServerlessVectorAcceleration =
  typeof ServerlessVectorAcceleration.Type;

export const DeploymentStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentStrategy" }),
);

export type DeploymentStrategy = typeof DeploymentStrategy.Type;

export const EndpointsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "EndpointsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EndpointsMap = typeof EndpointsMap.Type;

export const VPCDerivedInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VPCId: optionalKey(optionalRestJsonMember(Schema_String)),
    SubnetIds: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    AvailabilityZones: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    SecurityGroupIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    EgressEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VPCDerivedInfo" }),
);

export type VPCDerivedInfo = typeof VPCDerivedInfo.Type;

export const DomainProcessingStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainProcessingStatusType" }),
);

export type DomainProcessingStatusType = typeof DomainProcessingStatusType.Type;

export const IngestionJobS3Source = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(2048),
      schemaPattern_42,
    ),
    BucketOwnerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_43,
        ),
      ),
    ),
    KeyPrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "IngestionJobS3Source" }),
);

export type IngestionJobS3Source = typeof IngestionJobS3Source.Type;

export const IngestionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionState" }),
);

export type IngestionState = typeof IngestionState.Type;

export const AWSDomainInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OwnerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_8,
        ),
      ),
    ),
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    Region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(30),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "AWSDomainInformation" }),
);

export type AWSDomainInformation = typeof AWSDomainInformation.Type;

export const OutboundConnectionStatusCode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "OutboundConnectionStatusCode" }),
);

export type OutboundConnectionStatusCode =
  typeof OutboundConnectionStatusCode.Type;

export const RequirementLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RequirementLevel" }),
);

export type RequirementLevel = typeof RequirementLevel.Type;

export const PackageStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageStatus" }),
);

export type PackageStatus = typeof PackageStatus.Type;

export const PluginProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    Version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    ClassName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    UncompressedSizeInBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "PluginProperties" }),
);

export type PluginProperties = typeof PluginProperties.Type;

export const VpcEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VpcEndpointStatus" }),
);

export type VpcEndpointStatus = typeof VpcEndpointStatus.Type;

export const AutoTuneType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoTuneType" }),
);

export type AutoTuneType = typeof AutoTuneType.Type;

export const OverallChangeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OverallChangeStatus" }),
);

export type OverallChangeStatus = typeof OverallChangeStatus.Type;

export const ChangeProgressStage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    LastUpdated: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ChangeProgressStage" }),
);

export type ChangeProgressStage = typeof ChangeProgressStage.Type;

export const ConfigChangeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigChangeStatus" }),
);

export type ConfigChangeStatus = typeof ConfigChangeStatus.Type;

export const InitiatedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InitiatedBy" }),
);

export type InitiatedBy = typeof InitiatedBy.Type;

export const NodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodeType" }),
);

export type NodeType = typeof NodeType.Type;

export const NodeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodeStatus" }),
);

export type NodeStatus = typeof NodeStatus.Type;

export const InsightEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightEntityType" }),
);

export type InsightEntityType = typeof InsightEntityType.Type;

export const InsightFieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightFieldType" }),
);

export type InsightFieldType = typeof InsightFieldType.Type;

export const DescribePackagesFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DescribePackagesFilterName" }),
);

export type DescribePackagesFilterName = typeof DescribePackagesFilterName.Type;

export const ReservedInstancePaymentOption = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ReservedInstancePaymentOption" }),
);

export type ReservedInstancePaymentOption =
  typeof ReservedInstancePaymentOption.Type;

export const RecurringCharge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecurringChargeAmount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RecurringChargeFrequency: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "RecurringCharge" }),
);

export type RecurringCharge = typeof RecurringCharge.Type;

export const VpcEndpointErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VpcEndpointErrorCode" }),
);

export type VpcEndpointErrorCode = typeof VpcEndpointErrorCode.Type;

export const AIConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AIConfig" }),
);

export type AIConfig = typeof AIConfig.Type;

export const CapabilityFailureReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapabilityFailureReason" }),
);

export type CapabilityFailureReason = typeof CapabilityFailureReason.Type;

export const InsightFeedbackEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightFeedbackEntityType" }),
);

export type InsightFeedbackEntityType = typeof InsightFeedbackEntityType.Type;

export const InsightType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightType" }),
);

export type InsightType = typeof InsightType.Type;

export const InsightPriorityLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightPriorityLevel" }),
);

export type InsightPriorityLevel = typeof InsightPriorityLevel.Type;

export const InsightStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightStatus" }),
);

export type InsightStatus = typeof InsightStatus.Type;

export const ActionSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionSeverity" }),
);

export type ActionSeverity = typeof ActionSeverity.Type;

export const ScheduledBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScheduledBy" }),
);

export type ScheduledBy = typeof ScheduledBy.Type;

export const ActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionStatus" }),
);

export type ActionStatus = typeof ActionStatus.Type;

export const MigrationWorkspace = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workspaceId: optionalKey(optionalRestJsonMember(Schema_String)),
    createWorkspace: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MigrationWorkspace" }),
);

export type MigrationWorkspace = typeof MigrationWorkspace.Type;

export const TrafficStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrafficStrategy" }),
);

export type TrafficStrategy = typeof TrafficStrategy.Type;

export const CutoverTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CutoverTarget" }),
);

export type CutoverTarget = typeof CutoverTarget.Type;

export const RetentionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RetentionAction" }),
);

export type RetentionAction = typeof RetentionAction.Type;

export const CutoverStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CutoverStatus" }),
);

export type CutoverStatus = typeof CutoverStatus.Type;

export const TrafficPercents = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrimaryReadTrafficPercent: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    CloneReadTrafficPercent: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "TrafficPercents" }),
);

export type TrafficPercents = typeof TrafficPercents.Type;

export const TrafficSplitStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrafficSplitStatus" }),
);

export type TrafficSplitStatus = typeof TrafficSplitStatus.Type;

export const RollbackOnDisable = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RollbackOnDisable" }),
);

export type RollbackOnDisable = typeof RollbackOnDisable.Type;

export const DeploymentStrategyOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentStrategyOverride" }),
);

export type DeploymentStrategyOverride = typeof DeploymentStrategyOverride.Type;

export const InboundConnectionStatusCode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "InboundConnectionStatusCode" }),
);

export type InboundConnectionStatusCode =
  typeof InboundConnectionStatusCode.Type;

export const DiffStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiffStatus" }),
);

export type DiffStatus = typeof DiffStatus.Type;

export const NodeOptionsNodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodeOptionsNodeType" }),
);

export type NodeOptionsNodeType = typeof NodeOptionsNodeType.Type;

export const SAMLIdp = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetadataContent: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1048576),
    ),
    EntityId: Schema_String.check(isMinCodePoints(8), isMaxCodePoints(512)),
  }).annotate({ identifier: "SAMLIdp" }),
);

export type SAMLIdp = typeof SAMLIdp.Type;

export const WindowStartTime = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Hours: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    Minutes: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(59).annotate({
        expected: "a value less than or equal to 59",
      }),
    ),
  }).annotate({ identifier: "WindowStartTime" }),
);

export type WindowStartTime = typeof WindowStartTime.Type;

export const NaturalLanguageQueryGenerationDesiredState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "NaturalLanguageQueryGenerationDesiredState",
    }),
  );

export type NaturalLanguageQueryGenerationDesiredState =
  typeof NaturalLanguageQueryGenerationDesiredState.Type;

export const JWTOptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SubjectKey: optionalKey(optionalRestJsonMember(Schema_String)),
    RolesKey: optionalKey(optionalRestJsonMember(Schema_String)),
    JwksUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_38,
        ),
      ),
    ),
    PublicKey: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "JWTOptionsOutput" }),
);

export type JWTOptionsOutput = typeof JWTOptionsOutput.Type;

export const IAMFederationOptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SubjectKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_39,
        ),
      ),
    ),
    RolesKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_39,
        ),
      ),
    ),
  }).annotate({ identifier: "IAMFederationOptionsOutput" }),
);

export type IAMFederationOptionsOutput = typeof IAMFederationOptionsOutput.Type;

export const AutoTuneState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoTuneState" }),
);

export type AutoTuneState = typeof AutoTuneState.Type;

export const PropertyValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PropertyValueType" }),
);

export type PropertyValueType = typeof PropertyValueType.Type;

export const PauseState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PauseState" }),
);

export type PauseState = typeof PauseState.Type;

export const IngestionS3Statistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ObjectsDiscovered: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ObjectsIngested: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ObjectsFailed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "IngestionS3Statistics" }),
);

export type IngestionS3Statistics = typeof IngestionS3Statistics.Type;

export const IngestionIssueCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionIssueCode" }),
);

export type IngestionIssueCode = typeof IngestionIssueCode.Type;

export const SkipUnavailableStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SkipUnavailableStatus" }),
);

export type SkipUnavailableStatus = typeof SkipUnavailableStatus.Type;

export const ValidationFailureSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationFailureSeverity" }),
);

export type ValidationFailureSeverity = typeof ValidationFailureSeverity.Type;

export const ZoneStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ZoneStatus" }),
);

export type ZoneStatus = typeof ZoneStatus.Type;

export const AdditionalLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LimitName: optionalKey(optionalRestJsonMember(Schema_String)),
    LimitValues: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "AdditionalLimit" }),
);

export type AdditionalLimit = typeof AdditionalLimit.Type;

export const SavedObjectIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: Schema_String,
    id: Schema_String,
  }).annotate({ identifier: "SavedObjectIdentifier" }),
);

export type SavedObjectIdentifier = typeof SavedObjectIdentifier.Type;

export const S3TablesEncryptionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      KmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
    }).annotate({ identifier: "S3TablesEncryptionConfiguration" }),
);

export type S3TablesEncryptionConfiguration =
  typeof S3TablesEncryptionConfiguration.Type;

export const TimeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimeUnit" }),
);

export type TimeUnit = typeof TimeUnit.Type;

export const NaturalLanguageQueryGenerationCurrentState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "NaturalLanguageQueryGenerationCurrentState",
    }),
  );

export type NaturalLanguageQueryGenerationCurrentState =
  typeof NaturalLanguageQueryGenerationCurrentState.Type;

export const IngestionInitialScan = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionInitialScan" }),
);

export type IngestionInitialScan = typeof IngestionInitialScan.Type;

export const ScheduledAutoTuneActionType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ScheduledAutoTuneActionType" }),
);

export type ScheduledAutoTuneActionType =
  typeof ScheduledAutoTuneActionType.Type;

export const ScheduledAutoTuneSeverityType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ScheduledAutoTuneSeverityType" }),
);

export type ScheduledAutoTuneSeverityType =
  typeof ScheduledAutoTuneSeverityType.Type;

export const ClonedBlueGreenScheduledActionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ClonedBlueGreenScheduledActionType",
    }),
  );

export type ClonedBlueGreenScheduledActionType =
  typeof ClonedBlueGreenScheduledActionType.Type;

export const OptionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OptionState" }),
);

export type OptionState = typeof OptionState.Type;

export const StorageTypeLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LimitName: optionalKey(optionalRestJsonMember(Schema_String)),
    LimitValues: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "StorageTypeLimit" }),
);

export type StorageTypeLimit = typeof StorageTypeLimit.Type;

export const InstanceCountLimits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinimumInstanceCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    MaximumInstanceCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "InstanceCountLimits" }),
);

export type InstanceCountLimits = typeof InstanceCountLimits.Type;

export const DiffFieldPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiffFieldPolicy" }),
);

export type DiffFieldPolicy = typeof DiffFieldPolicy.Type;

export const AddTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    TagList: Schema_Array(Tag),
  }),
);

export type AddTagsRequest = typeof AddTagsRequest.Type;

export const ListTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagList: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type ListTagsResponseContent = typeof ListTagsResponseContent.Type;

export const AddReplicationPeerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_5,
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(ReplicationStatus)),
    }),
  );

export type AddReplicationPeerResponseContent =
  typeof AddReplicationPeerResponseContent.Type;

export const FailoverReplicationResponseContent =
  AddReplicationPeerResponseContent;

export type FailoverReplicationResponseContent =
  typeof FailoverReplicationResponseContent.Type;

export const RemoveReplicationPeerResponseContent =
  AddReplicationPeerResponseContent;

export type RemoveReplicationPeerResponseContent =
  typeof RemoveReplicationPeerResponseContent.Type;

export const SwitchoverReplicationResponseContent =
  AddReplicationPeerResponseContent;

export type SwitchoverReplicationResponseContent =
  typeof SwitchoverReplicationResponseContent.Type;

export const AttachDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_7),
    dataSourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    workspaceId: optionalKey(optionalRestJsonMember(Schema_String)),
    workspaceConfiguration: optionalKey(
      optionalRestJsonMember(WorkspaceConfigurationInput),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type AttachDataSourceRequest = typeof AttachDataSourceRequest.Type;

export const AttachDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      attachmentId: optionalKey(optionalRestJsonMember(Schema_String)),
      id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      dataSourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(DataSourceAttachmentStatus)),
    }),
);

export type AttachDataSourceResponseContent =
  typeof AttachDataSourceResponseContent.Type;

export const DescribeDataSourceAttachmentResponseContent =
  AttachDataSourceResponseContent;

export type DescribeDataSourceAttachmentResponseContent =
  typeof DescribeDataSourceAttachmentResponseContent.Type;

export const DataSourceAttachmentSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      attachmentId: optionalKey(optionalRestJsonMember(Schema_String)),
      dataSourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(DataSourceAttachmentStatus)),
    }).annotate({ identifier: "DataSourceAttachmentSummary" }),
);

export type DataSourceAttachmentSummary =
  typeof DataSourceAttachmentSummary.Type;

export const AuthorizeVpcEndpointAccessRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      Account: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      Service: optionalKey(optionalRestJsonMember(AWSServicePrincipal)),
      ServiceOptions: optionalKey(optionalRestJsonMember(ServiceOptions)),
    }),
  );

export type AuthorizeVpcEndpointAccessRequest =
  typeof AuthorizeVpcEndpointAccessRequest.Type;

export const RevokeVpcEndpointAccessRequest = AuthorizeVpcEndpointAccessRequest;

export type RevokeVpcEndpointAccessRequest =
  typeof RevokeVpcEndpointAccessRequest.Type;

export const CancelDomainConfigChangeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CancelledChangeIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(36),
              isMaxCodePoints(36),
              schemaPattern_9,
            ),
          ),
        ),
      ),
      CancelledChangeProperties: optionalKey(
        optionalRestJsonMember(Schema_Array(CancelledChangeProperty)),
      ),
      DryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
  );

export type CancelDomainConfigChangeResponseContent =
  typeof CancelDomainConfigChangeResponseContent.Type;

export const CancelIngestionJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IngestionJobId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
      DomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(28),
            schemaPattern,
          ),
        ),
      ),
      IngestionJobName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(32),
            schemaPattern_11,
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(IngestionJobStatus)),
    }),
  );

export type CancelIngestionJobResponseContent =
  typeof CancelIngestionJobResponseContent.Type;

export const IngestionJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IngestionJobId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(64),
          schemaPattern_10,
        ),
      ),
    ),
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_29,
        ),
      ),
    ),
    IngestionJobName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(32),
          schemaPattern_11,
        ),
      ),
    ),
    IndexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_15,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(IngestionJobStatus)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "IngestionJobSummary" }),
);

export type IngestionJobSummary = typeof IngestionJobSummary.Type;

export const CreateVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_5,
    ),
    VpcOptions: VPCOptions,
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type CreateVpcEndpointRequest = typeof CreateVpcEndpointRequest.Type;

export const UpdateVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcEndpointId: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(256),
      schemaPattern_18,
    ),
    VpcOptions: VPCOptions,
  }),
);

export type UpdateVpcEndpointRequest = typeof UpdateVpcEndpointRequest.Type;

export const CreateIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: IndexStatus,
  }),
);

export type CreateIndexResponseContent = typeof CreateIndexResponseContent.Type;

export const DeleteIndexResponseContent = CreateIndexResponseContent;

export type DeleteIndexResponseContent = typeof DeleteIndexResponseContent.Type;

export const UpdateIndexResponseContent = CreateIndexResponseContent;

export type UpdateIndexResponseContent = typeof UpdateIndexResponseContent.Type;

export const DeleteIngestionStreamResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IngestionStreamId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
      DomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(28),
            schemaPattern,
          ),
        ),
      ),
      IngestionStreamName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(32),
            schemaPattern_11,
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(IngestionStreamStatus)),
    }),
  );

export type DeleteIngestionStreamResponseContent =
  typeof DeleteIngestionStreamResponseContent.Type;

export const IngestionStreamSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IngestionStreamId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(64),
          schemaPattern_10,
        ),
      ),
    ),
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_30,
        ),
      ),
    ),
    IngestionStreamName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(32),
          schemaPattern_11,
        ),
      ),
    ),
    IndexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_15,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(IngestionStreamStatus)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "IngestionStreamSummary" }),
);

export type IngestionStreamSummary = typeof IngestionStreamSummary.Type;

export const DeregisterCapabilityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(optionalRestJsonMember(CapabilityStatus)),
    }),
  );

export type DeregisterCapabilityResponseContent =
  typeof DeregisterCapabilityResponseContent.Type;

export const ReplicationPeer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PeerDomainArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_5,
        ),
      ),
    ),
    PeerRole: optionalKey(optionalRestJsonMember(ReplicationRole)),
    Status: optionalKey(optionalRestJsonMember(ReplicationStatus)),
    StatusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "ReplicationPeer" }),
);

export type ReplicationPeer = typeof ReplicationPeer.Type;

export const DescribeInboundConnectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filters: optionalKey(optionalRestJsonMember(Schema_Array(Filter))),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeInboundConnectionsRequest =
  typeof DescribeInboundConnectionsRequest.Type;

export const DescribeOutboundConnectionsRequest =
  DescribeInboundConnectionsRequest;

export type DescribeOutboundConnectionsRequest =
  typeof DescribeOutboundConnectionsRequest.Type;

export const DescribeInstanceTypeLimitsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(28),
            schemaPattern,
          ),
        ),
      ),
      InstanceType: OpenSearchPartitionInstanceType,
      EngineVersion: Schema_String.check(
        isMinCodePoints(14),
        isMaxCodePoints(18),
        schemaPattern_13,
      ),
    }),
  );

export type DescribeInstanceTypeLimitsRequest =
  typeof DescribeInstanceTypeLimitsRequest.Type;

export const InstanceTypeDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceType: optionalKey(
      optionalRestJsonMember(OpenSearchPartitionInstanceType),
    ),
    EncryptionEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    CognitoEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    AppLogsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    AdvancedSecurityEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    WarmEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    InstanceRole: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    AvailabilityZones: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(15))),
      ),
    ),
  }).annotate({ identifier: "InstanceTypeDetails" }),
);

export type InstanceTypeDetails = typeof InstanceTypeDetails.Type;

export const NodeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Type: optionalKey(optionalRestJsonMember(OpenSearchPartitionInstanceType)),
    Count: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "NodeConfig" }),
);

export type NodeConfig = typeof NodeConfig.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    statuses: optionalKey(
      optionalRestJsonMember(Schema_Array(ApplicationStatus)),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(30),
          schemaPattern,
        ),
      ),
    ),
    endpoint: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(ApplicationStatus)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = typeof ApplicationSummary.Type;

export const GetCompatibleVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CompatibleVersions: optionalKey(
        optionalRestJsonMember(Schema_Array(CompatibleVersionsMap)),
      ),
    }),
  );

export type GetCompatibleVersionsResponseContent =
  typeof GetCompatibleVersionsResponseContent.Type;

export const GetDomainMaintenanceStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(MaintenanceStatus)),
      StatusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_21,
          ),
        ),
      ),
      NodeId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(10), isMaxCodePoints(40)),
        ),
      ),
      Action: optionalKey(optionalRestJsonMember(MaintenanceType)),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetDomainMaintenanceStatusResponseContent =
  typeof GetDomainMaintenanceStatusResponseContent.Type;

export const ListDomainMaintenancesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      Action: optionalKey(optionalRestJsonMember(MaintenanceType)),
      Status: optionalKey(optionalRestJsonMember(MaintenanceStatus)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDomainMaintenancesRequest =
  typeof ListDomainMaintenancesRequest.Type;

export const StartDomainMaintenanceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      Action: MaintenanceType,
      NodeId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(10), isMaxCodePoints(40)),
        ),
      ),
    }),
);

export type StartDomainMaintenanceRequest =
  typeof StartDomainMaintenanceRequest.Type;

export const DomainMaintenanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaintenanceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_21,
        ),
      ),
    ),
    DomainName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(28),
          schemaPattern,
        ),
      ),
    ),
    Action: optionalKey(optionalRestJsonMember(MaintenanceType)),
    NodeId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(10), isMaxCodePoints(40)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(MaintenanceStatus)),
    StatusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_21,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DomainMaintenanceDetails" }),
);

export type DomainMaintenanceDetails = typeof DomainMaintenanceDetails.Type;

export const GetMigrationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      migrationId: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(Schema_String)),
      applicationId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      source: optionalKey(optionalRestJsonMember(MigrationSource)),
      exportedCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      importedCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      error: optionalKey(optionalRestJsonMember(MigrationError)),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetMigrationResponseContent =
  typeof GetMigrationResponseContent.Type;

export const MigrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    migrationId: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(Schema_String)),
    applicationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    source: optionalKey(optionalRestJsonMember(MigrationSource)),
    exportedCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    importedCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    error: optionalKey(optionalRestJsonMember(MigrationError)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MigrationSummary" }),
);

export type MigrationSummary = typeof MigrationSummary.Type;

export const GetUpgradeStatusResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UpgradeStep: optionalKey(optionalRestJsonMember(UpgradeStep)),
      StepStatus: optionalKey(optionalRestJsonMember(UpgradeStatus)),
      UpgradeName: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetUpgradeStatusResponseContent =
  typeof GetUpgradeStatusResponseContent.Type;

export const UpgradeStepItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UpgradeStep: optionalKey(optionalRestJsonMember(UpgradeStep)),
    UpgradeStepStatus: optionalKey(optionalRestJsonMember(UpgradeStatus)),
    Issues: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    ProgressPercent: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "UpgradeStepItem" }),
);

export type UpgradeStepItem = typeof UpgradeStepItem.Type;

export const InsightFeedbackResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(InsightResponseStatus)),
    }),
);

export type InsightFeedbackResponseContent =
  typeof InsightFeedbackResponseContent.Type;

export const ListDomainNamesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EngineType: optionalKey(optionalRestJsonMember(EngineType)),
  }),
);

export type ListDomainNamesRequest = typeof ListDomainNamesRequest.Type;

export const DomainInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(28),
          schemaPattern,
        ),
      ),
    ),
    EngineType: optionalKey(optionalRestJsonMember(EngineType)),
  }).annotate({ identifier: "DomainInfo" }),
);

export type DomainInfo = typeof DomainInfo.Type;

export const RollbackServiceSoftwareUpdateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RollbackServiceSoftwareOptions: optionalKey(
        optionalRestJsonMember(RollbackServiceSoftwareOptions),
      ),
    }),
  );

export type RollbackServiceSoftwareUpdateResponseContent =
  typeof RollbackServiceSoftwareUpdateResponseContent.Type;

export const StartServiceSoftwareUpdateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      ScheduleAt: optionalKey(optionalRestJsonMember(ScheduleAt)),
      DesiredStartTime: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type StartServiceSoftwareUpdateRequest =
  typeof StartServiceSoftwareUpdateRequest.Type;

export const UpdatePackageScopeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageID: Schema_String.check(schemaPattern_6),
    Operation: PackageScopeOperationEnum,
    PackageUserList: Schema_Array(
      Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(12),
        schemaPattern_23,
      ),
    ),
  }),
);

export type UpdatePackageScopeRequest = typeof UpdatePackageScopeRequest.Type;

export const UpdatePackageScopeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PackageID: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      Operation: optionalKey(optionalRestJsonMember(PackageScopeOperationEnum)),
      PackageUserList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(6),
              isMaxCodePoints(12),
              schemaPattern_23,
            ),
          ),
        ),
      ),
    }),
  );

export type UpdatePackageScopeResponseContent =
  typeof UpdatePackageScopeResponseContent.Type;

export const UpdateScheduledActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      ActionID: Schema_String,
      ActionType: ActionType,
      ScheduleAt: ScheduleAt,
      DesiredStartTime: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type UpdateScheduledActionRequest =
  typeof UpdateScheduledActionRequest.Type;

export const DataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        S3GlueDataCatalog: S3GlueDataCatalog,
      }).annotate({ title: "S3GlueDataCatalog" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DataSourceType" }),
);

export type DataSourceType = typeof DataSourceType.Type;

export const DirectQueryDataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        CloudWatchLog: CloudWatchDirectQueryDataSource,
      }).annotate({ title: "CloudWatchLog" }),
      Struct({
        SecurityLake: SecurityLakeDirectQueryDataSource,
      }).annotate({ title: "SecurityLake" }),
      Struct({
        Prometheus: PrometheusDirectQueryDataSource,
      }).annotate({ title: "Prometheus" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DirectQueryDataSourceType" }),
);

export type DirectQueryDataSourceType = typeof DirectQueryDataSourceType.Type;

export const PackageAssociationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyStoreAccessOption: optionalKey(
        optionalRestJsonMember(KeyStoreAccessOption),
      ),
    }).annotate({ identifier: "PackageAssociationConfiguration" }),
);

export type PackageAssociationConfiguration =
  typeof PackageAssociationConfiguration.Type;

export const AuthorizedPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrincipalType: optionalKey(optionalRestJsonMember(PrincipalType)),
    Principal: optionalKey(optionalRestJsonMember(Schema_String)),
    ServiceOptions: optionalKey(optionalRestJsonMember(ServiceOptions)),
  }).annotate({ identifier: "AuthorizedPrincipal" }),
);

export type AuthorizedPrincipal = typeof AuthorizedPrincipal.Type;

export const ServiceSoftwareOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CurrentVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    NewVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    UpdateAvailable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Cancellable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    UpdateStatus: optionalKey(optionalRestJsonMember(DeploymentStatus)),
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    AutomatedUpdateDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    OptionalDeployment: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ServiceSoftwareOptions" }),
);

export type ServiceSoftwareOptions = typeof ServiceSoftwareOptions.Type;

export const AppConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(optionalRestJsonMember(AppConfigType)),
    value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "AppConfig" }),
);

export type AppConfig = typeof AppConfig.Type;

export const EBSOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EBSEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    VolumeType: optionalKey(optionalRestJsonMember(VolumeType)),
    VolumeSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Iops: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Throughput: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "EBSOptions" }),
);

export type EBSOptions = typeof EBSOptions.Type;

export const EncryptionAtRestOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    KmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_4,
        ),
      ),
    ),
    EncryptionMode: optionalKey(optionalRestJsonMember(EncryptionMode)),
  }).annotate({ identifier: "EncryptionAtRestOptions" }),
);

export type EncryptionAtRestOptions = typeof EncryptionAtRestOptions.Type;

export const LogPublishingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, LogPublishingOption).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "LogPublishingOptions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogPublishingOptions = typeof LogPublishingOptions.Type;

export const DomainEndpointOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EnforceHTTPS: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    TLSSecurityPolicy: optionalKey(optionalRestJsonMember(TLSSecurityPolicy)),
    CustomEndpointEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    CustomEndpoint: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_27,
        ),
      ),
    ),
    CustomEndpointCertificateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "DomainEndpointOptions" }),
);

export type DomainEndpointOptions = typeof DomainEndpointOptions.Type;

export const IdentityCenterOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EnabledAPIAccess: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    IdentityCenterInstanceARN: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_28,
        ),
      ),
    ),
    IdentityCenterInstanceRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(30),
          schemaPattern,
        ),
      ),
    ),
    SubjectKey: optionalKey(optionalRestJsonMember(SubjectKeyIdCOption)),
    RolesKey: optionalKey(optionalRestJsonMember(RolesKeyIdCOption)),
  }).annotate({ identifier: "IdentityCenterOptionsInput" }),
);

export type IdentityCenterOptionsInput = typeof IdentityCenterOptionsInput.Type;

export const IdentityCenterOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EnabledAPIAccess: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    IdentityCenterInstanceARN: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_28,
        ),
      ),
    ),
    IdentityCenterInstanceRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(30),
          schemaPattern,
        ),
      ),
    ),
    SubjectKey: optionalKey(optionalRestJsonMember(SubjectKeyIdCOption)),
    RolesKey: optionalKey(optionalRestJsonMember(RolesKeyIdCOption)),
    IdentityCenterApplicationARN: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_40,
        ),
      ),
    ),
    IdentityStoreId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_41,
        ),
      ),
    ),
  }).annotate({ identifier: "IdentityCenterOptions" }),
);

export type IdentityCenterOptions = typeof IdentityCenterOptions.Type;

export const DeploymentStrategyOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeploymentStrategy: DeploymentStrategy,
  }).annotate({ identifier: "DeploymentStrategyOptions" }),
);

export type DeploymentStrategyOptions = typeof DeploymentStrategyOptions.Type;

export const IngestionJobSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3: IngestionJobS3Source,
  }).annotate({ identifier: "IngestionJobSource" }),
);

export type IngestionJobSource = typeof IngestionJobSource.Type;

export const DomainInformationContainer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AWSDomainInformation: optionalKey(
      optionalRestJsonMember(AWSDomainInformation),
    ),
  }).annotate({ identifier: "DomainInformationContainer" }),
);

export type DomainInformationContainer = typeof DomainInformationContainer.Type;

export const OutboundConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StatusCode: optionalKey(
      optionalRestJsonMember(OutboundConnectionStatusCode),
    ),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "OutboundConnectionStatus" }),
);

export type OutboundConnectionStatus = typeof OutboundConnectionStatus.Type;

export const PackageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseRequirement: RequirementLevel,
    LicenseFilepath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_32,
        ),
      ),
    ),
    ConfigurationRequirement: RequirementLevel,
    RequiresRestartForConfigurationUpdate: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "PackageConfiguration" }),
);

export type PackageConfiguration = typeof PackageConfiguration.Type;

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcEndpointId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(256),
          schemaPattern_18,
        ),
      ),
    ),
    VpcEndpointOwner: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    DomainArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_5,
        ),
      ),
    ),
    VpcOptions: optionalKey(optionalRestJsonMember(VPCDerivedInfo)),
    Status: optionalKey(optionalRestJsonMember(VpcEndpointStatus)),
    Endpoint: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_31)),
    ),
  }).annotate({ identifier: "VpcEndpoint" }),
);

export type VpcEndpoint = typeof VpcEndpoint.Type;

export const VpcEndpointSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcEndpointId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(256),
          schemaPattern_18,
        ),
      ),
    ),
    VpcEndpointOwner: optionalKey(optionalRestJsonMember(Schema_String)),
    DomainArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_5,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(VpcEndpointStatus)),
  }).annotate({ identifier: "VpcEndpointSummary" }),
);

export type VpcEndpointSummary = typeof VpcEndpointSummary.Type;

export const ChangeProgressDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChangeId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_9,
        ),
      ),
    ),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    ConfigChangeStatus: optionalKey(optionalRestJsonMember(ConfigChangeStatus)),
    InitiatedBy: optionalKey(optionalRestJsonMember(InitiatedBy)),
    StartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ChangeProgressDetails" }),
);

export type ChangeProgressDetails = typeof ChangeProgressDetails.Type;

export const DomainNodesStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NodeId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(10), isMaxCodePoints(40)),
      ),
    ),
    NodeType: optionalKey(optionalRestJsonMember(NodeType)),
    AvailabilityZone: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(15)),
      ),
    ),
    InstanceType: optionalKey(
      optionalRestJsonMember(OpenSearchPartitionInstanceType),
    ),
    NodeStatus: optionalKey(optionalRestJsonMember(NodeStatus)),
    StorageType: optionalKey(optionalRestJsonMember(Schema_String)),
    StorageVolumeType: optionalKey(optionalRestJsonMember(VolumeType)),
    StorageSize: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DomainNodesStatus" }),
);

export type DomainNodesStatus = typeof DomainNodesStatus.Type;

export const InsightEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: InsightEntityType,
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(28),
          schemaPattern_34,
        ),
      ),
    ),
  }).annotate({ identifier: "InsightEntity" }),
);

export type InsightEntity = typeof InsightEntity.Type;

export const InsightField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Type: InsightFieldType,
    Value: Schema_String,
  }).annotate({ identifier: "InsightField" }),
);

export type InsightField = typeof InsightField.Type;

export const DescribePackagesFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(optionalRestJsonMember(DescribePackagesFilterName)),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_35)).check(
          isMinLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "DescribePackagesFilter" }),
);

export type DescribePackagesFilter = typeof DescribePackagesFilter.Type;

export const ReservedInstanceOffering = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReservedInstanceOfferingId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_9,
        ),
      ),
    ),
    InstanceType: optionalKey(
      optionalRestJsonMember(OpenSearchPartitionInstanceType),
    ),
    Duration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    FixedPrice: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UsagePrice: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CurrencyCode: optionalKey(optionalRestJsonMember(Schema_String)),
    PaymentOption: optionalKey(
      optionalRestJsonMember(ReservedInstancePaymentOption),
    ),
    RecurringCharges: optionalKey(
      optionalRestJsonMember(Schema_Array(RecurringCharge)),
    ),
  }).annotate({ identifier: "ReservedInstanceOffering" }),
);

export type ReservedInstanceOffering = typeof ReservedInstanceOffering.Type;

export const ReservedInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReservationName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    ReservedInstanceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_9,
        ),
      ),
    ),
    BillingSubscriptionId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ReservedInstanceOfferingId: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    InstanceType: optionalKey(
      optionalRestJsonMember(OpenSearchPartitionInstanceType),
    ),
    StartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Duration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    FixedPrice: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UsagePrice: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CurrencyCode: optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(Schema_String)),
    PaymentOption: optionalKey(
      optionalRestJsonMember(ReservedInstancePaymentOption),
    ),
    RecurringCharges: optionalKey(
      optionalRestJsonMember(Schema_Array(RecurringCharge)),
    ),
  }).annotate({ identifier: "ReservedInstance" }),
);

export type ReservedInstance = typeof ReservedInstance.Type;

export const VpcEndpointError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcEndpointId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(256),
          schemaPattern_18,
        ),
      ),
    ),
    ErrorCode: optionalKey(optionalRestJsonMember(VpcEndpointErrorCode)),
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VpcEndpointError" }),
);

export type VpcEndpointError = typeof VpcEndpointError.Type;

export const CapabilityExtendedResponseConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          aiConfig: AIConfig,
        }).annotate({ title: "aiConfig" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CapabilityExtendedResponseConfig" }),
  );

export type CapabilityExtendedResponseConfig =
  typeof CapabilityExtendedResponseConfig.Type;

export const CapabilityBaseRequestConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          aiConfig: AIConfig,
        }).annotate({ title: "aiConfig" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CapabilityBaseRequestConfig" }),
);

export type CapabilityBaseRequestConfig =
  typeof CapabilityBaseRequestConfig.Type;

export const CapabilityBaseResponseConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          aiConfig: AIConfig,
        }).annotate({ title: "aiConfig" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CapabilityBaseResponseConfig" }),
);

export type CapabilityBaseResponseConfig =
  typeof CapabilityBaseResponseConfig.Type;

export const CapabilityFailure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reason: optionalKey(optionalRestJsonMember(CapabilityFailureReason)),
    details: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CapabilityFailure" }),
);

export type CapabilityFailure = typeof CapabilityFailure.Type;

export const InsightFeedbackEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: InsightFeedbackEntityType,
    Value: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern_34,
    ),
  }).annotate({ identifier: "InsightFeedbackEntity" }),
);

export type InsightFeedbackEntity = typeof InsightFeedbackEntity.Type;

export const Insight = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InsightId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_9,
        ),
      ),
    ),
    DisplayName: optionalKey(optionalRestJsonMember(Schema_String)),
    Type: optionalKey(optionalRestJsonMember(InsightType)),
    Priority: optionalKey(optionalRestJsonMember(InsightPriorityLevel)),
    Status: optionalKey(optionalRestJsonMember(InsightStatus)),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdateTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    IsExperimental: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Insight" }),
);

export type Insight = typeof Insight.Type;

export const ScheduledAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String,
    Type: ActionType,
    Severity: ActionSeverity,
    ScheduledTime: Schema_Number.check(Schema_isFinite()),
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    ScheduledBy: optionalKey(optionalRestJsonMember(ScheduledBy)),
    Status: optionalKey(optionalRestJsonMember(ActionStatus)),
    Mandatory: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Cancellable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ScheduledAction" }),
);

export type ScheduledAction = typeof ScheduledAction.Type;

export const TrafficSplitRequestOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Strategy: TrafficStrategy,
    CloneReadTrafficPercent: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "TrafficSplitRequestOptions" }),
);

export type TrafficSplitRequestOptions = typeof TrafficSplitRequestOptions.Type;

export const CutoverRequestOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Target: CutoverTarget,
  }).annotate({ identifier: "CutoverRequestOptions" }),
);

export type CutoverRequestOptions = typeof CutoverRequestOptions.Type;

export const RetentionOptions = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        RetentionInHours: Schema_Number.check(Schema_isFinite()),
      }).annotate({ title: "RetentionInHours" }),
      Struct({
        RetentionAction: RetentionAction,
      }).annotate({ title: "RetentionAction" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RetentionOptions" }),
);

export type RetentionOptions = typeof RetentionOptions.Type;

export const CutoverOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Target: CutoverTarget,
    Status: CutoverStatus,
  }).annotate({ identifier: "CutoverOptions" }),
);

export type CutoverOptions = typeof CutoverOptions.Type;

export const TrafficSplitOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Current: TrafficPercents,
    Target: TrafficPercents,
    Status: TrafficSplitStatus,
  }).annotate({ identifier: "TrafficSplitOptions" }),
);

export type TrafficSplitOptions = typeof TrafficSplitOptions.Type;

export const InboundConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StatusCode: optionalKey(
      optionalRestJsonMember(InboundConnectionStatusCode),
    ),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InboundConnectionStatus" }),
);

export type InboundConnectionStatus = typeof InboundConnectionStatus.Type;

export const SAMLOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Idp: optionalKey(optionalRestJsonMember(SAMLIdp)),
    MasterUserName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    MasterBackendRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    SubjectKey: optionalKey(optionalRestJsonMember(Schema_String)),
    RolesKey: optionalKey(optionalRestJsonMember(Schema_String)),
    SessionTimeoutMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SAMLOptionsInput" }),
);

export type SAMLOptionsInput = typeof SAMLOptionsInput.Type;

export const SAMLOptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Idp: optionalKey(optionalRestJsonMember(SAMLIdp)),
    SubjectKey: optionalKey(optionalRestJsonMember(Schema_String)),
    RolesKey: optionalKey(optionalRestJsonMember(Schema_String)),
    SessionTimeoutMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SAMLOptionsOutput" }),
);

export type SAMLOptionsOutput = typeof SAMLOptionsOutput.Type;

export const OffPeakWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WindowStartTime: optionalKey(optionalRestJsonMember(WindowStartTime)),
  }).annotate({ identifier: "OffPeakWindow" }),
);

export type OffPeakWindow = typeof OffPeakWindow.Type;

export const NaturalLanguageQueryGenerationOptionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DesiredState: optionalKey(
        optionalRestJsonMember(NaturalLanguageQueryGenerationDesiredState),
      ),
    }).annotate({ identifier: "NaturalLanguageQueryGenerationOptionsInput" }),
  );

export type NaturalLanguageQueryGenerationOptionsInput =
  typeof NaturalLanguageQueryGenerationOptionsInput.Type;

export const AutoTuneOptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    State: optionalKey(optionalRestJsonMember(AutoTuneState)),
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    UseOffPeakWindow: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AutoTuneOptionsOutput" }),
);

export type AutoTuneOptionsOutput = typeof AutoTuneOptionsOutput.Type;

export const AutoTuneStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdateDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdateVersion: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    State: AutoTuneState,
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    PendingDeletion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AutoTuneStatus" }),
);

export type AutoTuneStatus = typeof AutoTuneStatus.Type;

export const ModifyingProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    ActiveValue: optionalKey(optionalRestJsonMember(Schema_String)),
    PendingValue: optionalKey(optionalRestJsonMember(Schema_String)),
    ValueType: optionalKey(optionalRestJsonMember(PropertyValueType)),
  }).annotate({ identifier: "ModifyingProperties" }),
);

export type ModifyingProperties = typeof ModifyingProperties.Type;

export const AutomatedSnapshotPauseOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: Schema_Boolean,
      StartTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(PauseState)),
    }).annotate({ identifier: "AutomatedSnapshotPauseOptions" }),
);

export type AutomatedSnapshotPauseOptions =
  typeof AutomatedSnapshotPauseOptions.Type;

export const IngestionStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3: optionalKey(optionalRestJsonMember(IngestionS3Statistics)),
  }).annotate({ identifier: "IngestionStatistics" }),
);

export type IngestionStatistics = typeof IngestionStatistics.Type;

export const IngestionIssue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(optionalRestJsonMember(IngestionIssueCode)),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IngestionIssue" }),
);

export type IngestionIssue = typeof IngestionIssue.Type;

export const CrossClusterSearchConnectionProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SkipUnavailable: optionalKey(
        optionalRestJsonMember(SkipUnavailableStatus),
      ),
    }).annotate({ identifier: "CrossClusterSearchConnectionProperties" }),
  );

export type CrossClusterSearchConnectionProperties =
  typeof CrossClusterSearchConnectionProperties.Type;

export const ValidationFailure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(optionalRestJsonMember(Schema_String)),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    Severity: optionalKey(optionalRestJsonMember(ValidationFailureSeverity)),
  }).annotate({ identifier: "ValidationFailure" }),
);

export type ValidationFailure = typeof ValidationFailure.Type;

export const AvailabilityZoneInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZoneName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(15)),
      ),
    ),
    ZoneStatus: optionalKey(optionalRestJsonMember(ZoneStatus)),
    ConfiguredDataNodeCount: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    AvailableDataNodeCount: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    TotalShards: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    TotalUnAssignedShards: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
  }).annotate({ identifier: "AvailabilityZoneInfo" }),
);

export type AvailabilityZoneInfo = typeof AvailabilityZoneInfo.Type;

export const ExportOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    types: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    objects: optionalKey(
      optionalRestJsonMember(Schema_Array(SavedObjectIdentifier)),
    ),
    includeReferencesDeep: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ExportOptions" }),
);

export type ExportOptions = typeof ExportOptions.Type;

export const ServiceManagedS3TablesCatalog = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EncryptionConfiguration: optionalKey(
        optionalRestJsonMember(S3TablesEncryptionConfiguration),
      ),
    }).annotate({ identifier: "ServiceManagedS3TablesCatalog" }),
);

export type ServiceManagedS3TablesCatalog =
  typeof ServiceManagedS3TablesCatalog.Type;

export const Duration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
    ),
    Unit: optionalKey(optionalRestJsonMember(TimeUnit)),
  }).annotate({ identifier: "Duration" }),
);

export type Duration = typeof Duration.Type;

export const NaturalLanguageQueryGenerationOptionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DesiredState: optionalKey(
        optionalRestJsonMember(NaturalLanguageQueryGenerationDesiredState),
      ),
      CurrentState: optionalKey(
        optionalRestJsonMember(NaturalLanguageQueryGenerationCurrentState),
      ),
    }).annotate({ identifier: "NaturalLanguageQueryGenerationOptionsOutput" }),
  );

export type NaturalLanguageQueryGenerationOptionsOutput =
  typeof NaturalLanguageQueryGenerationOptionsOutput.Type;

export const IngestionStreamBucketConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Bucket: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(2048),
        schemaPattern_42,
      ),
      BucketOwnerAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_43,
          ),
        ),
      ),
      InitialScan: optionalKey(optionalRestJsonMember(IngestionInitialScan)),
    }).annotate({ identifier: "IngestionStreamBucketConfig" }),
);

export type IngestionStreamBucketConfig =
  typeof IngestionStreamBucketConfig.Type;

export const ScheduledAutoTuneDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Date: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ActionType: optionalKey(
      optionalRestJsonMember(ScheduledAutoTuneActionType),
    ),
    Action: optionalKey(optionalRestJsonMember(Schema_String)),
    Severity: optionalKey(
      optionalRestJsonMember(ScheduledAutoTuneSeverityType),
    ),
  }).annotate({ identifier: "ScheduledAutoTuneDetails" }),
);

export type ScheduledAutoTuneDetails = typeof ScheduledAutoTuneDetails.Type;

export const ClonedBlueGreenScheduledAction = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Action: optionalKey(
        optionalRestJsonMember(ClonedBlueGreenScheduledActionType),
      ),
      ScheduledTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ClonedBlueGreenScheduledAction" }),
);

export type ClonedBlueGreenScheduledAction =
  typeof ClonedBlueGreenScheduledAction.Type;

export const OptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdateDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdateVersion: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    State: OptionState,
    PendingDeletion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "OptionStatus" }),
);

export type OptionStatus = typeof OptionStatus.Type;

export const StorageType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StorageTypeName: optionalKey(optionalRestJsonMember(Schema_String)),
    StorageSubTypeName: optionalKey(optionalRestJsonMember(Schema_String)),
    StorageTypeLimits: optionalKey(
      optionalRestJsonMember(Schema_Array(StorageTypeLimit)),
    ),
  }).annotate({ identifier: "StorageType" }),
);

export type StorageType = typeof StorageType.Type;

export const InstanceLimits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceCountLimits: optionalKey(
      optionalRestJsonMember(InstanceCountLimits),
    ),
  }).annotate({ identifier: "InstanceLimits" }),
);

export type InstanceLimits = typeof InstanceLimits.Type;

export const DivergentField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    SourceValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(10240)),
      ),
    ),
    TargetValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(10240)),
      ),
    ),
    Policy: optionalKey(optionalRestJsonMember(DiffFieldPolicy)),
  }).annotate({ identifier: "DivergentField" }),
);

export type DivergentField = typeof DivergentField.Type;

export const ListDataSourceAttachmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      attachments: optionalKey(
        optionalRestJsonMember(Schema_Array(DataSourceAttachmentSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDataSourceAttachmentsResponseContent =
  typeof ListDataSourceAttachmentsResponseContent.Type;

export const ListIngestionJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IngestionJobSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(IngestionJobSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIngestionJobsResponseContent =
  typeof ListIngestionJobsResponseContent.Type;

export const ListIngestionStreamsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IngestionStreamSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(IngestionStreamSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIngestionStreamsResponseContent =
  typeof ListIngestionStreamsResponseContent.Type;

export const DescribeDomainReplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_5,
          ),
        ),
      ),
      Role: optionalKey(optionalRestJsonMember(ReplicationRole)),
      Peers: optionalKey(optionalRestJsonMember(Schema_Array(ReplicationPeer))),
    }),
  );

export type DescribeDomainReplicationResponseContent =
  typeof DescribeDomainReplicationResponseContent.Type;

export const ListInstanceTypeDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceTypeDetails: optionalKey(
        optionalRestJsonMember(Schema_Array(InstanceTypeDetails)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListInstanceTypeDetailsResponseContent =
  typeof ListInstanceTypeDetailsResponseContent.Type;

export const NodeOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NodeType: optionalKey(optionalRestJsonMember(NodeOptionsNodeType)),
    NodeConfig: optionalKey(optionalRestJsonMember(NodeConfig)),
  }).annotate({ identifier: "NodeOption" }),
);

export type NodeOption = typeof NodeOption.Type;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ApplicationSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListApplicationsResponseContent =
  typeof ListApplicationsResponseContent.Type;

export const ListDomainMaintenancesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainMaintenances: optionalKey(
        optionalRestJsonMember(Schema_Array(DomainMaintenanceDetails)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDomainMaintenancesResponseContent =
  typeof ListDomainMaintenancesResponseContent.Type;

export const ListMigrationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      migrations: optionalKey(
        optionalRestJsonMember(Schema_Array(MigrationSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMigrationsResponseContent =
  typeof ListMigrationsResponseContent.Type;

export const UpgradeHistory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UpgradeName: optionalKey(optionalRestJsonMember(Schema_String)),
    StartTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpgradeStatus: optionalKey(optionalRestJsonMember(UpgradeStatus)),
    StepsList: optionalKey(
      optionalRestJsonMember(Schema_Array(UpgradeStepItem)),
    ),
  }).annotate({ identifier: "UpgradeHistory" }),
);

export type UpgradeHistory = typeof UpgradeHistory.Type;

export const ListDomainNamesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainNames: optionalKey(
        optionalRestJsonMember(Schema_Array(DomainInfo)),
      ),
    }),
);

export type ListDomainNamesResponseContent =
  typeof ListDomainNamesResponseContent.Type;

export const AddDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    Name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(80),
      schemaPattern_2,
    ),
    DataSourceType: DataSourceType,
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type AddDataSourceRequest = typeof AddDataSourceRequest.Type;

export const GetDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataSourceType: optionalKey(optionalRestJsonMember(DataSourceType)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(80),
            schemaPattern_2,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(DataSourceStatus)),
    }),
);

export type GetDataSourceResponseContent =
  typeof GetDataSourceResponseContent.Type;

export const UpdateDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    Name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(80),
      schemaPattern_2,
    ),
    DataSourceType: DataSourceType,
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(DataSourceStatus)),
  }),
);

export type UpdateDataSourceRequest = typeof UpdateDataSourceRequest.Type;

export const DataSourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSourceType: optionalKey(optionalRestJsonMember(DataSourceType)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(80),
          schemaPattern_2,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(DataSourceStatus)),
  }).annotate({ identifier: "DataSourceDetails" }),
);

export type DataSourceDetails = typeof DataSourceDetails.Type;

export const AddDirectQueryDataSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataSourceName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(80),
        schemaPattern_2,
      ),
      DataSourceType: DirectQueryDataSourceType,
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      OpenSearchArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(20),
              isMaxCodePoints(2048),
              schemaPattern_4,
            ),
          ),
        ),
      ),
      DataSourceAccessPolicy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(102400),
            schemaPattern_4,
          ),
        ),
      ),
      TagList: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
);

export type AddDirectQueryDataSourceRequest =
  typeof AddDirectQueryDataSourceRequest.Type;

export const GetDirectQueryDataSourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataSourceName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(80),
            schemaPattern_2,
          ),
        ),
      ),
      DataSourceType: optionalKey(
        optionalRestJsonMember(DirectQueryDataSourceType),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      OpenSearchArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(20),
              isMaxCodePoints(2048),
              schemaPattern_4,
            ),
          ),
        ),
      ),
      DataSourceAccessPolicy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(102400),
            schemaPattern_4,
          ),
        ),
      ),
      DataSourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDirectQueryDataSourceResponseContent =
  typeof GetDirectQueryDataSourceResponseContent.Type;

export const UpdateDirectQueryDataSourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataSourceName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(80),
        schemaPattern_2,
      ),
      DataSourceType: DirectQueryDataSourceType,
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      OpenSearchArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(20),
              isMaxCodePoints(2048),
              schemaPattern_4,
            ),
          ),
        ),
      ),
      DataSourceAccessPolicy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(102400),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type UpdateDirectQueryDataSourceRequest =
  typeof UpdateDirectQueryDataSourceRequest.Type;

export const DirectQueryDataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSourceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(80),
          schemaPattern_2,
        ),
      ),
    ),
    DataSourceType: optionalKey(
      optionalRestJsonMember(DirectQueryDataSourceType),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    OpenSearchArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    ),
    DataSourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    TagList: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "DirectQueryDataSource" }),
);

export type DirectQueryDataSource = typeof DirectQueryDataSource.Type;

export const AssociatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageID: Schema_String.check(schemaPattern_6),
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    PrerequisitePackageIDList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_6)),
      ),
    ),
    AssociationConfiguration: optionalKey(
      optionalRestJsonMember(PackageAssociationConfiguration),
    ),
  }),
);

export type AssociatePackageRequest = typeof AssociatePackageRequest.Type;

export const DomainPackageDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageID: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    PackageName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    PackageType: optionalKey(optionalRestJsonMember(PackageType)),
    LastUpdated: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DomainName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(28),
          schemaPattern,
        ),
      ),
    ),
    DomainPackageStatus: optionalKey(
      optionalRestJsonMember(DomainPackageStatus),
    ),
    PackageVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    PrerequisitePackageIDList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_6)),
      ),
    ),
    ReferencePath: optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorDetails: optionalKey(optionalRestJsonMember(ErrorDetails)),
    AssociationConfiguration: optionalKey(
      optionalRestJsonMember(PackageAssociationConfiguration),
    ),
  }).annotate({ identifier: "DomainPackageDetails" }),
);

export type DomainPackageDetails = typeof DomainPackageDetails.Type;

export const PackageDetailsForAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PackageID: Schema_String.check(schemaPattern_6),
      PrerequisitePackageIDList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_6)),
        ),
      ),
      AssociationConfiguration: optionalKey(
        optionalRestJsonMember(PackageAssociationConfiguration),
      ),
    }).annotate({ identifier: "PackageDetailsForAssociation" }),
);

export type PackageDetailsForAssociation =
  typeof PackageDetailsForAssociation.Type;

export const AuthorizeVpcEndpointAccessResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthorizedPrincipal: AuthorizedPrincipal,
    }),
  );

export type AuthorizeVpcEndpointAccessResponseContent =
  typeof AuthorizeVpcEndpointAccessResponseContent.Type;

export const ListVpcEndpointAccessResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthorizedPrincipalList: Schema_Array(AuthorizedPrincipal),
      NextToken: Schema_String,
    }),
  );

export type ListVpcEndpointAccessResponseContent =
  typeof ListVpcEndpointAccessResponseContent.Type;

export const CancelServiceSoftwareUpdateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServiceSoftwareOptions: optionalKey(
        optionalRestJsonMember(ServiceSoftwareOptions),
      ),
    }),
  );

export type CancelServiceSoftwareUpdateResponseContent =
  typeof CancelServiceSoftwareUpdateResponseContent.Type;

export const StartServiceSoftwareUpdateResponseContent =
  CancelServiceSoftwareUpdateResponseContent;

export type StartServiceSoftwareUpdateResponseContent =
  typeof StartServiceSoftwareUpdateResponseContent.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    dataSources: optionalKey(optionalRestJsonMember(Schema_Array(DataSource))),
    iamIdentityCenterOptions: optionalKey(
      optionalRestJsonMember(IamIdentityCenterOptionsInput),
    ),
    appConfigs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AppConfig).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    tagList: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(30),
            schemaPattern,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      dataSources: optionalKey(
        optionalRestJsonMember(Schema_Array(DataSource)),
      ),
      iamIdentityCenterOptions: optionalKey(
        optionalRestJsonMember(IamIdentityCenterOptions),
      ),
      appConfigs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AppConfig).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      tagList: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
    }),
  );

export type CreateApplicationResponseContent =
  typeof CreateApplicationResponseContent.Type;

export const GetApplicationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(30),
            schemaPattern,
          ),
        ),
      ),
      endpoint: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(ApplicationStatus)),
      iamIdentityCenterOptions: optionalKey(
        optionalRestJsonMember(IamIdentityCenterOptions),
      ),
      dataSources: optionalKey(
        optionalRestJsonMember(Schema_Array(DataSource)),
      ),
      appConfigs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AppConfig).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
    }),
);

export type GetApplicationResponseContent =
  typeof GetApplicationResponseContent.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_7),
    dataSources: optionalKey(optionalRestJsonMember(Schema_Array(DataSource))),
    appConfigs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AppConfig).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    iamIdentityCenterOptions: optionalKey(
      optionalRestJsonMember(IamIdentityCenterOptionsInput),
    ),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const UpdateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(30),
            schemaPattern,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      dataSources: optionalKey(
        optionalRestJsonMember(Schema_Array(DataSource)),
      ),
      iamIdentityCenterOptions: optionalKey(
        optionalRestJsonMember(IamIdentityCenterOptions),
      ),
      appConfigs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AppConfig).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateApplicationResponseContent =
  typeof UpdateApplicationResponseContent.Type;

export const CreateIngestionJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    IngestionJobName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(32),
      schemaPattern_11,
    ),
    IndexName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_15,
    ),
    FailureIndexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_15,
        ),
      ),
    ),
    Source: IngestionJobSource,
    TagList: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateIngestionJobRequest = typeof CreateIngestionJobRequest.Type;

export const CreatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    PackageType: PackageType,
    PackageDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    PackageSource: PackageSource,
    PackageConfiguration: optionalKey(
      optionalRestJsonMember(PackageConfiguration),
    ),
    EngineVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
    PackageVendingOptions: optionalKey(
      optionalRestJsonMember(PackageVendingOptions),
    ),
    PackageEncryptionOptions: optionalKey(
      optionalRestJsonMember(PackageEncryptionOptions),
    ),
  }),
);

export type CreatePackageRequest = typeof CreatePackageRequest.Type;

export const UpdatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageID: Schema_String.check(schemaPattern_6),
    PackageSource: PackageSource,
    PackageDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    CommitMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(160)),
      ),
    ),
    PackageConfiguration: optionalKey(
      optionalRestJsonMember(PackageConfiguration),
    ),
    PackageEncryptionOptions: optionalKey(
      optionalRestJsonMember(PackageEncryptionOptions),
    ),
  }),
);

export type UpdatePackageRequest = typeof UpdatePackageRequest.Type;

export const PackageDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageID: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    PackageName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    PackageType: optionalKey(optionalRestJsonMember(PackageType)),
    PackageDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    PackageStatus: optionalKey(optionalRestJsonMember(PackageStatus)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AvailablePackageVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorDetails: optionalKey(optionalRestJsonMember(ErrorDetails)),
    EngineVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
    AvailablePluginProperties: optionalKey(
      optionalRestJsonMember(PluginProperties),
    ),
    AvailablePackageConfiguration: optionalKey(
      optionalRestJsonMember(PackageConfiguration),
    ),
    AllowListedUserList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(6),
            isMaxCodePoints(12),
            schemaPattern_23,
          ),
        ),
      ),
    ),
    PackageOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    PackageVendingOptions: optionalKey(
      optionalRestJsonMember(PackageVendingOptions),
    ),
    PackageEncryptionOptions: optionalKey(
      optionalRestJsonMember(PackageEncryptionOptions),
    ),
  }).annotate({ identifier: "PackageDetails" }),
);

export type PackageDetails = typeof PackageDetails.Type;

export const PackageVersionHistory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    CommitMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(160)),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PluginProperties: optionalKey(optionalRestJsonMember(PluginProperties)),
    PackageConfiguration: optionalKey(
      optionalRestJsonMember(PackageConfiguration),
    ),
  }).annotate({ identifier: "PackageVersionHistory" }),
);

export type PackageVersionHistory = typeof PackageVersionHistory.Type;

export const CreateVpcEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcEndpoint: VpcEndpoint,
    }),
  );

export type CreateVpcEndpointResponseContent =
  typeof CreateVpcEndpointResponseContent.Type;

export const UpdateVpcEndpointResponseContent =
  CreateVpcEndpointResponseContent;

export type UpdateVpcEndpointResponseContent =
  typeof UpdateVpcEndpointResponseContent.Type;

export const DeleteVpcEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcEndpointSummary: VpcEndpointSummary,
    }),
  );

export type DeleteVpcEndpointResponseContent =
  typeof DeleteVpcEndpointResponseContent.Type;

export const ListVpcEndpointsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpcEndpointSummaryList: Schema_Array(VpcEndpointSummary),
      NextToken: Schema_String,
    }),
);

export type ListVpcEndpointsResponseContent =
  typeof ListVpcEndpointsResponseContent.Type;

export const ListVpcEndpointsForDomainResponseContent =
  ListVpcEndpointsResponseContent;

export type ListVpcEndpointsForDomainResponseContent =
  typeof ListVpcEndpointsForDomainResponseContent.Type;

export const DescribeDomainNodesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainNodesStatusList: optionalKey(
        optionalRestJsonMember(Schema_Array(DomainNodesStatus)),
      ),
    }),
  );

export type DescribeDomainNodesResponseContent =
  typeof DescribeDomainNodesResponseContent.Type;

export const DescribeInsightDetailsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Entity: InsightEntity,
      InsightId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_9,
      ),
      ShowHtmlContent: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type DescribeInsightDetailsRequest =
  typeof DescribeInsightDetailsRequest.Type;

export const ListInsightsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Entity: InsightEntity,
    TimeRange: optionalKey(optionalRestJsonMember(InsightTimeRange)),
    SortOrder: optionalKey(optionalRestJsonMember(InsightSortOrder)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListInsightsRequest = typeof ListInsightsRequest.Type;

export const DescribeInsightDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Fields: Schema_Array(InsightField),
    }),
  );

export type DescribeInsightDetailsResponseContent =
  typeof DescribeInsightDetailsResponseContent.Type;

export const DescribePackagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(
      optionalRestJsonMember(Schema_Array(DescribePackagesFilter)),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribePackagesRequest = typeof DescribePackagesRequest.Type;

export const DescribeReservedInstanceOfferingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      ReservedInstanceOfferings: optionalKey(
        optionalRestJsonMember(Schema_Array(ReservedInstanceOffering)),
      ),
    }),
  );

export type DescribeReservedInstanceOfferingsResponseContent =
  typeof DescribeReservedInstanceOfferingsResponseContent.Type;

export const DescribeReservedInstancesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      ReservedInstances: optionalKey(
        optionalRestJsonMember(Schema_Array(ReservedInstance)),
      ),
    }),
  );

export type DescribeReservedInstancesResponseContent =
  typeof DescribeReservedInstancesResponseContent.Type;

export const DescribeVpcEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcEndpoints: Schema_Array(VpcEndpoint),
      VpcEndpointErrors: Schema_Array(VpcEndpointError),
    }),
  );

export type DescribeVpcEndpointsResponseContent =
  typeof DescribeVpcEndpointsResponseContent.Type;

export const RegisterCapabilityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationId: Schema_String.check(schemaPattern_7),
    capabilityName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(30),
      schemaPattern_19,
    ),
    capabilityConfig: CapabilityBaseRequestConfig,
  }),
);

export type RegisterCapabilityRequest = typeof RegisterCapabilityRequest.Type;

export const RegisterCapabilityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      capabilityName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(30),
            schemaPattern_19,
          ),
        ),
      ),
      applicationId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      status: optionalKey(optionalRestJsonMember(CapabilityStatus)),
      capabilityConfig: optionalKey(
        optionalRestJsonMember(CapabilityBaseResponseConfig),
      ),
    }),
  );

export type RegisterCapabilityResponseContent =
  typeof RegisterCapabilityResponseContent.Type;

export const GetCapabilityResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      capabilityName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(30),
            schemaPattern_19,
          ),
        ),
      ),
      applicationId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      status: optionalKey(optionalRestJsonMember(CapabilityStatus)),
      capabilityConfig: optionalKey(
        optionalRestJsonMember(CapabilityExtendedResponseConfig),
      ),
      failures: optionalKey(
        optionalRestJsonMember(Schema_Array(CapabilityFailure)),
      ),
    }),
);

export type GetCapabilityResponseContent =
  typeof GetCapabilityResponseContent.Type;

export const InsightFeedbackRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Entity: InsightFeedbackEntity,
    InsightId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_9,
    ),
    Thumbs: InsightFeedbackThumbs,
    FeedbackText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1000)),
      ),
    ),
  }),
);

export type InsightFeedbackRequest = typeof InsightFeedbackRequest.Type;

export const ListInsightsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Insights: optionalKey(optionalRestJsonMember(Schema_Array(Insight))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListInsightsResponseContent =
  typeof ListInsightsResponseContent.Type;

export const ListScheduledActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ScheduledActions: optionalKey(
        optionalRestJsonMember(Schema_Array(ScheduledAction)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListScheduledActionsResponseContent =
  typeof ListScheduledActionsResponseContent.Type;

export const UpdateScheduledActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ScheduledAction: optionalKey(optionalRestJsonMember(ScheduledAction)),
    }),
  );

export type UpdateScheduledActionResponseContent =
  typeof UpdateScheduledActionResponseContent.Type;

export const UpdateCloneRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    TrafficSplitOptions: optionalKey(
      optionalRestJsonMember(TrafficSplitRequestOptions),
    ),
    CutoverOptions: optionalKey(optionalRestJsonMember(CutoverRequestOptions)),
    RetentionOptions: optionalKey(optionalRestJsonMember(RetentionOptions)),
  }),
);

export type UpdateCloneRequest = typeof UpdateCloneRequest.Type;

export const ClonedBlueGreenOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RetentionOptions: optionalKey(optionalRestJsonMember(RetentionOptions)),
  }).annotate({ identifier: "ClonedBlueGreenOptions" }),
);

export type ClonedBlueGreenOptions = typeof ClonedBlueGreenOptions.Type;

export const UpdateCloneResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    ChangeId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_9,
    ),
    CutoverOptions: optionalKey(optionalRestJsonMember(CutoverOptions)),
    TrafficSplitOptions: optionalKey(
      optionalRestJsonMember(TrafficSplitOptions),
    ),
    RetentionOptions: optionalKey(optionalRestJsonMember(RetentionOptions)),
  }),
);

export type UpdateCloneResponseContent = typeof UpdateCloneResponseContent.Type;

export const InboundConnection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocalDomainInfo: optionalKey(
      optionalRestJsonMember(DomainInformationContainer),
    ),
    RemoteDomainInfo: optionalKey(
      optionalRestJsonMember(DomainInformationContainer),
    ),
    ConnectionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    ConnectionStatus: optionalKey(
      optionalRestJsonMember(InboundConnectionStatus),
    ),
    ConnectionMode: optionalKey(optionalRestJsonMember(ConnectionMode)),
  }).annotate({ identifier: "InboundConnection" }),
);

export type InboundConnection = typeof InboundConnection.Type;

export const AdvancedSecurityOptionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      InternalUserDatabaseEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      MasterUserOptions: optionalKey(optionalRestJsonMember(MasterUserOptions)),
      SAMLOptions: optionalKey(optionalRestJsonMember(SAMLOptionsInput)),
      JWTOptions: optionalKey(optionalRestJsonMember(JWTOptionsInput)),
      IAMFederationOptions: optionalKey(
        optionalRestJsonMember(IAMFederationOptionsInput),
      ),
      AnonymousAuthEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "AdvancedSecurityOptionsInput" }),
);

export type AdvancedSecurityOptionsInput =
  typeof AdvancedSecurityOptionsInput.Type;

export const AdvancedSecurityOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    InternalUserDatabaseEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    SAMLOptions: optionalKey(optionalRestJsonMember(SAMLOptionsOutput)),
    JWTOptions: optionalKey(optionalRestJsonMember(JWTOptionsOutput)),
    IAMFederationOptions: optionalKey(
      optionalRestJsonMember(IAMFederationOptionsOutput),
    ),
    AnonymousAuthDisableDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AnonymousAuthEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AdvancedSecurityOptions" }),
);

export type AdvancedSecurityOptions = typeof AdvancedSecurityOptions.Type;

export const OffPeakWindowOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    OffPeakWindow: optionalKey(optionalRestJsonMember(OffPeakWindow)),
  }).annotate({ identifier: "OffPeakWindowOptions" }),
);

export type OffPeakWindowOptions = typeof OffPeakWindowOptions.Type;

export const AIMLOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NaturalLanguageQueryGenerationOptions: optionalKey(
      optionalRestJsonMember(NaturalLanguageQueryGenerationOptionsInput),
    ),
    S3VectorsEngine: optionalKey(optionalRestJsonMember(S3VectorsEngine)),
    ServerlessVectorAcceleration: optionalKey(
      optionalRestJsonMember(ServerlessVectorAcceleration),
    ),
  }).annotate({ identifier: "AIMLOptionsInput" }),
);

export type AIMLOptionsInput = typeof AIMLOptionsInput.Type;

export const IngestionJobDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IngestionJobId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(64),
          schemaPattern_10,
        ),
      ),
    ),
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_29,
        ),
      ),
    ),
    DomainArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_5,
        ),
      ),
    ),
    DomainName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(28),
          schemaPattern,
        ),
      ),
    ),
    IngestionJobName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(32),
          schemaPattern_11,
        ),
      ),
    ),
    IndexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_15,
        ),
      ),
    ),
    FailureIndexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_15,
        ),
      ),
    ),
    Source: optionalKey(optionalRestJsonMember(IngestionJobSource)),
    Status: optionalKey(optionalRestJsonMember(IngestionJobStatus)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(IngestionState)),
    Statistics: optionalKey(optionalRestJsonMember(IngestionStatistics)),
    FailureReasons: optionalKey(
      optionalRestJsonMember(
        Schema_Array(IngestionIssue).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    ActiveAlerts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(IngestionIssue).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "IngestionJobDetail" }),
);

export type IngestionJobDetail = typeof IngestionJobDetail.Type;

export const ConnectionProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Endpoint: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_31)),
    ),
    CrossClusterSearch: optionalKey(
      optionalRestJsonMember(CrossClusterSearchConnectionProperties),
    ),
  }).annotate({ identifier: "ConnectionProperties" }),
);

export type ConnectionProperties = typeof ConnectionProperties.Type;

export const DryRunProgressStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRunId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_9,
    ),
    DryRunStatus: Schema_String,
    CreationDate: Schema_String,
    UpdateDate: Schema_String,
    ValidationFailures: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationFailure)),
    ),
    AcceptedWarnings: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "DryRunProgressStatus" }),
);

export type DryRunProgressStatus = typeof DryRunProgressStatus.Type;

export const EnvironmentInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZoneInformation: optionalKey(
      optionalRestJsonMember(Schema_Array(AvailabilityZoneInfo)),
    ),
  }).annotate({ identifier: "EnvironmentInfo" }),
);

export type EnvironmentInfo = typeof EnvironmentInfo.Type;

export const MigrationOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: MigrationSource,
    workspace: MigrationWorkspace,
    exportOptions: optionalKey(optionalRestJsonMember(ExportOptions)),
    conflictResolution: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MigrationOptions" }),
);

export type MigrationOptions = typeof MigrationOptions.Type;

export const CatalogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ServiceManagedS3Tables: ServiceManagedS3TablesCatalog,
      }).annotate({ title: "ServiceManagedS3Tables" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CatalogConfiguration" }),
);

export type CatalogConfiguration = typeof CatalogConfiguration.Type;

export const AutoTuneMaintenanceSchedule = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StartAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Duration: optionalKey(optionalRestJsonMember(Duration)),
      CronExpressionForRecurrence: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "AutoTuneMaintenanceSchedule" }),
);

export type AutoTuneMaintenanceSchedule =
  typeof AutoTuneMaintenanceSchedule.Type;

export const AIMLOptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NaturalLanguageQueryGenerationOptions: optionalKey(
      optionalRestJsonMember(NaturalLanguageQueryGenerationOptionsOutput),
    ),
    S3VectorsEngine: optionalKey(optionalRestJsonMember(S3VectorsEngine)),
    ServerlessVectorAcceleration: optionalKey(
      optionalRestJsonMember(ServerlessVectorAcceleration),
    ),
  }).annotate({ identifier: "AIMLOptionsOutput" }),
);

export type AIMLOptionsOutput = typeof AIMLOptionsOutput.Type;

export const IngestionStreamS3Source = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SqsArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_44,
    ),
    Buckets: optionalKey(
      optionalRestJsonMember(
        Schema_Array(IngestionStreamBucketConfig).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "IngestionStreamS3Source" }),
);

export type IngestionStreamS3Source = typeof IngestionStreamS3Source.Type;

export const AutoTuneDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScheduledAutoTuneDetails: optionalKey(
      optionalRestJsonMember(ScheduledAutoTuneDetails),
    ),
  }).annotate({ identifier: "AutoTuneDetails" }),
);

export type AutoTuneDetails = typeof AutoTuneDetails.Type;

export const ClonedBlueGreenUpgradeDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrafficSplit: optionalKey(optionalRestJsonMember(TrafficPercents)),
      ScheduledAction: optionalKey(
        optionalRestJsonMember(ClonedBlueGreenScheduledAction),
      ),
      RetentionInHours: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "ClonedBlueGreenUpgradeDetails" }),
);

export type ClonedBlueGreenUpgradeDetails =
  typeof ClonedBlueGreenUpgradeDetails.Type;

export const VersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: Schema_String.check(
      isMinCodePoints(14),
      isMaxCodePoints(18),
      schemaPattern_13,
    ),
    Status: OptionStatus,
  }).annotate({ identifier: "VersionStatus" }),
);

export type VersionStatus = typeof VersionStatus.Type;

export const EBSOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: EBSOptions,
    Status: OptionStatus,
  }).annotate({ identifier: "EBSOptionsStatus" }),
);

export type EBSOptionsStatus = typeof EBSOptionsStatus.Type;

export const AccessPoliciesStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(102400),
      schemaPattern_4,
    ),
    Status: OptionStatus,
  }).annotate({ identifier: "AccessPoliciesStatus" }),
);

export type AccessPoliciesStatus = typeof AccessPoliciesStatus.Type;

export const IPAddressTypeStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: IPAddressType,
    Status: OptionStatus,
  }).annotate({ identifier: "IPAddressTypeStatus" }),
);

export type IPAddressTypeStatus = typeof IPAddressTypeStatus.Type;

export const SnapshotOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: SnapshotOptions,
    Status: OptionStatus,
  }).annotate({ identifier: "SnapshotOptionsStatus" }),
);

export type SnapshotOptionsStatus = typeof SnapshotOptionsStatus.Type;

export const VPCDerivedInfoStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: VPCDerivedInfo,
    Status: OptionStatus,
  }).annotate({ identifier: "VPCDerivedInfoStatus" }),
);

export type VPCDerivedInfoStatus = typeof VPCDerivedInfoStatus.Type;

export const CognitoOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: CognitoOptions,
    Status: OptionStatus,
  }).annotate({ identifier: "CognitoOptionsStatus" }),
);

export type CognitoOptionsStatus = typeof CognitoOptionsStatus.Type;

export const EncryptionAtRestOptionsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Options: EncryptionAtRestOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "EncryptionAtRestOptionsStatus" }),
);

export type EncryptionAtRestOptionsStatus =
  typeof EncryptionAtRestOptionsStatus.Type;

export const NodeToNodeEncryptionOptionsStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Options: NodeToNodeEncryptionOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "NodeToNodeEncryptionOptionsStatus" }),
  );

export type NodeToNodeEncryptionOptionsStatus =
  typeof NodeToNodeEncryptionOptionsStatus.Type;

export const AdvancedOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: AdvancedOptions,
    Status: OptionStatus,
  }).annotate({ identifier: "AdvancedOptionsStatus" }),
);

export type AdvancedOptionsStatus = typeof AdvancedOptionsStatus.Type;

export const LogPublishingOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: optionalKey(optionalRestJsonMember(LogPublishingOptions)),
    Status: optionalKey(optionalRestJsonMember(OptionStatus)),
  }).annotate({ identifier: "LogPublishingOptionsStatus" }),
);

export type LogPublishingOptionsStatus = typeof LogPublishingOptionsStatus.Type;

export const DomainEndpointOptionsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Options: DomainEndpointOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "DomainEndpointOptionsStatus" }),
);

export type DomainEndpointOptionsStatus =
  typeof DomainEndpointOptionsStatus.Type;

export const IdentityCenterOptionsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Options: IdentityCenterOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "IdentityCenterOptionsStatus" }),
);

export type IdentityCenterOptionsStatus =
  typeof IdentityCenterOptionsStatus.Type;

export const SoftwareUpdateOptionsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Options: optionalKey(optionalRestJsonMember(SoftwareUpdateOptions)),
      Status: optionalKey(optionalRestJsonMember(OptionStatus)),
    }).annotate({ identifier: "SoftwareUpdateOptionsStatus" }),
);

export type SoftwareUpdateOptionsStatus =
  typeof SoftwareUpdateOptionsStatus.Type;

export const DeploymentStrategyOptionsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Options: DeploymentStrategyOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "DeploymentStrategyOptionsStatus" }),
);

export type DeploymentStrategyOptionsStatus =
  typeof DeploymentStrategyOptionsStatus.Type;

export const AutomatedSnapshotPauseOptionsStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Options: AutomatedSnapshotPauseOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "AutomatedSnapshotPauseOptionsStatus" }),
  );

export type AutomatedSnapshotPauseOptionsStatus =
  typeof AutomatedSnapshotPauseOptionsStatus.Type;

export const UseCaseStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: DomainUseCase,
    Status: OptionStatus,
  }).annotate({ identifier: "UseCaseStatus" }),
);

export type UseCaseStatus = typeof UseCaseStatus.Type;

export const EngineModeStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: EngineMode,
    Status: OptionStatus,
  }).annotate({ identifier: "EngineModeStatus" }),
);

export type EngineModeStatus = typeof EngineModeStatus.Type;

export const Limits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StorageTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(StorageType)),
    ),
    InstanceLimits: optionalKey(optionalRestJsonMember(InstanceLimits)),
    AdditionalLimits: optionalKey(
      optionalRestJsonMember(Schema_Array(AdditionalLimit)),
    ),
  }).annotate({ identifier: "Limits" }),
);

export type Limits = typeof Limits.Type;

export const DivergentItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    Fields: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DivergentField).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "DivergentItem" }),
);

export type DivergentItem = typeof DivergentItem.Type;

export const ClusterConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceType: optionalKey(
      optionalRestJsonMember(OpenSearchPartitionInstanceType),
    ),
    InstanceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DedicatedMasterEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ZoneAwarenessEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ZoneAwarenessConfig: optionalKey(
      optionalRestJsonMember(ZoneAwarenessConfig),
    ),
    DedicatedMasterType: optionalKey(
      optionalRestJsonMember(OpenSearchPartitionInstanceType),
    ),
    DedicatedMasterCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    WarmEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    WarmType: optionalKey(
      optionalRestJsonMember(OpenSearchWarmPartitionInstanceType),
    ),
    WarmCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ColdStorageOptions: optionalKey(optionalRestJsonMember(ColdStorageOptions)),
    MultiAZWithStandbyEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    NodeOptions: optionalKey(optionalRestJsonMember(Schema_Array(NodeOption))),
  }).annotate({ identifier: "ClusterConfig" }),
);

export type ClusterConfig = typeof ClusterConfig.Type;

export const GetUpgradeHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpgradeHistories: optionalKey(
        optionalRestJsonMember(Schema_Array(UpgradeHistory)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetUpgradeHistoryResponseContent =
  typeof GetUpgradeHistoryResponseContent.Type;

export const ListDataSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataSources: optionalKey(
        optionalRestJsonMember(Schema_Array(DataSourceDetails)),
      ),
    }),
);

export type ListDataSourcesResponseContent =
  typeof ListDataSourcesResponseContent.Type;

export const ListDirectQueryDataSourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      DirectQueryDataSources: optionalKey(
        optionalRestJsonMember(Schema_Array(DirectQueryDataSource)),
      ),
    }),
  );

export type ListDirectQueryDataSourcesResponseContent =
  typeof ListDirectQueryDataSourcesResponseContent.Type;

export const AssociatePackageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainPackageDetails: optionalKey(
        optionalRestJsonMember(DomainPackageDetails),
      ),
    }),
);

export type AssociatePackageResponseContent =
  typeof AssociatePackageResponseContent.Type;

export const AssociatePackagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainPackageDetailsList: optionalKey(
        optionalRestJsonMember(Schema_Array(DomainPackageDetails)),
      ),
    }),
  );

export type AssociatePackagesResponseContent =
  typeof AssociatePackagesResponseContent.Type;

export const DissociatePackageResponseContent = AssociatePackageResponseContent;

export type DissociatePackageResponseContent =
  typeof DissociatePackageResponseContent.Type;

export const DissociatePackagesResponseContent =
  AssociatePackagesResponseContent;

export type DissociatePackagesResponseContent =
  typeof DissociatePackagesResponseContent.Type;

export const ListDomainsForPackageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainPackageDetailsList: optionalKey(
        optionalRestJsonMember(Schema_Array(DomainPackageDetails)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDomainsForPackageResponseContent =
  typeof ListDomainsForPackageResponseContent.Type;

export const ListPackagesForDomainResponseContent =
  ListDomainsForPackageResponseContent;

export type ListPackagesForDomainResponseContent =
  typeof ListPackagesForDomainResponseContent.Type;

export const AssociatePackagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageList: Schema_Array(PackageDetailsForAssociation),
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
  }),
);

export type AssociatePackagesRequest = typeof AssociatePackagesRequest.Type;

export const CreatePackageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PackageDetails: optionalKey(optionalRestJsonMember(PackageDetails)),
    }),
);

export type CreatePackageResponseContent =
  typeof CreatePackageResponseContent.Type;

export const DeletePackageResponseContent = CreatePackageResponseContent;

export type DeletePackageResponseContent =
  typeof DeletePackageResponseContent.Type;

export const DescribePackagesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PackageDetailsList: optionalKey(
        optionalRestJsonMember(Schema_Array(PackageDetails)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribePackagesResponseContent =
  typeof DescribePackagesResponseContent.Type;

export const UpdatePackageResponseContent = CreatePackageResponseContent;

export type UpdatePackageResponseContent =
  typeof UpdatePackageResponseContent.Type;

export const GetPackageVersionHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PackageID: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      PackageVersionHistoryList: optionalKey(
        optionalRestJsonMember(Schema_Array(PackageVersionHistory)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetPackageVersionHistoryResponseContent =
  typeof GetPackageVersionHistoryResponseContent.Type;

export const DeploymentStrategyOverrideOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeploymentStrategy: DeploymentStrategyOverride,
      ClonedBlueGreenOptions: optionalKey(
        optionalRestJsonMember(ClonedBlueGreenOptions),
      ),
    }).annotate({ identifier: "DeploymentStrategyOverrideOptions" }),
  );

export type DeploymentStrategyOverrideOptions =
  typeof DeploymentStrategyOverrideOptions.Type;

export const AcceptInboundConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Connection: optionalKey(optionalRestJsonMember(InboundConnection)),
    }),
  );

export type AcceptInboundConnectionResponseContent =
  typeof AcceptInboundConnectionResponseContent.Type;

export const DeleteInboundConnectionResponseContent =
  AcceptInboundConnectionResponseContent;

export type DeleteInboundConnectionResponseContent =
  typeof DeleteInboundConnectionResponseContent.Type;

export const DescribeInboundConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Connections: optionalKey(
        optionalRestJsonMember(Schema_Array(InboundConnection)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeInboundConnectionsResponseContent =
  typeof DescribeInboundConnectionsResponseContent.Type;

export const RejectInboundConnectionResponseContent =
  AcceptInboundConnectionResponseContent;

export type RejectInboundConnectionResponseContent =
  typeof RejectInboundConnectionResponseContent.Type;

export const AdvancedSecurityOptionsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Options: AdvancedSecurityOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "AdvancedSecurityOptionsStatus" }),
);

export type AdvancedSecurityOptionsStatus =
  typeof AdvancedSecurityOptionsStatus.Type;

export const OffPeakWindowOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: optionalKey(optionalRestJsonMember(OffPeakWindowOptions)),
    Status: optionalKey(optionalRestJsonMember(OptionStatus)),
  }).annotate({ identifier: "OffPeakWindowOptionsStatus" }),
);

export type OffPeakWindowOptionsStatus = typeof OffPeakWindowOptionsStatus.Type;

export const CreateIngestionJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IngestionJobDetail: optionalKey(
        optionalRestJsonMember(IngestionJobDetail),
      ),
    }),
  );

export type CreateIngestionJobResponseContent =
  typeof CreateIngestionJobResponseContent.Type;

export const GetIngestionJobResponseContent = CreateIngestionJobResponseContent;

export type GetIngestionJobResponseContent =
  typeof GetIngestionJobResponseContent.Type;

export const CreateOutboundConnectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LocalDomainInfo: DomainInformationContainer,
      RemoteDomainInfo: DomainInformationContainer,
      ConnectionAlias: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(100),
        schemaPattern_17,
      ),
      ConnectionMode: optionalKey(optionalRestJsonMember(ConnectionMode)),
      ConnectionProperties: optionalKey(
        optionalRestJsonMember(ConnectionProperties),
      ),
    }),
);

export type CreateOutboundConnectionRequest =
  typeof CreateOutboundConnectionRequest.Type;

export const CreateOutboundConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalDomainInfo: optionalKey(
        optionalRestJsonMember(DomainInformationContainer),
      ),
      RemoteDomainInfo: optionalKey(
        optionalRestJsonMember(DomainInformationContainer),
      ),
      ConnectionAlias: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(2),
            isMaxCodePoints(100),
            schemaPattern_17,
          ),
        ),
      ),
      ConnectionStatus: optionalKey(
        optionalRestJsonMember(OutboundConnectionStatus),
      ),
      ConnectionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      ConnectionMode: optionalKey(optionalRestJsonMember(ConnectionMode)),
      ConnectionProperties: optionalKey(
        optionalRestJsonMember(ConnectionProperties),
      ),
    }),
  );

export type CreateOutboundConnectionResponseContent =
  typeof CreateOutboundConnectionResponseContent.Type;

export const OutboundConnection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocalDomainInfo: optionalKey(
      optionalRestJsonMember(DomainInformationContainer),
    ),
    RemoteDomainInfo: optionalKey(
      optionalRestJsonMember(DomainInformationContainer),
    ),
    ConnectionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    ConnectionAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(100),
          schemaPattern_17,
        ),
      ),
    ),
    ConnectionStatus: optionalKey(
      optionalRestJsonMember(OutboundConnectionStatus),
    ),
    ConnectionMode: optionalKey(optionalRestJsonMember(ConnectionMode)),
    ConnectionProperties: optionalKey(
      optionalRestJsonMember(ConnectionProperties),
    ),
  }).annotate({ identifier: "OutboundConnection" }),
);

export type OutboundConnection = typeof OutboundConnection.Type;

export const DescribeDomainHealthResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainState: optionalKey(optionalRestJsonMember(DomainState)),
      AvailabilityZoneCount: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
      ActiveAvailabilityZoneCount: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
      StandByAvailabilityZoneCount: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
      DataNodeCount: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
      DedicatedMaster: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      MasterEligibleNodeCount: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
      WarmNodeCount: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
      MasterNode: optionalKey(optionalRestJsonMember(MasterNodeStatus)),
      ClusterHealth: optionalKey(optionalRestJsonMember(DomainHealth)),
      TotalShards: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
      TotalUnAssignedShards: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
      EnvironmentInformation: optionalKey(
        optionalRestJsonMember(Schema_Array(EnvironmentInfo)),
      ),
    }),
  );

export type DescribeDomainHealthResponseContent =
  typeof DescribeDomainHealthResponseContent.Type;

export const StartMigrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationId: Schema_String.check(schemaPattern_7),
    migrationOptions: MigrationOptions,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type StartMigrationRequest = typeof StartMigrationRequest.Type;

export const CatalogOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    Catalog: optionalKey(optionalRestJsonMember(CatalogConfiguration)),
  }).annotate({ identifier: "CatalogOptions" }),
);

export type CatalogOptions = typeof CatalogOptions.Type;

export const AutoTuneOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DesiredState: optionalKey(optionalRestJsonMember(AutoTuneDesiredState)),
    MaintenanceSchedules: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AutoTuneMaintenanceSchedule).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    ),
    UseOffPeakWindow: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AutoTuneOptionsInput" }),
);

export type AutoTuneOptionsInput = typeof AutoTuneOptionsInput.Type;

export const AutoTuneOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DesiredState: optionalKey(optionalRestJsonMember(AutoTuneDesiredState)),
    RollbackOnDisable: optionalKey(optionalRestJsonMember(RollbackOnDisable)),
    MaintenanceSchedules: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AutoTuneMaintenanceSchedule).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    ),
    UseOffPeakWindow: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AutoTuneOptions" }),
);

export type AutoTuneOptions = typeof AutoTuneOptions.Type;

export const AIMLOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: optionalKey(optionalRestJsonMember(AIMLOptionsOutput)),
    Status: optionalKey(optionalRestJsonMember(OptionStatus)),
  }).annotate({ identifier: "AIMLOptionsStatus" }),
);

export type AIMLOptionsStatus = typeof AIMLOptionsStatus.Type;

export const IngestionStreamSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3: IngestionStreamS3Source,
  }).annotate({ identifier: "IngestionStreamSource" }),
);

export type IngestionStreamSource = typeof IngestionStreamSource.Type;

export const AutoTune = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoTuneType: optionalKey(optionalRestJsonMember(AutoTuneType)),
    AutoTuneDetails: optionalKey(optionalRestJsonMember(AutoTuneDetails)),
  }).annotate({ identifier: "AutoTune" }),
);

export type AutoTune = typeof AutoTune.Type;

export const ChangeProgressStatusDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChangeId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_9,
          ),
        ),
      ),
      StartTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(OverallChangeStatus)),
      PendingProperties: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      CompletedProperties: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      TotalNumberOfStages: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      ChangeProgressStages: optionalKey(
        optionalRestJsonMember(Schema_Array(ChangeProgressStage)),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ConfigChangeStatus: optionalKey(
        optionalRestJsonMember(ConfigChangeStatus),
      ),
      InitiatedBy: optionalKey(optionalRestJsonMember(InitiatedBy)),
      ClonedBlueGreenUpgradeDetails: optionalKey(
        optionalRestJsonMember(ClonedBlueGreenUpgradeDetails),
      ),
      ValidationFailures: optionalKey(
        optionalRestJsonMember(Schema_Array(ValidationFailure)),
      ),
      AcceptedWarnings: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(25)),
        ),
      ),
    }).annotate({ identifier: "ChangeProgressStatusDetails" }),
);

export type ChangeProgressStatusDetails =
  typeof ChangeProgressStatusDetails.Type;

export const LimitsByRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Limits).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "LimitsByRole",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LimitsByRole = typeof LimitsByRole.Type;

export const DiffItems = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceOnly: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ).check(isMinLength(0), isMaxLength(1000)),
      ),
    ),
    TargetOnly: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ).check(isMinLength(0), isMaxLength(1000)),
      ),
    ),
    Diverged: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DivergentItem).check(isMinLength(0), isMaxLength(1000)),
      ),
    ),
  }).annotate({ identifier: "DiffItems" }),
);

export type DiffItems = typeof DiffItems.Type;

export const ClusterConfigStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: ClusterConfig,
    Status: OptionStatus,
  }).annotate({ identifier: "ClusterConfigStatus" }),
);

export type ClusterConfigStatus = typeof ClusterConfigStatus.Type;

export const UpgradeDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    TargetVersion: Schema_String.check(
      isMinCodePoints(14),
      isMaxCodePoints(18),
      schemaPattern_13,
    ),
    PerformCheckOnly: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    AdvancedOptions: optionalKey(optionalRestJsonMember(AdvancedOptions)),
    DeploymentStrategyOptions: optionalKey(
      optionalRestJsonMember(DeploymentStrategyOverrideOptions),
    ),
  }),
);

export type UpgradeDomainRequest = typeof UpgradeDomainRequest.Type;

export const UpgradeDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UpgradeId: optionalKey(optionalRestJsonMember(Schema_String)),
      DomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(28),
            schemaPattern,
          ),
        ),
      ),
      TargetVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(14),
            isMaxCodePoints(18),
            schemaPattern_13,
          ),
        ),
      ),
      PerformCheckOnly: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      AdvancedOptions: optionalKey(optionalRestJsonMember(AdvancedOptions)),
      DeploymentStrategyOptions: optionalKey(
        optionalRestJsonMember(DeploymentStrategyOverrideOptions),
      ),
      ChangeProgressDetails: optionalKey(
        optionalRestJsonMember(ChangeProgressDetails),
      ),
    }),
);

export type UpgradeDomainResponseContent =
  typeof UpgradeDomainResponseContent.Type;

export const DeleteOutboundConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Connection: optionalKey(optionalRestJsonMember(OutboundConnection)),
    }),
  );

export type DeleteOutboundConnectionResponseContent =
  typeof DeleteOutboundConnectionResponseContent.Type;

export const DescribeOutboundConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Connections: optionalKey(
        optionalRestJsonMember(Schema_Array(OutboundConnection)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeOutboundConnectionsResponseContent =
  typeof DescribeOutboundConnectionsResponseContent.Type;

export const DomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    ARN: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    Created: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Deleted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Endpoint: optionalKey(optionalRestJsonMember(Schema_String)),
    EndpointV2: optionalKey(optionalRestJsonMember(Schema_String)),
    Endpoints: optionalKey(optionalRestJsonMember(EndpointsMap)),
    DomainEndpointV2HostedZoneId: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Processing: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    UpgradeProcessing: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    EngineVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(14),
          isMaxCodePoints(18),
          schemaPattern_13,
        ),
      ),
    ),
    ClusterConfig: ClusterConfig,
    EBSOptions: optionalKey(optionalRestJsonMember(EBSOptions)),
    AccessPolicies: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(102400),
          schemaPattern_4,
        ),
      ),
    ),
    IPAddressType: optionalKey(optionalRestJsonMember(IPAddressType)),
    SnapshotOptions: optionalKey(optionalRestJsonMember(SnapshotOptions)),
    VPCOptions: optionalKey(optionalRestJsonMember(VPCDerivedInfo)),
    CognitoOptions: optionalKey(optionalRestJsonMember(CognitoOptions)),
    EncryptionAtRestOptions: optionalKey(
      optionalRestJsonMember(EncryptionAtRestOptions),
    ),
    NodeToNodeEncryptionOptions: optionalKey(
      optionalRestJsonMember(NodeToNodeEncryptionOptions),
    ),
    AdvancedOptions: optionalKey(optionalRestJsonMember(AdvancedOptions)),
    LogPublishingOptions: optionalKey(
      optionalRestJsonMember(LogPublishingOptions),
    ),
    CatalogOptions: optionalKey(optionalRestJsonMember(CatalogOptions)),
    ServiceSoftwareOptions: optionalKey(
      optionalRestJsonMember(ServiceSoftwareOptions),
    ),
    DomainEndpointOptions: optionalKey(
      optionalRestJsonMember(DomainEndpointOptions),
    ),
    AdvancedSecurityOptions: optionalKey(
      optionalRestJsonMember(AdvancedSecurityOptions),
    ),
    IdentityCenterOptions: optionalKey(
      optionalRestJsonMember(IdentityCenterOptions),
    ),
    AutoTuneOptions: optionalKey(optionalRestJsonMember(AutoTuneOptionsOutput)),
    ChangeProgressDetails: optionalKey(
      optionalRestJsonMember(ChangeProgressDetails),
    ),
    OffPeakWindowOptions: optionalKey(
      optionalRestJsonMember(OffPeakWindowOptions),
    ),
    SoftwareUpdateOptions: optionalKey(
      optionalRestJsonMember(SoftwareUpdateOptions),
    ),
    DomainProcessingStatus: optionalKey(
      optionalRestJsonMember(DomainProcessingStatusType),
    ),
    ModifyingProperties: optionalKey(
      optionalRestJsonMember(Schema_Array(ModifyingProperties)),
    ),
    AIMLOptions: optionalKey(optionalRestJsonMember(AIMLOptionsOutput)),
    DeploymentStrategyOptions: optionalKey(
      optionalRestJsonMember(DeploymentStrategyOptions),
    ),
    AutomatedSnapshotPauseOptions: optionalKey(
      optionalRestJsonMember(AutomatedSnapshotPauseOptions),
    ),
    UseCase: optionalKey(optionalRestJsonMember(DomainUseCase)),
    EngineMode: optionalKey(optionalRestJsonMember(EngineMode)),
  }).annotate({ identifier: "DomainStatus" }),
);

export type DomainStatus = typeof DomainStatus.Type;

export const CatalogOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: optionalKey(optionalRestJsonMember(CatalogOptions)),
    Status: optionalKey(optionalRestJsonMember(OptionStatus)),
  }).annotate({ identifier: "CatalogOptionsStatus" }),
);

export type CatalogOptionsStatus = typeof CatalogOptionsStatus.Type;

export const CreateDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    EngineVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(14),
          isMaxCodePoints(18),
          schemaPattern_13,
        ),
      ),
    ),
    ClusterConfig: optionalKey(optionalRestJsonMember(ClusterConfig)),
    EBSOptions: optionalKey(optionalRestJsonMember(EBSOptions)),
    AccessPolicies: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(102400),
          schemaPattern_4,
        ),
      ),
    ),
    IPAddressType: optionalKey(optionalRestJsonMember(IPAddressType)),
    SnapshotOptions: optionalKey(optionalRestJsonMember(SnapshotOptions)),
    VPCOptions: optionalKey(optionalRestJsonMember(VPCOptions)),
    CognitoOptions: optionalKey(optionalRestJsonMember(CognitoOptions)),
    EncryptionAtRestOptions: optionalKey(
      optionalRestJsonMember(EncryptionAtRestOptions),
    ),
    NodeToNodeEncryptionOptions: optionalKey(
      optionalRestJsonMember(NodeToNodeEncryptionOptions),
    ),
    AdvancedOptions: optionalKey(optionalRestJsonMember(AdvancedOptions)),
    LogPublishingOptions: optionalKey(
      optionalRestJsonMember(LogPublishingOptions),
    ),
    CatalogOptions: optionalKey(optionalRestJsonMember(CatalogOptions)),
    DomainEndpointOptions: optionalKey(
      optionalRestJsonMember(DomainEndpointOptions),
    ),
    AdvancedSecurityOptions: optionalKey(
      optionalRestJsonMember(AdvancedSecurityOptionsInput),
    ),
    IdentityCenterOptions: optionalKey(
      optionalRestJsonMember(IdentityCenterOptionsInput),
    ),
    TagList: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    AutoTuneOptions: optionalKey(optionalRestJsonMember(AutoTuneOptionsInput)),
    OffPeakWindowOptions: optionalKey(
      optionalRestJsonMember(OffPeakWindowOptions),
    ),
    SoftwareUpdateOptions: optionalKey(
      optionalRestJsonMember(SoftwareUpdateOptions),
    ),
    AIMLOptions: optionalKey(optionalRestJsonMember(AIMLOptionsInput)),
    DeploymentStrategyOptions: optionalKey(
      optionalRestJsonMember(DeploymentStrategyOptions),
    ),
    AutomatedSnapshotPauseOptions: optionalKey(
      optionalRestJsonMember(AutomatedSnapshotPauseRequestOptions),
    ),
    UseCase: optionalKey(optionalRestJsonMember(DomainUseCase)),
    EngineMode: optionalKey(optionalRestJsonMember(EngineMode)),
  }),
);

export type CreateDomainRequest = typeof CreateDomainRequest.Type;

export const UpdateDomainConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    ClusterConfig: optionalKey(optionalRestJsonMember(ClusterConfig)),
    EBSOptions: optionalKey(optionalRestJsonMember(EBSOptions)),
    SnapshotOptions: optionalKey(optionalRestJsonMember(SnapshotOptions)),
    VPCOptions: optionalKey(optionalRestJsonMember(VPCOptions)),
    CognitoOptions: optionalKey(optionalRestJsonMember(CognitoOptions)),
    AdvancedOptions: optionalKey(optionalRestJsonMember(AdvancedOptions)),
    AccessPolicies: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(102400),
          schemaPattern_4,
        ),
      ),
    ),
    IPAddressType: optionalKey(optionalRestJsonMember(IPAddressType)),
    LogPublishingOptions: optionalKey(
      optionalRestJsonMember(LogPublishingOptions),
    ),
    CatalogOptions: optionalKey(optionalRestJsonMember(CatalogOptions)),
    EncryptionAtRestOptions: optionalKey(
      optionalRestJsonMember(EncryptionAtRestOptions),
    ),
    DomainEndpointOptions: optionalKey(
      optionalRestJsonMember(DomainEndpointOptions),
    ),
    NodeToNodeEncryptionOptions: optionalKey(
      optionalRestJsonMember(NodeToNodeEncryptionOptions),
    ),
    AdvancedSecurityOptions: optionalKey(
      optionalRestJsonMember(AdvancedSecurityOptionsInput),
    ),
    IdentityCenterOptions: optionalKey(
      optionalRestJsonMember(IdentityCenterOptionsInput),
    ),
    AutoTuneOptions: optionalKey(optionalRestJsonMember(AutoTuneOptions)),
    DryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    DryRunMode: optionalKey(optionalRestJsonMember(DryRunMode)),
    OffPeakWindowOptions: optionalKey(
      optionalRestJsonMember(OffPeakWindowOptions),
    ),
    SoftwareUpdateOptions: optionalKey(
      optionalRestJsonMember(SoftwareUpdateOptions),
    ),
    AIMLOptions: optionalKey(optionalRestJsonMember(AIMLOptionsInput)),
    DeploymentStrategyOptions: optionalKey(
      optionalRestJsonMember(DeploymentStrategyOptions),
    ),
    AutomatedSnapshotPauseOptions: optionalKey(
      optionalRestJsonMember(AutomatedSnapshotPauseRequestOptions),
    ),
    UseCase: optionalKey(optionalRestJsonMember(DomainUseCase)),
    EngineMode: optionalKey(optionalRestJsonMember(EngineMode)),
    AcceptedWarnings: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(25)),
      ),
    ),
  }),
);

export type UpdateDomainConfigRequest = typeof UpdateDomainConfigRequest.Type;

export const AutoTuneOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: optionalKey(optionalRestJsonMember(AutoTuneOptions)),
    Status: optionalKey(optionalRestJsonMember(AutoTuneStatus)),
  }).annotate({ identifier: "AutoTuneOptionsStatus" }),
);

export type AutoTuneOptionsStatus = typeof AutoTuneOptionsStatus.Type;

export const CreateIngestionStreamRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      IngestionStreamName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(32),
        schemaPattern_11,
      ),
      IndexName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_15,
      ),
      FailureIndexName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_15,
          ),
        ),
      ),
      Source: IngestionStreamSource,
      RoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      TagList: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
);

export type CreateIngestionStreamRequest =
  typeof CreateIngestionStreamRequest.Type;

export const IngestionStreamDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IngestionStreamId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(64),
          schemaPattern_10,
        ),
      ),
    ),
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_30,
        ),
      ),
    ),
    DomainArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_5,
        ),
      ),
    ),
    DomainName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(28),
          schemaPattern,
        ),
      ),
    ),
    IngestionStreamName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(32),
          schemaPattern_11,
        ),
      ),
    ),
    IndexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_15,
        ),
      ),
    ),
    FailureIndexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_15,
        ),
      ),
    ),
    Source: optionalKey(optionalRestJsonMember(IngestionStreamSource)),
    RoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(IngestionStreamStatus)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(IngestionState)),
    Statistics: optionalKey(optionalRestJsonMember(IngestionStatistics)),
    FailureReasons: optionalKey(
      optionalRestJsonMember(
        Schema_Array(IngestionIssue).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    ActiveAlerts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(IngestionIssue).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "IngestionStreamDetail" }),
);

export type IngestionStreamDetail = typeof IngestionStreamDetail.Type;

export const DescribeDomainAutoTunesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoTunes: optionalKey(optionalRestJsonMember(Schema_Array(AutoTune))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeDomainAutoTunesResponseContent =
  typeof DescribeDomainAutoTunesResponseContent.Type;

export const DescribeDomainChangeProgressResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ChangeProgressStatus: optionalKey(
        optionalRestJsonMember(ChangeProgressStatusDetails),
      ),
    }),
  );

export type DescribeDomainChangeProgressResponseContent =
  typeof DescribeDomainChangeProgressResponseContent.Type;

export const DescribeInstanceTypeLimitsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LimitsByRole: optionalKey(optionalRestJsonMember(LimitsByRole)),
    }),
  );

export type DescribeInstanceTypeLimitsResponseContent =
  typeof DescribeInstanceTypeLimitsResponseContent.Type;

export const CategoryDiffResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(optionalRestJsonMember(DiffStatus)),
    InSync: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    SourceOnly: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    TargetOnly: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Diverged: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Items: optionalKey(optionalRestJsonMember(DiffItems)),
    Truncated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CategoryDiffResult" }),
);

export type CategoryDiffResult = typeof CategoryDiffResult.Type;

export const CreateDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainStatus: optionalKey(optionalRestJsonMember(DomainStatus)),
    }),
);

export type CreateDomainResponseContent =
  typeof CreateDomainResponseContent.Type;

export const DeleteDomainResponseContent = CreateDomainResponseContent;

export type DeleteDomainResponseContent =
  typeof DeleteDomainResponseContent.Type;

export const DescribeDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainStatus: DomainStatus,
    }),
);

export type DescribeDomainResponseContent =
  typeof DescribeDomainResponseContent.Type;

export const DescribeDomainsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainStatusList: Schema_Array(DomainStatus),
    }),
);

export type DescribeDomainsResponseContent =
  typeof DescribeDomainsResponseContent.Type;

export const DescribeDryRunProgressResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRunProgressStatus: optionalKey(
        optionalRestJsonMember(DryRunProgressStatus),
      ),
      DryRunConfig: optionalKey(optionalRestJsonMember(DomainStatus)),
      DryRunResults: optionalKey(optionalRestJsonMember(DryRunResults)),
    }),
  );

export type DescribeDryRunProgressResponseContent =
  typeof DescribeDryRunProgressResponseContent.Type;

export const DomainConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EngineVersion: optionalKey(optionalRestJsonMember(VersionStatus)),
    ClusterConfig: optionalKey(optionalRestJsonMember(ClusterConfigStatus)),
    EBSOptions: optionalKey(optionalRestJsonMember(EBSOptionsStatus)),
    AccessPolicies: optionalKey(optionalRestJsonMember(AccessPoliciesStatus)),
    IPAddressType: optionalKey(optionalRestJsonMember(IPAddressTypeStatus)),
    SnapshotOptions: optionalKey(optionalRestJsonMember(SnapshotOptionsStatus)),
    VPCOptions: optionalKey(optionalRestJsonMember(VPCDerivedInfoStatus)),
    CognitoOptions: optionalKey(optionalRestJsonMember(CognitoOptionsStatus)),
    EncryptionAtRestOptions: optionalKey(
      optionalRestJsonMember(EncryptionAtRestOptionsStatus),
    ),
    NodeToNodeEncryptionOptions: optionalKey(
      optionalRestJsonMember(NodeToNodeEncryptionOptionsStatus),
    ),
    AdvancedOptions: optionalKey(optionalRestJsonMember(AdvancedOptionsStatus)),
    LogPublishingOptions: optionalKey(
      optionalRestJsonMember(LogPublishingOptionsStatus),
    ),
    CatalogOptions: optionalKey(optionalRestJsonMember(CatalogOptionsStatus)),
    DomainEndpointOptions: optionalKey(
      optionalRestJsonMember(DomainEndpointOptionsStatus),
    ),
    AdvancedSecurityOptions: optionalKey(
      optionalRestJsonMember(AdvancedSecurityOptionsStatus),
    ),
    IdentityCenterOptions: optionalKey(
      optionalRestJsonMember(IdentityCenterOptionsStatus),
    ),
    AutoTuneOptions: optionalKey(optionalRestJsonMember(AutoTuneOptionsStatus)),
    ChangeProgressDetails: optionalKey(
      optionalRestJsonMember(ChangeProgressDetails),
    ),
    OffPeakWindowOptions: optionalKey(
      optionalRestJsonMember(OffPeakWindowOptionsStatus),
    ),
    SoftwareUpdateOptions: optionalKey(
      optionalRestJsonMember(SoftwareUpdateOptionsStatus),
    ),
    ModifyingProperties: optionalKey(
      optionalRestJsonMember(Schema_Array(ModifyingProperties)),
    ),
    AIMLOptions: optionalKey(optionalRestJsonMember(AIMLOptionsStatus)),
    DeploymentStrategyOptions: optionalKey(
      optionalRestJsonMember(DeploymentStrategyOptionsStatus),
    ),
    AutomatedSnapshotPauseOptions: optionalKey(
      optionalRestJsonMember(AutomatedSnapshotPauseOptionsStatus),
    ),
    UseCase: optionalKey(optionalRestJsonMember(UseCaseStatus)),
    EngineMode: optionalKey(optionalRestJsonMember(EngineModeStatus)),
  }).annotate({ identifier: "DomainConfig" }),
);

export type DomainConfig = typeof DomainConfig.Type;

export const CreateIngestionStreamResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IngestionStreamDetail: optionalKey(
        optionalRestJsonMember(IngestionStreamDetail),
      ),
    }),
  );

export type CreateIngestionStreamResponseContent =
  typeof CreateIngestionStreamResponseContent.Type;

export const GetIngestionStreamResponseContent =
  CreateIngestionStreamResponseContent;

export type GetIngestionStreamResponseContent =
  typeof GetIngestionStreamResponseContent.Type;

export const CompareDomainConfigurationCategoryMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, CategoryDiffResult).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(20).annotate({
        expected: "a value with at most 20 entries",
      }),
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ).annotate({
        identifier: "CompareDomainConfigurationCategoryMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type CompareDomainConfigurationCategoryMap =
  typeof CompareDomainConfigurationCategoryMap.Type;

export const DescribeDomainConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainConfig: DomainConfig,
    }),
  );

export type DescribeDomainConfigResponseContent =
  typeof DescribeDomainConfigResponseContent.Type;

export const UpdateDomainConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainConfig: DomainConfig,
      DryRunResults: optionalKey(optionalRestJsonMember(DryRunResults)),
      DryRunProgressStatus: optionalKey(
        optionalRestJsonMember(DryRunProgressStatus),
      ),
    }),
  );

export type UpdateDomainConfigResponseContent =
  typeof UpdateDomainConfigResponseContent.Type;

export const CompareDomainConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceDomainArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_5,
          ),
        ),
      ),
      TargetDomainArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_5,
          ),
        ),
      ),
      Categories: optionalKey(
        optionalRestJsonMember(CompareDomainConfigurationCategoryMap),
      ),
    }),
  );

export type CompareDomainConfigurationResponseContent =
  typeof CompareDomainConfigurationResponseContent.Type;

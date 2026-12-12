// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z][a-z0-9\\-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z][a-z0-9_]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_])*[\\\\a-zA-Z0-9_@#%*+=:?./!\\s-]*$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:[a-z]+:[a-z0-9\\-]+:[0-9]+:domain\\/[a-z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([FG][0-9]+)$|^(pkg-[a-f0-9]+)$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]{3,30}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^Elasticsearch_[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      '^(?!\\.\\.?$)[^_ ,:"+/*\\\\|?#><A-Z-][^ ,:"+/*\\\\|?#><A-Z]*$',
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9\\-_]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^aos-[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^((\\d+)|(NotAvailable))$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([\\s\\S]*)$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*\\..*\\.search$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$|^GLOBAL$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):iam::[0-9]+:role\\/",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\\\-]*:[a-z]+:[a-z0-9\\\\-]*:[0-9]*:[a-z0-9\\\\-]+\\/[a-z0-9\\\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-\\.]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!.*\\/\\.{2,})(?!.*\\.\\.)[a-zA-Z0-9_.-]+(?:\\/[a-zA-Z0-9_.-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([a-z][a-z0-9\\-]+|\\d{12})$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z*\\._\\\\\\/?-]+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:iam::\\d{12}:role(\\/service-role)?\\/[A-Za-z0-9+=,.@\\-_]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:aps:[a-z0-9-]+:[0-9]{12}:workspace\\/ws-[a-z0-9-]*$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^$|^https:\\/\\/(?!(?:10|127|169\\.254|192\\.168|172\\.(?:1[6-9]|2[0-9]|3[01]))\\.)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\\.[a-zA-Z]{2,}(?::[0-9]{1,5})?(?:\\/[a-zA-Z0-9\\-._~%!$&'()*+,;=:'@]*(?:\\/[a-zA-Z0-9\\-._~%!$&'()*+,;=:'@]*)*)?(?:\\?[a-zA-Z0-9\\-._~%!$&'()*+,;=:'/@?]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(null|[A-Za-z][A-Za-z0-9_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\\\-]*:[a-z]+:[a-z0-9\\\\-]*:[0-9]*:[a-z0-9\\\\-]+\\/[a-z0-9\\\\-]+\\/[a-z0-9\\\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^d-[0-9a-f]{10}$|^[0-9a-f]{8}\\\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\\\b[0-9a-f]{12}$",
      "u",
    ),
  ),
);

export const AcceptInboundConnectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectionId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    }),
);

export type AcceptInboundConnectionRequest =
  typeof AcceptInboundConnectionRequest.Type;

export const DisabledOperationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DisabledOperationException = typeof DisabledOperationException.Type;

export const LimitExceededException = DisabledOperationException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceNotFoundException = DisabledOperationException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const AddDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      DataSourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AddDirectQueryDataSourceResponseContent =
  typeof AddDirectQueryDataSourceResponseContent.Type;

export const AddReplicationPeerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    PeerDomainArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_5,
    ),
    DryRun: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      DryRun: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type CancelDomainConfigChangeRequest =
  typeof CancelDomainConfigChangeRequest.Type;

export const CancelServiceSoftwareUpdateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
    }),
  );

export type CancelServiceSoftwareUpdateRequest =
  typeof CancelServiceSoftwareUpdateRequest.Type;

export const CompareDomainConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SourceDomainArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_5,
      ),
      TargetDomainArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_5,
      ),
      Categories: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
    }),
  );

export type CompareDomainConfigurationRequest =
  typeof CompareDomainConfigurationRequest.Type;

export const InvalidTypeException = DisabledOperationException;

export type InvalidTypeException = typeof InvalidTypeException.Type;

export const CreateIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    IndexName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_12,
    ),
    IndexSchema: Schema_Json.annotate({ expected: "JSON value" }),
  }),
);

export type CreateIndexRequest = typeof CreateIndexRequest.Type;

export const ThrottlingException = DisabledOperationException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_7),
  }),
);

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DeleteDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    Name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(80),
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
    Schema_Struct({
      DataSourceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(80),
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
  Schema_Struct({
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    IndexName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_12,
    ),
  }),
);

export type DeleteIndexRequest = typeof DeleteIndexRequest.Type;

export const DeleteOutboundConnectionRequest = AcceptInboundConnectionRequest;

export type DeleteOutboundConnectionRequest =
  typeof DeleteOutboundConnectionRequest.Type;

export const DeletePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageID: Schema_String.check(schemaPattern_6),
  }),
);

export type DeletePackageRequest = typeof DeletePackageRequest.Type;

export const DeleteVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcEndpointId: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(256),
      schemaPattern_14,
    ),
  }),
);

export type DeleteVpcEndpointRequest = typeof DeleteVpcEndpointRequest.Type;

export const DeregisterCapabilityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String.check(schemaPattern_7),
      capabilityName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(30),
        schemaPattern_15,
      ),
    }),
);

export type DeregisterCapabilityRequest =
  typeof DeregisterCapabilityRequest.Type;

export const DescribeDataSourceAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_7),
      dataSourceArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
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
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeDomainAutoTunesRequest =
  typeof DescribeDomainAutoTunesRequest.Type;

export const DescribeDomainChangeProgressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      ChangeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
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
  Schema_Struct({
    DomainNames: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
    ),
  }),
);

export type DescribeDomainsRequest = typeof DescribeDomainsRequest.Type;

export const DescribeDryRunProgressRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      DryRunId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_9,
          ),
        ),
      ),
      LoadDryRunConfig: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type DescribeDryRunProgressRequest =
  typeof DescribeDryRunProgressRequest.Type;

export const InvalidPaginationTokenException = DisabledOperationException;

export type InvalidPaginationTokenException =
  typeof InvalidPaginationTokenException.Type;

export const DescribeReservedInstanceOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedInstanceOfferingId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_9,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeReservedInstanceOfferingsRequest =
  typeof DescribeReservedInstanceOfferingsRequest.Type;

export const DescribeReservedInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedInstanceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_9,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeReservedInstancesRequest =
  typeof DescribeReservedInstancesRequest.Type;

export const DescribeVpcEndpointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VpcEndpointIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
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
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      dataSourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type DetachDataSourceResponseContent =
  typeof DetachDataSourceResponseContent.Type;

export const DissociatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageID: Schema_String.check(schemaPattern_6),
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
  }),
);

export type DissociatePackageRequest = typeof DissociatePackageRequest.Type;

export const DissociatePackagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageList: Schema_Array(Schema_String.check(schemaPattern_6)),
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
  }),
);

export type DissociatePackagesRequest = typeof DissociatePackagesRequest.Type;

export const FailoverReplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    PeerDomainArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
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
    Schema_Struct({
      DomainName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(28),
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
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type GetDefaultApplicationSettingRequest =
  typeof GetDefaultApplicationSettingRequest.Type;

export const GetDefaultApplicationSettingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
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
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      MaintenanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_17,
      ),
    }),
  );

export type GetDomainMaintenanceStatusRequest =
  typeof GetDomainMaintenanceStatusRequest.Type;

export const GetIndexRequest = DeleteIndexRequest;

export type GetIndexRequest = typeof GetIndexRequest.Type;

export const GetIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexSchema: Schema_Json.annotate({ expected: "JSON value" }),
  }),
);

export type GetIndexResponseContent = typeof GetIndexResponseContent.Type;

export const GetMigrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    migrationId: Schema_String,
  }),
);

export type GetMigrationRequest = typeof GetMigrationRequest.Type;

export const GetPackageVersionHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PackageID: Schema_String.check(schemaPattern_6),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      id: Schema_String.check(schemaPattern_7),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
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
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDirectQueryDataSourcesRequest =
  typeof ListDirectQueryDataSourcesRequest.Type;

export const ListDomainsForPackageRequest = GetPackageVersionHistoryRequest;

export type ListDomainsForPackageRequest =
  typeof ListDomainsForPackageRequest.Type;

export const ListInstanceTypeDetailsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EngineVersion: Schema_String.check(
        Schema_isMinCodePoints(14),
        Schema_isMaxCodePoints(18),
        schemaPattern_11,
      ),
      DomainName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(28),
            schemaPattern,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RetrieveAZs: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      InstanceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(40),
            schemaPattern_18,
          ),
        ),
      ),
    }),
);

export type ListInstanceTypeDetailsRequest =
  typeof ListInstanceTypeDetailsRequest.Type;

export const ListMigrationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(schemaPattern_7),
    status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    ARN: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
  }),
);

export type ListTagsRequest = typeof ListTagsRequest.Type;

export const ListVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListVersionsRequest = typeof ListVersionsRequest.Type;

export const ListVersionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Versions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(14),
              Schema_isMaxCodePoints(18),
              schemaPattern_11,
            ),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListVersionsResponseContent =
  typeof ListVersionsResponseContent.Type;

export const ListVpcEndpointAccessRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      ReservedInstanceOfferingId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_9,
      ),
      ReservationName: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
      InstanceCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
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
    Schema_Struct({
      ReservedInstanceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_9,
          ),
        ),
      ),
      ReservationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(64),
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
    Schema_Struct({
      applicationArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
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

export const ServiceQuotaExceededException = DisabledOperationException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const RejectInboundConnectionRequest = AcceptInboundConnectionRequest;

export type RejectInboundConnectionRequest =
  typeof RejectInboundConnectionRequest.Type;

export const RemoveReplicationPeerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      PeerDomainArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_5,
      ),
    }),
);

export type RemoveReplicationPeerRequest =
  typeof RemoveReplicationPeerRequest.Type;

export const RemoveTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ARN: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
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
    Schema_Struct({
      MaintenanceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_17,
          ),
        ),
      ),
    }),
  );

export type StartDomainMaintenanceResponseContent =
  typeof StartDomainMaintenanceResponseContent.Type;

export const StartMigrationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      migrationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    SlotSuggestions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SlotNotAvailableException = typeof SlotNotAvailableException.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_4,
    ),
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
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
    Schema_Struct({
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
  Schema_Struct({
    SupportedRegions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(30),
            schemaPattern,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ServiceOptions" }),
);

export type ServiceOptions = typeof ServiceOptions.Type;

export const CancelledChangeProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PropertyName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CancelledValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ActiveValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CancelledChangeProperty" }),
);

export type CancelledChangeProperty = typeof CancelledChangeProperty.Type;

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataSourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    dataSourceDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    iamRoleForDataSourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = typeof DataSource.Type;

export const IamIdentityCenterOptionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      iamIdentityCenterInstanceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      iamRoleForIdentityCenterApplicationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_20,
          ),
        ),
      ),
    }).annotate({ identifier: "IamIdentityCenterOptionsInput" }),
);

export type IamIdentityCenterOptionsInput =
  typeof IamIdentityCenterOptionsInput.Type;

export const IamIdentityCenterOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    iamIdentityCenterInstanceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    iamRoleForIdentityCenterApplicationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_20,
        ),
      ),
    ),
    iamIdentityCenterApplicationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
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
  Schema_Struct({
    AutomatedSnapshotStartHour: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SnapshotOptions" }),
);

export type SnapshotOptions = typeof SnapshotOptions.Type;

export const VPCOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    SecurityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    EgressEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VPCOptions" }),
);

export type VPCOptions = typeof VPCOptions.Type;

export const CognitoOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    UserPoolId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(55),
          schemaPattern_21,
        ),
      ),
    ),
    IdentityPoolId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(55),
          schemaPattern_22,
        ),
      ),
    ),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "CognitoOptions" }),
);

export type CognitoOptions = typeof CognitoOptions.Type;

export const NodeToNodeEncryptionOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "NodeToNodeEncryptionOptions" }),
);

export type NodeToNodeEncryptionOptions =
  typeof NodeToNodeEncryptionOptions.Type;

export const AdvancedOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AdvancedOptions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdvancedOptions = typeof AdvancedOptions.Type;

export const SoftwareUpdateOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AutoSoftwareUpdateEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    UseLatestServiceSoftwareForBlueGreen: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "SoftwareUpdateOptions" }),
);

export type SoftwareUpdateOptions = typeof SoftwareUpdateOptions.Type;

export const AutomatedSnapshotPauseRequestOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_Boolean,
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndTime: Schema_optionalKey(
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
  Schema_Struct({
    S3BucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    S3Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "PackageSource" }),
);

export type PackageSource = typeof PackageSource.Type;

export const PackageVendingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VendingEnabled: Schema_Boolean,
  }).annotate({ identifier: "PackageVendingOptions" }),
);

export type PackageVendingOptions = typeof PackageVendingOptions.Type;

export const PackageEncryptionOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KmsKeyIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
          schemaPattern_4,
        ),
      ),
    ),
    EncryptionEnabled: Schema_Boolean,
  }).annotate({ identifier: "PackageEncryptionOptions" }),
);

export type PackageEncryptionOptions = typeof PackageEncryptionOptions.Type;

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
  Schema_Struct({
    DeploymentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "DryRunResults" }),
);

export type DryRunResults = typeof DryRunResults.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_27,
        ),
      ),
    ),
    Values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_27,
          ),
        ).check(Schema_isMinLength(1)),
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
  Schema_Struct({
    SourceVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(18),
          schemaPattern_11,
        ),
      ),
    ),
    TargetVersions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(18),
            schemaPattern_11,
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
  Schema_Struct({
    datasourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "MigrationSource" }),
);

export type MigrationSource = typeof MigrationSource.Type;

export const MigrationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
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
    Schema_Struct({
      CurrentVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      NewVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RollbackAvailable: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "S3GlueDataCatalog" }),
);

export type S3GlueDataCatalog = typeof S3GlueDataCatalog.Type;

export const CloudWatchDirectQueryDataSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoleArn: Schema_String.check(
        Schema_isMinCodePoints(32),
        Schema_isMaxCodePoints(200),
        schemaPattern_30,
      ),
    }).annotate({ identifier: "CloudWatchDirectQueryDataSource" }),
);

export type CloudWatchDirectQueryDataSource =
  typeof CloudWatchDirectQueryDataSource.Type;

export const SecurityLakeDirectQueryDataSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleArn: Schema_String.check(
        Schema_isMinCodePoints(32),
        Schema_isMaxCodePoints(200),
        schemaPattern_30,
      ),
    }).annotate({ identifier: "SecurityLakeDirectQueryDataSource" }),
  );

export type SecurityLakeDirectQueryDataSource =
  typeof SecurityLakeDirectQueryDataSource.Type;

export const PrometheusDirectQueryDataSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoleArn: Schema_String.check(
        Schema_isMinCodePoints(32),
        Schema_isMaxCodePoints(200),
        schemaPattern_30,
      ),
      WorkspaceArn: Schema_String.check(schemaPattern_31),
    }).annotate({ identifier: "PrometheusDirectQueryDataSource" }),
);

export type PrometheusDirectQueryDataSource =
  typeof PrometheusDirectQueryDataSource.Type;

export const KeyStoreAccessOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyAccessRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_20,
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
  Schema_Struct({
    ErrorType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    AvailabilityZoneCount: Schema_optionalKey(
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
  Schema_Struct({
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
  Schema_Struct({
    CloudWatchLogsLogGroupArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "LogPublishingOption" }),
);

export type LogPublishingOption = typeof LogPublishingOption.Type;

export const TLSSecurityPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TLSSecurityPolicy" }),
);

export type TLSSecurityPolicy = typeof TLSSecurityPolicy.Type;

export const MasterUserOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MasterUserARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    MasterUserName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    MasterUserPassword: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(8),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "MasterUserOptions" }),
);

export type MasterUserOptions = typeof MasterUserOptions.Type;

export const JWTOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SubjectKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    RolesKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    JwksUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_32,
        ),
      ),
    ),
    PublicKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "JWTOptionsInput" }),
);

export type JWTOptionsInput = typeof JWTOptionsInput.Type;

export const IAMFederationOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SubjectKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_33,
        ),
      ),
    ),
    RolesKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_33,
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
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "S3VectorsEngine" }),
);

export type S3VectorsEngine = typeof S3VectorsEngine.Type;

export const ServerlessVectorAcceleration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "EndpointsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EndpointsMap = typeof EndpointsMap.Type;

export const VPCDerivedInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VPCId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SubnetIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    AvailabilityZones: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    SecurityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    EgressEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VPCDerivedInfo" }),
);

export type VPCDerivedInfo = typeof VPCDerivedInfo.Type;

export const DomainProcessingStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainProcessingStatusType" }),
);

export type DomainProcessingStatusType = typeof DomainProcessingStatusType.Type;

export const AWSDomainInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OwnerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_8,
        ),
      ),
    ),
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    Region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(30),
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
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ClassName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    UncompressedSizeInBytes: Schema_optionalKey(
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
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Status: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastUpdated: Schema_optionalKey(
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
  Schema_Struct({
    RecurringChargeAmount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RecurringChargeFrequency: Schema_optionalKey(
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
    Schema_Json.annotate({ expected: "JSON value" }),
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
  Schema_Struct({
    workspaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createWorkspace: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MigrationWorkspace" }),
);

export type MigrationWorkspace = typeof MigrationWorkspace.Type;

export const RollbackOnDisable = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RollbackOnDisable" }),
);

export type RollbackOnDisable = typeof RollbackOnDisable.Type;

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
  Schema_Struct({
    MetadataContent: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1048576),
    ),
    EntityId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(512),
    ),
  }).annotate({ identifier: "SAMLIdp" }),
);

export type SAMLIdp = typeof SAMLIdp.Type;

export const WindowStartTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Hours: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    Minutes: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(59).annotate({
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
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SubjectKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RolesKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    JwksUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_32,
        ),
      ),
    ),
    PublicKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "JWTOptionsOutput" }),
);

export type JWTOptionsOutput = typeof JWTOptionsOutput.Type;

export const IAMFederationOptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SubjectKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_33,
        ),
      ),
    ),
    RolesKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_33,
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
  Schema_Struct({
    LimitName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LimitValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "AdditionalLimit" }),
);

export type AdditionalLimit = typeof AdditionalLimit.Type;

export const SavedObjectIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_String,
    id: Schema_String,
  }).annotate({ identifier: "SavedObjectIdentifier" }),
);

export type SavedObjectIdentifier = typeof SavedObjectIdentifier.Type;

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

export const OptionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OptionState" }),
);

export type OptionState = typeof OptionState.Type;

export const StorageTypeLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LimitName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LimitValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "StorageTypeLimit" }),
);

export type StorageTypeLimit = typeof StorageTypeLimit.Type;

export const InstanceCountLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MinimumInstanceCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    MaximumInstanceCount: Schema_optionalKey(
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
  Schema_Struct({
    ARN: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    TagList: Schema_Array(Tag),
  }),
);

export type AddTagsRequest = typeof AddTagsRequest.Type;

export const ListTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TagList: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type ListTagsResponseContent = typeof ListTagsResponseContent.Type;

export const AddReplicationPeerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_5,
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(ReplicationStatus)),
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
  Schema_Struct({
    id: Schema_String.check(schemaPattern_7),
    dataSourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    workspaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    workspaceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WorkspaceConfigurationInput),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type AttachDataSourceRequest = typeof AttachDataSourceRequest.Type;

export const AttachDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      attachmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      dataSourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(DataSourceAttachmentStatus),
      ),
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
    Schema_Struct({
      attachmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      dataSourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(DataSourceAttachmentStatus),
      ),
    }).annotate({ identifier: "DataSourceAttachmentSummary" }),
);

export type DataSourceAttachmentSummary =
  typeof DataSourceAttachmentSummary.Type;

export const AuthorizeVpcEndpointAccessRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      Account: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      Service: Schema_optionalKey(optionalRestJsonMember(AWSServicePrincipal)),
      ServiceOptions: Schema_optionalKey(
        optionalRestJsonMember(ServiceOptions),
      ),
    }),
  );

export type AuthorizeVpcEndpointAccessRequest =
  typeof AuthorizeVpcEndpointAccessRequest.Type;

export const RevokeVpcEndpointAccessRequest = AuthorizeVpcEndpointAccessRequest;

export type RevokeVpcEndpointAccessRequest =
  typeof RevokeVpcEndpointAccessRequest.Type;

export const CancelDomainConfigChangeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CancelledChangeIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern_9,
            ),
          ),
        ),
      ),
      CancelledChangeProperties: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CancelledChangeProperty)),
      ),
      DryRun: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
  );

export type CancelDomainConfigChangeResponseContent =
  typeof CancelDomainConfigChangeResponseContent.Type;

export const CreateVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_5,
    ),
    VpcOptions: VPCOptions,
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type CreateVpcEndpointRequest = typeof CreateVpcEndpointRequest.Type;

export const UpdateVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcEndpointId: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(256),
      schemaPattern_14,
    ),
    VpcOptions: VPCOptions,
  }),
);

export type UpdateVpcEndpointRequest = typeof UpdateVpcEndpointRequest.Type;

export const UpgradeDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    TargetVersion: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(18),
      schemaPattern_11,
    ),
    PerformCheckOnly: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    AdvancedOptions: Schema_optionalKey(
      optionalRestJsonMember(AdvancedOptions),
    ),
  }),
);

export type UpgradeDomainRequest = typeof UpgradeDomainRequest.Type;

export const CreateIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: IndexStatus,
  }),
);

export type CreateIndexResponseContent = typeof CreateIndexResponseContent.Type;

export const DeleteIndexResponseContent = CreateIndexResponseContent;

export type DeleteIndexResponseContent = typeof DeleteIndexResponseContent.Type;

export const UpdateIndexResponseContent = CreateIndexResponseContent;

export type UpdateIndexResponseContent = typeof UpdateIndexResponseContent.Type;

export const DeregisterCapabilityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(CapabilityStatus)),
    }),
  );

export type DeregisterCapabilityResponseContent =
  typeof DeregisterCapabilityResponseContent.Type;

export const ReplicationPeer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PeerDomainArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_5,
        ),
      ),
    ),
    PeerRole: Schema_optionalKey(optionalRestJsonMember(ReplicationRole)),
    Status: Schema_optionalKey(optionalRestJsonMember(ReplicationStatus)),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "ReplicationPeer" }),
);

export type ReplicationPeer = typeof ReplicationPeer.Type;

export const DescribeInboundConnectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filters: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Filter))),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      DomainName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(28),
            schemaPattern,
          ),
        ),
      ),
      InstanceType: OpenSearchPartitionInstanceType,
      EngineVersion: Schema_String.check(
        Schema_isMinCodePoints(14),
        Schema_isMaxCodePoints(18),
        schemaPattern_11,
      ),
    }),
  );

export type DescribeInstanceTypeLimitsRequest =
  typeof DescribeInstanceTypeLimitsRequest.Type;

export const InstanceTypeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceType: Schema_optionalKey(
      optionalRestJsonMember(OpenSearchPartitionInstanceType),
    ),
    EncryptionEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    CognitoEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    AppLogsEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    AdvancedSecurityEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    WarmEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    InstanceRole: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    AvailabilityZones: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(15),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "InstanceTypeDetails" }),
);

export type InstanceTypeDetails = typeof InstanceTypeDetails.Type;

export const NodeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Type: Schema_optionalKey(
      optionalRestJsonMember(OpenSearchPartitionInstanceType),
    ),
    Count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "NodeConfig" }),
);

export type NodeConfig = typeof NodeConfig.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    statuses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ApplicationStatus)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(30),
          schemaPattern,
        ),
      ),
    ),
    endpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(ApplicationStatus)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = typeof ApplicationSummary.Type;

export const GetCompatibleVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CompatibleVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CompatibleVersionsMap)),
      ),
    }),
  );

export type GetCompatibleVersionsResponseContent =
  typeof GetCompatibleVersionsResponseContent.Type;

export const GetDomainMaintenanceStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(optionalRestJsonMember(MaintenanceStatus)),
      StatusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_17,
          ),
        ),
      ),
      NodeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(40),
          ),
        ),
      ),
      Action: Schema_optionalKey(optionalRestJsonMember(MaintenanceType)),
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
    }),
  );

export type GetDomainMaintenanceStatusResponseContent =
  typeof GetDomainMaintenanceStatusResponseContent.Type;

export const ListDomainMaintenancesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      Action: Schema_optionalKey(optionalRestJsonMember(MaintenanceType)),
      Status: Schema_optionalKey(optionalRestJsonMember(MaintenanceStatus)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDomainMaintenancesRequest =
  typeof ListDomainMaintenancesRequest.Type;

export const StartDomainMaintenanceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      Action: MaintenanceType,
      NodeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(40),
          ),
        ),
      ),
    }),
);

export type StartDomainMaintenanceRequest =
  typeof StartDomainMaintenanceRequest.Type;

export const DomainMaintenanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaintenanceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_17,
        ),
      ),
    ),
    DomainName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(28),
          schemaPattern,
        ),
      ),
    ),
    Action: Schema_optionalKey(optionalRestJsonMember(MaintenanceType)),
    NodeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(40),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(MaintenanceStatus)),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_17,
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
  }).annotate({ identifier: "DomainMaintenanceDetails" }),
);

export type DomainMaintenanceDetails = typeof DomainMaintenanceDetails.Type;

export const GetMigrationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      migrationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      applicationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      source: Schema_optionalKey(optionalRestJsonMember(MigrationSource)),
      exportedCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      importedCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      error: Schema_optionalKey(optionalRestJsonMember(MigrationError)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetMigrationResponseContent =
  typeof GetMigrationResponseContent.Type;

export const MigrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    migrationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    applicationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    source: Schema_optionalKey(optionalRestJsonMember(MigrationSource)),
    exportedCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    importedCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    error: Schema_optionalKey(optionalRestJsonMember(MigrationError)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MigrationSummary" }),
);

export type MigrationSummary = typeof MigrationSummary.Type;

export const GetUpgradeStatusResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UpgradeStep: Schema_optionalKey(optionalRestJsonMember(UpgradeStep)),
      StepStatus: Schema_optionalKey(optionalRestJsonMember(UpgradeStatus)),
      UpgradeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetUpgradeStatusResponseContent =
  typeof GetUpgradeStatusResponseContent.Type;

export const UpgradeStepItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UpgradeStep: Schema_optionalKey(optionalRestJsonMember(UpgradeStep)),
    UpgradeStepStatus: Schema_optionalKey(
      optionalRestJsonMember(UpgradeStatus),
    ),
    Issues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    ProgressPercent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "UpgradeStepItem" }),
);

export type UpgradeStepItem = typeof UpgradeStepItem.Type;

export const InsightFeedbackResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(optionalRestJsonMember(InsightResponseStatus)),
    }),
);

export type InsightFeedbackResponseContent =
  typeof InsightFeedbackResponseContent.Type;

export const ListDomainNamesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngineType: Schema_optionalKey(optionalRestJsonMember(EngineType)),
  }),
);

export type ListDomainNamesRequest = typeof ListDomainNamesRequest.Type;

export const DomainInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(28),
          schemaPattern,
        ),
      ),
    ),
    EngineType: Schema_optionalKey(optionalRestJsonMember(EngineType)),
  }).annotate({ identifier: "DomainInfo" }),
);

export type DomainInfo = typeof DomainInfo.Type;

export const RollbackServiceSoftwareUpdateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RollbackServiceSoftwareOptions: Schema_optionalKey(
        optionalRestJsonMember(RollbackServiceSoftwareOptions),
      ),
    }),
  );

export type RollbackServiceSoftwareUpdateResponseContent =
  typeof RollbackServiceSoftwareUpdateResponseContent.Type;

export const StartServiceSoftwareUpdateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      ScheduleAt: Schema_optionalKey(optionalRestJsonMember(ScheduleAt)),
      DesiredStartTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type StartServiceSoftwareUpdateRequest =
  typeof StartServiceSoftwareUpdateRequest.Type;

export const UpdatePackageScopeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageID: Schema_String.check(schemaPattern_6),
    Operation: PackageScopeOperationEnum,
    PackageUserList: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(12),
        schemaPattern_19,
      ),
    ),
  }),
);

export type UpdatePackageScopeRequest = typeof UpdatePackageScopeRequest.Type;

export const UpdatePackageScopeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PackageID: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      Operation: Schema_optionalKey(
        optionalRestJsonMember(PackageScopeOperationEnum),
      ),
      PackageUserList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(6),
              Schema_isMaxCodePoints(12),
              schemaPattern_19,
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
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      ActionID: Schema_String,
      ActionType: ActionType,
      ScheduleAt: ScheduleAt,
      DesiredStartTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type UpdateScheduledActionRequest =
  typeof UpdateScheduledActionRequest.Type;

export const DataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        CloudWatchLog: CloudWatchDirectQueryDataSource,
      }).annotate({ title: "CloudWatchLog" }),
      Schema_Struct({
        SecurityLake: SecurityLakeDirectQueryDataSource,
      }).annotate({ title: "SecurityLake" }),
      Schema_Struct({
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
    Schema_Struct({
      KeyStoreAccessOption: Schema_optionalKey(
        optionalRestJsonMember(KeyStoreAccessOption),
      ),
    }).annotate({ identifier: "PackageAssociationConfiguration" }),
);

export type PackageAssociationConfiguration =
  typeof PackageAssociationConfiguration.Type;

export const AuthorizedPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PrincipalType: Schema_optionalKey(optionalRestJsonMember(PrincipalType)),
    Principal: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ServiceOptions: Schema_optionalKey(optionalRestJsonMember(ServiceOptions)),
  }).annotate({ identifier: "AuthorizedPrincipal" }),
);

export type AuthorizedPrincipal = typeof AuthorizedPrincipal.Type;

export const ServiceSoftwareOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CurrentVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    NewVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UpdateAvailable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Cancellable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    UpdateStatus: Schema_optionalKey(optionalRestJsonMember(DeploymentStatus)),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AutomatedUpdateDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    OptionalDeployment: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "ServiceSoftwareOptions" }),
);

export type ServiceSoftwareOptions = typeof ServiceSoftwareOptions.Type;

export const AppConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(optionalRestJsonMember(AppConfigType)),
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "AppConfig" }),
);

export type AppConfig = typeof AppConfig.Type;

export const EBSOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EBSEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    VolumeType: Schema_optionalKey(optionalRestJsonMember(VolumeType)),
    VolumeSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Iops: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Throughput: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "EBSOptions" }),
);

export type EBSOptions = typeof EBSOptions.Type;

export const EncryptionAtRestOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    KmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
          schemaPattern_4,
        ),
      ),
    ),
    EncryptionMode: Schema_optionalKey(optionalRestJsonMember(EncryptionMode)),
  }).annotate({ identifier: "EncryptionAtRestOptions" }),
);

export type EncryptionAtRestOptions = typeof EncryptionAtRestOptions.Type;

export const LogPublishingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, LogPublishingOption).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "LogPublishingOptions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogPublishingOptions = typeof LogPublishingOptions.Type;

export const DomainEndpointOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnforceHTTPS: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    TLSSecurityPolicy: Schema_optionalKey(
      optionalRestJsonMember(TLSSecurityPolicy),
    ),
    CustomEndpointEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    CustomEndpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_23,
        ),
      ),
    ),
    CustomEndpointCertificateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "DomainEndpointOptions" }),
);

export type DomainEndpointOptions = typeof DomainEndpointOptions.Type;

export const IdentityCenterOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnabledAPIAccess: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    IdentityCenterInstanceARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_24,
        ),
      ),
    ),
    IdentityCenterInstanceRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(30),
          schemaPattern,
        ),
      ),
    ),
    SubjectKey: Schema_optionalKey(optionalRestJsonMember(SubjectKeyIdCOption)),
    RolesKey: Schema_optionalKey(optionalRestJsonMember(RolesKeyIdCOption)),
  }).annotate({ identifier: "IdentityCenterOptionsInput" }),
);

export type IdentityCenterOptionsInput = typeof IdentityCenterOptionsInput.Type;

export const IdentityCenterOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnabledAPIAccess: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    IdentityCenterInstanceARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_24,
        ),
      ),
    ),
    IdentityCenterInstanceRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(30),
          schemaPattern,
        ),
      ),
    ),
    SubjectKey: Schema_optionalKey(optionalRestJsonMember(SubjectKeyIdCOption)),
    RolesKey: Schema_optionalKey(optionalRestJsonMember(RolesKeyIdCOption)),
    IdentityCenterApplicationARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_34,
        ),
      ),
    ),
    IdentityStoreId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_35,
        ),
      ),
    ),
  }).annotate({ identifier: "IdentityCenterOptions" }),
);

export type IdentityCenterOptions = typeof IdentityCenterOptions.Type;

export const DeploymentStrategyOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeploymentStrategy: DeploymentStrategy,
  }).annotate({ identifier: "DeploymentStrategyOptions" }),
);

export type DeploymentStrategyOptions = typeof DeploymentStrategyOptions.Type;

export const DomainInformationContainer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AWSDomainInformation: Schema_optionalKey(
      optionalRestJsonMember(AWSDomainInformation),
    ),
  }).annotate({ identifier: "DomainInformationContainer" }),
);

export type DomainInformationContainer = typeof DomainInformationContainer.Type;

export const OutboundConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatusCode: Schema_optionalKey(
      optionalRestJsonMember(OutboundConnectionStatusCode),
    ),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "OutboundConnectionStatus" }),
);

export type OutboundConnectionStatus = typeof OutboundConnectionStatus.Type;

export const PackageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicenseRequirement: RequirementLevel,
    LicenseFilepath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_26,
        ),
      ),
    ),
    ConfigurationRequirement: RequirementLevel,
    RequiresRestartForConfigurationUpdate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "PackageConfiguration" }),
);

export type PackageConfiguration = typeof PackageConfiguration.Type;

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcEndpointId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ),
    ),
    VpcEndpointOwner: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    DomainArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_5,
        ),
      ),
    ),
    VpcOptions: Schema_optionalKey(optionalRestJsonMember(VPCDerivedInfo)),
    Status: Schema_optionalKey(optionalRestJsonMember(VpcEndpointStatus)),
    Endpoint: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
  }).annotate({ identifier: "VpcEndpoint" }),
);

export type VpcEndpoint = typeof VpcEndpoint.Type;

export const VpcEndpointSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcEndpointId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ),
    ),
    VpcEndpointOwner: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DomainArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_5,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(VpcEndpointStatus)),
  }).annotate({ identifier: "VpcEndpointSummary" }),
);

export type VpcEndpointSummary = typeof VpcEndpointSummary.Type;

export const ChangeProgressDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChangeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_9,
        ),
      ),
    ),
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ConfigChangeStatus: Schema_optionalKey(
      optionalRestJsonMember(ConfigChangeStatus),
    ),
    InitiatedBy: Schema_optionalKey(optionalRestJsonMember(InitiatedBy)),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ChangeProgressDetails" }),
);

export type ChangeProgressDetails = typeof ChangeProgressDetails.Type;

export const DomainNodesStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NodeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(40),
        ),
      ),
    ),
    NodeType: Schema_optionalKey(optionalRestJsonMember(NodeType)),
    AvailabilityZone: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(15)),
      ),
    ),
    InstanceType: Schema_optionalKey(
      optionalRestJsonMember(OpenSearchPartitionInstanceType),
    ),
    NodeStatus: Schema_optionalKey(optionalRestJsonMember(NodeStatus)),
    StorageType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StorageVolumeType: Schema_optionalKey(optionalRestJsonMember(VolumeType)),
    StorageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DomainNodesStatus" }),
);

export type DomainNodesStatus = typeof DomainNodesStatus.Type;

export const InsightEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: InsightEntityType,
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(28),
          schemaPattern_28,
        ),
      ),
    ),
  }).annotate({ identifier: "InsightEntity" }),
);

export type InsightEntity = typeof InsightEntity.Type;

export const InsightField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Type: InsightFieldType,
    Value: Schema_String,
  }).annotate({ identifier: "InsightField" }),
);

export type InsightField = typeof InsightField.Type;

export const DescribePackagesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(DescribePackagesFilterName),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_29)).check(
          Schema_isMinLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "DescribePackagesFilter" }),
);

export type DescribePackagesFilter = typeof DescribePackagesFilter.Type;

export const ReservedInstanceOffering = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReservedInstanceOfferingId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_9,
        ),
      ),
    ),
    InstanceType: Schema_optionalKey(
      optionalRestJsonMember(OpenSearchPartitionInstanceType),
    ),
    Duration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    FixedPrice: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UsagePrice: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CurrencyCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PaymentOption: Schema_optionalKey(
      optionalRestJsonMember(ReservedInstancePaymentOption),
    ),
    RecurringCharges: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RecurringCharge)),
    ),
  }).annotate({ identifier: "ReservedInstanceOffering" }),
);

export type ReservedInstanceOffering = typeof ReservedInstanceOffering.Type;

export const ReservedInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReservationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    ReservedInstanceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_9,
        ),
      ),
    ),
    BillingSubscriptionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ReservedInstanceOfferingId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    InstanceType: Schema_optionalKey(
      optionalRestJsonMember(OpenSearchPartitionInstanceType),
    ),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Duration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    FixedPrice: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UsagePrice: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CurrencyCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PaymentOption: Schema_optionalKey(
      optionalRestJsonMember(ReservedInstancePaymentOption),
    ),
    RecurringCharges: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RecurringCharge)),
    ),
  }).annotate({ identifier: "ReservedInstance" }),
);

export type ReservedInstance = typeof ReservedInstance.Type;

export const VpcEndpointError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcEndpointId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ),
    ),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(VpcEndpointErrorCode)),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VpcEndpointError" }),
);

export type VpcEndpointError = typeof VpcEndpointError.Type;

export const CapabilityExtendedResponseConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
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
    Schema_Union(
      [
        Schema_Struct({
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
    Schema_Union(
      [
        Schema_Struct({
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
  Schema_Struct({
    reason: Schema_optionalKey(optionalRestJsonMember(CapabilityFailureReason)),
    details: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CapabilityFailure" }),
);

export type CapabilityFailure = typeof CapabilityFailure.Type;

export const InsightFeedbackEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: InsightFeedbackEntityType,
    Value: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern_28,
    ),
  }).annotate({ identifier: "InsightFeedbackEntity" }),
);

export type InsightFeedbackEntity = typeof InsightFeedbackEntity.Type;

export const Insight = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InsightId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_9,
        ),
      ),
    ),
    DisplayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(InsightType)),
    Priority: Schema_optionalKey(optionalRestJsonMember(InsightPriorityLevel)),
    Status: Schema_optionalKey(optionalRestJsonMember(InsightStatus)),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    IsExperimental: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Insight" }),
);

export type Insight = typeof Insight.Type;

export const ScheduledAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String,
    Type: ActionType,
    Severity: ActionSeverity,
    ScheduledTime: Schema_Number.check(Schema_isFinite()),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ScheduledBy: Schema_optionalKey(optionalRestJsonMember(ScheduledBy)),
    Status: Schema_optionalKey(optionalRestJsonMember(ActionStatus)),
    Mandatory: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Cancellable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ScheduledAction" }),
);

export type ScheduledAction = typeof ScheduledAction.Type;

export const InboundConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatusCode: Schema_optionalKey(
      optionalRestJsonMember(InboundConnectionStatusCode),
    ),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InboundConnectionStatus" }),
);

export type InboundConnectionStatus = typeof InboundConnectionStatus.Type;

export const SAMLOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Idp: Schema_optionalKey(optionalRestJsonMember(SAMLIdp)),
    MasterUserName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    MasterBackendRole: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    SubjectKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RolesKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SessionTimeoutMinutes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SAMLOptionsInput" }),
);

export type SAMLOptionsInput = typeof SAMLOptionsInput.Type;

export const SAMLOptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Idp: Schema_optionalKey(optionalRestJsonMember(SAMLIdp)),
    SubjectKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RolesKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SessionTimeoutMinutes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SAMLOptionsOutput" }),
);

export type SAMLOptionsOutput = typeof SAMLOptionsOutput.Type;

export const OffPeakWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WindowStartTime: Schema_optionalKey(
      optionalRestJsonMember(WindowStartTime),
    ),
  }).annotate({ identifier: "OffPeakWindow" }),
);

export type OffPeakWindow = typeof OffPeakWindow.Type;

export const NaturalLanguageQueryGenerationOptionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DesiredState: Schema_optionalKey(
        optionalRestJsonMember(NaturalLanguageQueryGenerationDesiredState),
      ),
    }).annotate({ identifier: "NaturalLanguageQueryGenerationOptionsInput" }),
  );

export type NaturalLanguageQueryGenerationOptionsInput =
  typeof NaturalLanguageQueryGenerationOptionsInput.Type;

export const AutoTuneOptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(optionalRestJsonMember(AutoTuneState)),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UseOffPeakWindow: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "AutoTuneOptionsOutput" }),
);

export type AutoTuneOptionsOutput = typeof AutoTuneOptionsOutput.Type;

export const AutoTuneStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdateDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdateVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    State: AutoTuneState,
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PendingDeletion: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AutoTuneStatus" }),
);

export type AutoTuneStatus = typeof AutoTuneStatus.Type;

export const ModifyingProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ActiveValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PendingValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ValueType: Schema_optionalKey(optionalRestJsonMember(PropertyValueType)),
  }).annotate({ identifier: "ModifyingProperties" }),
);

export type ModifyingProperties = typeof ModifyingProperties.Type;

export const AutomatedSnapshotPauseOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_Boolean,
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(PauseState)),
    }).annotate({ identifier: "AutomatedSnapshotPauseOptions" }),
);

export type AutomatedSnapshotPauseOptions =
  typeof AutomatedSnapshotPauseOptions.Type;

export const CrossClusterSearchConnectionProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SkipUnavailable: Schema_optionalKey(
        optionalRestJsonMember(SkipUnavailableStatus),
      ),
    }).annotate({ identifier: "CrossClusterSearchConnectionProperties" }),
  );

export type CrossClusterSearchConnectionProperties =
  typeof CrossClusterSearchConnectionProperties.Type;

export const ValidationFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Severity: Schema_optionalKey(
      optionalRestJsonMember(ValidationFailureSeverity),
    ),
  }).annotate({ identifier: "ValidationFailure" }),
);

export type ValidationFailure = typeof ValidationFailure.Type;

export const AvailabilityZoneInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvailabilityZoneName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(15)),
      ),
    ),
    ZoneStatus: Schema_optionalKey(optionalRestJsonMember(ZoneStatus)),
    ConfiguredDataNodeCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    AvailableDataNodeCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    TotalShards: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    TotalUnAssignedShards: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
  }).annotate({ identifier: "AvailabilityZoneInfo" }),
);

export type AvailabilityZoneInfo = typeof AvailabilityZoneInfo.Type;

export const ExportOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    types: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    objects: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SavedObjectIdentifier)),
    ),
    includeReferencesDeep: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "ExportOptions" }),
);

export type ExportOptions = typeof ExportOptions.Type;

export const Duration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
    ),
    Unit: Schema_optionalKey(optionalRestJsonMember(TimeUnit)),
  }).annotate({ identifier: "Duration" }),
);

export type Duration = typeof Duration.Type;

export const NaturalLanguageQueryGenerationOptionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DesiredState: Schema_optionalKey(
        optionalRestJsonMember(NaturalLanguageQueryGenerationDesiredState),
      ),
      CurrentState: Schema_optionalKey(
        optionalRestJsonMember(NaturalLanguageQueryGenerationCurrentState),
      ),
    }).annotate({ identifier: "NaturalLanguageQueryGenerationOptionsOutput" }),
  );

export type NaturalLanguageQueryGenerationOptionsOutput =
  typeof NaturalLanguageQueryGenerationOptionsOutput.Type;

export const ScheduledAutoTuneDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Date: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ActionType: Schema_optionalKey(
      optionalRestJsonMember(ScheduledAutoTuneActionType),
    ),
    Action: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Severity: Schema_optionalKey(
      optionalRestJsonMember(ScheduledAutoTuneSeverityType),
    ),
  }).annotate({ identifier: "ScheduledAutoTuneDetails" }),
);

export type ScheduledAutoTuneDetails = typeof ScheduledAutoTuneDetails.Type;

export const OptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdateDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdateVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    State: OptionState,
    PendingDeletion: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "OptionStatus" }),
);

export type OptionStatus = typeof OptionStatus.Type;

export const StorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StorageTypeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StorageSubTypeName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    StorageTypeLimits: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StorageTypeLimit)),
    ),
  }).annotate({ identifier: "StorageType" }),
);

export type StorageType = typeof StorageType.Type;

export const InstanceLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceCountLimits: Schema_optionalKey(
      optionalRestJsonMember(InstanceCountLimits),
    ),
  }).annotate({ identifier: "InstanceLimits" }),
);

export type InstanceLimits = typeof InstanceLimits.Type;

export const DivergentField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    SourceValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10240),
        ),
      ),
    ),
    TargetValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10240),
        ),
      ),
    ),
    Policy: Schema_optionalKey(optionalRestJsonMember(DiffFieldPolicy)),
  }).annotate({ identifier: "DivergentField" }),
);

export type DivergentField = typeof DivergentField.Type;

export const ListDataSourceAttachmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      attachments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataSourceAttachmentSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDataSourceAttachmentsResponseContent =
  typeof ListDataSourceAttachmentsResponseContent.Type;

export const DescribeDomainReplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_5,
          ),
        ),
      ),
      Role: Schema_optionalKey(optionalRestJsonMember(ReplicationRole)),
      Peers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReplicationPeer)),
      ),
    }),
  );

export type DescribeDomainReplicationResponseContent =
  typeof DescribeDomainReplicationResponseContent.Type;

export const ListInstanceTypeDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceTypeDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InstanceTypeDetails)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListInstanceTypeDetailsResponseContent =
  typeof ListInstanceTypeDetailsResponseContent.Type;

export const NodeOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NodeType: Schema_optionalKey(optionalRestJsonMember(NodeOptionsNodeType)),
    NodeConfig: Schema_optionalKey(optionalRestJsonMember(NodeConfig)),
  }).annotate({ identifier: "NodeOption" }),
);

export type NodeOption = typeof NodeOption.Type;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ApplicationSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListApplicationsResponseContent =
  typeof ListApplicationsResponseContent.Type;

export const ListDomainMaintenancesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainMaintenances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DomainMaintenanceDetails)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDomainMaintenancesResponseContent =
  typeof ListDomainMaintenancesResponseContent.Type;

export const ListMigrationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      migrations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MigrationSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMigrationsResponseContent =
  typeof ListMigrationsResponseContent.Type;

export const UpgradeHistory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UpgradeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StartTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpgradeStatus: Schema_optionalKey(optionalRestJsonMember(UpgradeStatus)),
    StepsList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UpgradeStepItem)),
    ),
  }).annotate({ identifier: "UpgradeHistory" }),
);

export type UpgradeHistory = typeof UpgradeHistory.Type;

export const ListDomainNamesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainNames: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DomainInfo)),
      ),
    }),
);

export type ListDomainNamesResponseContent =
  typeof ListDomainNamesResponseContent.Type;

export const AddDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    Name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(80),
      schemaPattern_2,
    ),
    DataSourceType: DataSourceType,
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type AddDataSourceRequest = typeof AddDataSourceRequest.Type;

export const GetDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSourceType: Schema_optionalKey(
        optionalRestJsonMember(DataSourceType),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(80),
            schemaPattern_2,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(DataSourceStatus)),
    }),
);

export type GetDataSourceResponseContent =
  typeof GetDataSourceResponseContent.Type;

export const UpdateDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    Name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(80),
      schemaPattern_2,
    ),
    DataSourceType: DataSourceType,
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(DataSourceStatus)),
  }),
);

export type UpdateDataSourceRequest = typeof UpdateDataSourceRequest.Type;

export const DataSourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSourceType: Schema_optionalKey(optionalRestJsonMember(DataSourceType)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(80),
          schemaPattern_2,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(DataSourceStatus)),
  }).annotate({ identifier: "DataSourceDetails" }),
);

export type DataSourceDetails = typeof DataSourceDetails.Type;

export const AddDirectQueryDataSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSourceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(80),
        schemaPattern_2,
      ),
      DataSourceType: DirectQueryDataSourceType,
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      OpenSearchArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(20),
              Schema_isMaxCodePoints(2048),
              schemaPattern_4,
            ),
          ),
        ),
      ),
      DataSourceAccessPolicy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(102400),
            schemaPattern_4,
          ),
        ),
      ),
      TagList: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
);

export type AddDirectQueryDataSourceRequest =
  typeof AddDirectQueryDataSourceRequest.Type;

export const GetDirectQueryDataSourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSourceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(80),
            schemaPattern_2,
          ),
        ),
      ),
      DataSourceType: Schema_optionalKey(
        optionalRestJsonMember(DirectQueryDataSourceType),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      OpenSearchArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(20),
              Schema_isMaxCodePoints(2048),
              schemaPattern_4,
            ),
          ),
        ),
      ),
      DataSourceAccessPolicy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(102400),
            schemaPattern_4,
          ),
        ),
      ),
      DataSourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDirectQueryDataSourceResponseContent =
  typeof GetDirectQueryDataSourceResponseContent.Type;

export const UpdateDirectQueryDataSourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSourceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(80),
        schemaPattern_2,
      ),
      DataSourceType: DirectQueryDataSourceType,
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      OpenSearchArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(20),
              Schema_isMaxCodePoints(2048),
              schemaPattern_4,
            ),
          ),
        ),
      ),
      DataSourceAccessPolicy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(102400),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type UpdateDirectQueryDataSourceRequest =
  typeof UpdateDirectQueryDataSourceRequest.Type;

export const DirectQueryDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(80),
          schemaPattern_2,
        ),
      ),
    ),
    DataSourceType: Schema_optionalKey(
      optionalRestJsonMember(DirectQueryDataSourceType),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    OpenSearchArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    ),
    DataSourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TagList: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "DirectQueryDataSource" }),
);

export type DirectQueryDataSource = typeof DirectQueryDataSource.Type;

export const AssociatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageID: Schema_String.check(schemaPattern_6),
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    PrerequisitePackageIDList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_6)),
      ),
    ),
    AssociationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PackageAssociationConfiguration),
    ),
  }),
);

export type AssociatePackageRequest = typeof AssociatePackageRequest.Type;

export const DomainPackageDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageID: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    PackageName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    PackageType: Schema_optionalKey(optionalRestJsonMember(PackageType)),
    LastUpdated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DomainName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(28),
          schemaPattern,
        ),
      ),
    ),
    DomainPackageStatus: Schema_optionalKey(
      optionalRestJsonMember(DomainPackageStatus),
    ),
    PackageVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PrerequisitePackageIDList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_6)),
      ),
    ),
    ReferencePath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorDetails: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
    AssociationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PackageAssociationConfiguration),
    ),
  }).annotate({ identifier: "DomainPackageDetails" }),
);

export type DomainPackageDetails = typeof DomainPackageDetails.Type;

export const PackageDetailsForAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PackageID: Schema_String.check(schemaPattern_6),
      PrerequisitePackageIDList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_6)),
        ),
      ),
      AssociationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PackageAssociationConfiguration),
      ),
    }).annotate({ identifier: "PackageDetailsForAssociation" }),
);

export type PackageDetailsForAssociation =
  typeof PackageDetailsForAssociation.Type;

export const AuthorizeVpcEndpointAccessResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthorizedPrincipal: AuthorizedPrincipal,
    }),
  );

export type AuthorizeVpcEndpointAccessResponseContent =
  typeof AuthorizeVpcEndpointAccessResponseContent.Type;

export const ListVpcEndpointAccessResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthorizedPrincipalList: Schema_Array(AuthorizedPrincipal),
      NextToken: Schema_String,
    }),
  );

export type ListVpcEndpointAccessResponseContent =
  typeof ListVpcEndpointAccessResponseContent.Type;

export const CancelServiceSoftwareUpdateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceSoftwareOptions: Schema_optionalKey(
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
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(30),
      schemaPattern,
    ),
    dataSources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DataSource)),
    ),
    iamIdentityCenterOptions: Schema_optionalKey(
      optionalRestJsonMember(IamIdentityCenterOptionsInput),
    ),
    appConfigs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AppConfig).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    tagList: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(30),
            schemaPattern,
          ),
        ),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      dataSources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataSource)),
      ),
      iamIdentityCenterOptions: Schema_optionalKey(
        optionalRestJsonMember(IamIdentityCenterOptions),
      ),
      appConfigs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AppConfig).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      tagList: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type CreateApplicationResponseContent =
  typeof CreateApplicationResponseContent.Type;

export const GetApplicationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(30),
            schemaPattern,
          ),
        ),
      ),
      endpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(ApplicationStatus)),
      iamIdentityCenterOptions: Schema_optionalKey(
        optionalRestJsonMember(IamIdentityCenterOptions),
      ),
      dataSources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataSource)),
      ),
      appConfigs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AppConfig).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type GetApplicationResponseContent =
  typeof GetApplicationResponseContent.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_7),
    dataSources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DataSource)),
    ),
    appConfigs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AppConfig).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    iamIdentityCenterOptions: Schema_optionalKey(
      optionalRestJsonMember(IamIdentityCenterOptionsInput),
    ),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const UpdateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(30),
            schemaPattern,
          ),
        ),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      dataSources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataSource)),
      ),
      iamIdentityCenterOptions: Schema_optionalKey(
        optionalRestJsonMember(IamIdentityCenterOptions),
      ),
      appConfigs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AppConfig).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateApplicationResponseContent =
  typeof UpdateApplicationResponseContent.Type;

export const CreatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    PackageType: PackageType,
    PackageDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    PackageSource: PackageSource,
    PackageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PackageConfiguration),
    ),
    EngineVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    PackageVendingOptions: Schema_optionalKey(
      optionalRestJsonMember(PackageVendingOptions),
    ),
    PackageEncryptionOptions: Schema_optionalKey(
      optionalRestJsonMember(PackageEncryptionOptions),
    ),
  }),
);

export type CreatePackageRequest = typeof CreatePackageRequest.Type;

export const UpdatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageID: Schema_String.check(schemaPattern_6),
    PackageSource: PackageSource,
    PackageDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    CommitMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(160),
        ),
      ),
    ),
    PackageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PackageConfiguration),
    ),
    PackageEncryptionOptions: Schema_optionalKey(
      optionalRestJsonMember(PackageEncryptionOptions),
    ),
  }),
);

export type UpdatePackageRequest = typeof UpdatePackageRequest.Type;

export const PackageDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageID: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    PackageName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    PackageType: Schema_optionalKey(optionalRestJsonMember(PackageType)),
    PackageDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    PackageStatus: Schema_optionalKey(optionalRestJsonMember(PackageStatus)),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AvailablePackageVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ErrorDetails: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
    EngineVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    AvailablePluginProperties: Schema_optionalKey(
      optionalRestJsonMember(PluginProperties),
    ),
    AvailablePackageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PackageConfiguration),
    ),
    AllowListedUserList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(6),
            Schema_isMaxCodePoints(12),
            schemaPattern_19,
          ),
        ),
      ),
    ),
    PackageOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    PackageVendingOptions: Schema_optionalKey(
      optionalRestJsonMember(PackageVendingOptions),
    ),
    PackageEncryptionOptions: Schema_optionalKey(
      optionalRestJsonMember(PackageEncryptionOptions),
    ),
  }).annotate({ identifier: "PackageDetails" }),
);

export type PackageDetails = typeof PackageDetails.Type;

export const PackageVersionHistory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CommitMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(160),
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PluginProperties: Schema_optionalKey(
      optionalRestJsonMember(PluginProperties),
    ),
    PackageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PackageConfiguration),
    ),
  }).annotate({ identifier: "PackageVersionHistory" }),
);

export type PackageVersionHistory = typeof PackageVersionHistory.Type;

export const CreateVpcEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      VpcEndpointSummary: VpcEndpointSummary,
    }),
  );

export type DeleteVpcEndpointResponseContent =
  typeof DeleteVpcEndpointResponseContent.Type;

export const ListVpcEndpointsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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

export const UpgradeDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UpgradeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DomainName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(28),
            schemaPattern,
          ),
        ),
      ),
      TargetVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(18),
            schemaPattern_11,
          ),
        ),
      ),
      PerformCheckOnly: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      AdvancedOptions: Schema_optionalKey(
        optionalRestJsonMember(AdvancedOptions),
      ),
      ChangeProgressDetails: Schema_optionalKey(
        optionalRestJsonMember(ChangeProgressDetails),
      ),
    }),
);

export type UpgradeDomainResponseContent =
  typeof UpgradeDomainResponseContent.Type;

export const DescribeDomainNodesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainNodesStatusList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DomainNodesStatus)),
      ),
    }),
  );

export type DescribeDomainNodesResponseContent =
  typeof DescribeDomainNodesResponseContent.Type;

export const DescribeInsightDetailsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Entity: InsightEntity,
      InsightId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_9,
      ),
      ShowHtmlContent: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type DescribeInsightDetailsRequest =
  typeof DescribeInsightDetailsRequest.Type;

export const ListInsightsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entity: InsightEntity,
    TimeRange: Schema_optionalKey(optionalRestJsonMember(InsightTimeRange)),
    SortOrder: Schema_optionalKey(optionalRestJsonMember(InsightSortOrder)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListInsightsRequest = typeof ListInsightsRequest.Type;

export const DescribeInsightDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Fields: Schema_Array(InsightField),
    }),
  );

export type DescribeInsightDetailsResponseContent =
  typeof DescribeInsightDetailsResponseContent.Type;

export const DescribePackagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DescribePackagesFilter)),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribePackagesRequest = typeof DescribePackagesRequest.Type;

export const DescribeReservedInstanceOfferingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ReservedInstanceOfferings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReservedInstanceOffering)),
      ),
    }),
  );

export type DescribeReservedInstanceOfferingsResponseContent =
  typeof DescribeReservedInstanceOfferingsResponseContent.Type;

export const DescribeReservedInstancesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ReservedInstances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReservedInstance)),
      ),
    }),
  );

export type DescribeReservedInstancesResponseContent =
  typeof DescribeReservedInstancesResponseContent.Type;

export const DescribeVpcEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcEndpoints: Schema_Array(VpcEndpoint),
      VpcEndpointErrors: Schema_Array(VpcEndpointError),
    }),
  );

export type DescribeVpcEndpointsResponseContent =
  typeof DescribeVpcEndpointsResponseContent.Type;

export const RegisterCapabilityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(schemaPattern_7),
    capabilityName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(30),
      schemaPattern_15,
    ),
    capabilityConfig: CapabilityBaseRequestConfig,
  }),
);

export type RegisterCapabilityRequest = typeof RegisterCapabilityRequest.Type;

export const RegisterCapabilityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      capabilityName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(30),
            schemaPattern_15,
          ),
        ),
      ),
      applicationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(CapabilityStatus)),
      capabilityConfig: Schema_optionalKey(
        optionalRestJsonMember(CapabilityBaseResponseConfig),
      ),
    }),
  );

export type RegisterCapabilityResponseContent =
  typeof RegisterCapabilityResponseContent.Type;

export const GetCapabilityResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      capabilityName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(30),
            schemaPattern_15,
          ),
        ),
      ),
      applicationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(CapabilityStatus)),
      capabilityConfig: Schema_optionalKey(
        optionalRestJsonMember(CapabilityExtendedResponseConfig),
      ),
      failures: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CapabilityFailure)),
      ),
    }),
);

export type GetCapabilityResponseContent =
  typeof GetCapabilityResponseContent.Type;

export const InsightFeedbackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entity: InsightFeedbackEntity,
    InsightId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_9,
    ),
    Thumbs: InsightFeedbackThumbs,
    FeedbackText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }),
);

export type InsightFeedbackRequest = typeof InsightFeedbackRequest.Type;

export const ListInsightsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Insights: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Insight)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListInsightsResponseContent =
  typeof ListInsightsResponseContent.Type;

export const ListScheduledActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ScheduledActions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ScheduledAction)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListScheduledActionsResponseContent =
  typeof ListScheduledActionsResponseContent.Type;

export const UpdateScheduledActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ScheduledAction: Schema_optionalKey(
        optionalRestJsonMember(ScheduledAction),
      ),
    }),
  );

export type UpdateScheduledActionResponseContent =
  typeof UpdateScheduledActionResponseContent.Type;

export const InboundConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LocalDomainInfo: Schema_optionalKey(
      optionalRestJsonMember(DomainInformationContainer),
    ),
    RemoteDomainInfo: Schema_optionalKey(
      optionalRestJsonMember(DomainInformationContainer),
    ),
    ConnectionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    ConnectionStatus: Schema_optionalKey(
      optionalRestJsonMember(InboundConnectionStatus),
    ),
    ConnectionMode: Schema_optionalKey(optionalRestJsonMember(ConnectionMode)),
  }).annotate({ identifier: "InboundConnection" }),
);

export type InboundConnection = typeof InboundConnection.Type;

export const AdvancedSecurityOptionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      InternalUserDatabaseEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      MasterUserOptions: Schema_optionalKey(
        optionalRestJsonMember(MasterUserOptions),
      ),
      SAMLOptions: Schema_optionalKey(optionalRestJsonMember(SAMLOptionsInput)),
      JWTOptions: Schema_optionalKey(optionalRestJsonMember(JWTOptionsInput)),
      IAMFederationOptions: Schema_optionalKey(
        optionalRestJsonMember(IAMFederationOptionsInput),
      ),
      AnonymousAuthEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AdvancedSecurityOptionsInput" }),
);

export type AdvancedSecurityOptionsInput =
  typeof AdvancedSecurityOptionsInput.Type;

export const AdvancedSecurityOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    InternalUserDatabaseEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    SAMLOptions: Schema_optionalKey(optionalRestJsonMember(SAMLOptionsOutput)),
    JWTOptions: Schema_optionalKey(optionalRestJsonMember(JWTOptionsOutput)),
    IAMFederationOptions: Schema_optionalKey(
      optionalRestJsonMember(IAMFederationOptionsOutput),
    ),
    AnonymousAuthDisableDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AnonymousAuthEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "AdvancedSecurityOptions" }),
);

export type AdvancedSecurityOptions = typeof AdvancedSecurityOptions.Type;

export const OffPeakWindowOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    OffPeakWindow: Schema_optionalKey(optionalRestJsonMember(OffPeakWindow)),
  }).annotate({ identifier: "OffPeakWindowOptions" }),
);

export type OffPeakWindowOptions = typeof OffPeakWindowOptions.Type;

export const AIMLOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NaturalLanguageQueryGenerationOptions: Schema_optionalKey(
      optionalRestJsonMember(NaturalLanguageQueryGenerationOptionsInput),
    ),
    S3VectorsEngine: Schema_optionalKey(
      optionalRestJsonMember(S3VectorsEngine),
    ),
    ServerlessVectorAcceleration: Schema_optionalKey(
      optionalRestJsonMember(ServerlessVectorAcceleration),
    ),
  }).annotate({ identifier: "AIMLOptionsInput" }),
);

export type AIMLOptionsInput = typeof AIMLOptionsInput.Type;

export const ConnectionProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Endpoint: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
    CrossClusterSearch: Schema_optionalKey(
      optionalRestJsonMember(CrossClusterSearchConnectionProperties),
    ),
  }).annotate({ identifier: "ConnectionProperties" }),
);

export type ConnectionProperties = typeof ConnectionProperties.Type;

export const ChangeProgressStatusDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChangeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_9,
          ),
        ),
      ),
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(OverallChangeStatus)),
      PendingProperties: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      CompletedProperties: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      TotalNumberOfStages: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      ChangeProgressStages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChangeProgressStage)),
      ),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ConfigChangeStatus: Schema_optionalKey(
        optionalRestJsonMember(ConfigChangeStatus),
      ),
      InitiatedBy: Schema_optionalKey(optionalRestJsonMember(InitiatedBy)),
      ValidationFailures: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ValidationFailure)),
      ),
      AcceptedWarnings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(25),
          ),
        ),
      ),
    }).annotate({ identifier: "ChangeProgressStatusDetails" }),
);

export type ChangeProgressStatusDetails =
  typeof ChangeProgressStatusDetails.Type;

export const DryRunProgressStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DryRunId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_9,
    ),
    DryRunStatus: Schema_String,
    CreationDate: Schema_String,
    UpdateDate: Schema_String,
    ValidationFailures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationFailure)),
    ),
    AcceptedWarnings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(25),
        ),
      ),
    ),
  }).annotate({ identifier: "DryRunProgressStatus" }),
);

export type DryRunProgressStatus = typeof DryRunProgressStatus.Type;

export const EnvironmentInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvailabilityZoneInformation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AvailabilityZoneInfo)),
    ),
  }).annotate({ identifier: "EnvironmentInfo" }),
);

export type EnvironmentInfo = typeof EnvironmentInfo.Type;

export const MigrationOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: MigrationSource,
    workspace: MigrationWorkspace,
    exportOptions: Schema_optionalKey(optionalRestJsonMember(ExportOptions)),
    conflictResolution: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "MigrationOptions" }),
);

export type MigrationOptions = typeof MigrationOptions.Type;

export const AutoTuneMaintenanceSchedule = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StartAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Duration: Schema_optionalKey(optionalRestJsonMember(Duration)),
      CronExpressionForRecurrence: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "AutoTuneMaintenanceSchedule" }),
);

export type AutoTuneMaintenanceSchedule =
  typeof AutoTuneMaintenanceSchedule.Type;

export const AIMLOptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NaturalLanguageQueryGenerationOptions: Schema_optionalKey(
      optionalRestJsonMember(NaturalLanguageQueryGenerationOptionsOutput),
    ),
    S3VectorsEngine: Schema_optionalKey(
      optionalRestJsonMember(S3VectorsEngine),
    ),
    ServerlessVectorAcceleration: Schema_optionalKey(
      optionalRestJsonMember(ServerlessVectorAcceleration),
    ),
  }).annotate({ identifier: "AIMLOptionsOutput" }),
);

export type AIMLOptionsOutput = typeof AIMLOptionsOutput.Type;

export const AutoTuneDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScheduledAutoTuneDetails: Schema_optionalKey(
      optionalRestJsonMember(ScheduledAutoTuneDetails),
    ),
  }).annotate({ identifier: "AutoTuneDetails" }),
);

export type AutoTuneDetails = typeof AutoTuneDetails.Type;

export const VersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(18),
      schemaPattern_11,
    ),
    Status: OptionStatus,
  }).annotate({ identifier: "VersionStatus" }),
);

export type VersionStatus = typeof VersionStatus.Type;

export const EBSOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: EBSOptions,
    Status: OptionStatus,
  }).annotate({ identifier: "EBSOptionsStatus" }),
);

export type EBSOptionsStatus = typeof EBSOptionsStatus.Type;

export const AccessPoliciesStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(102400),
      schemaPattern_4,
    ),
    Status: OptionStatus,
  }).annotate({ identifier: "AccessPoliciesStatus" }),
);

export type AccessPoliciesStatus = typeof AccessPoliciesStatus.Type;

export const IPAddressTypeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: IPAddressType,
    Status: OptionStatus,
  }).annotate({ identifier: "IPAddressTypeStatus" }),
);

export type IPAddressTypeStatus = typeof IPAddressTypeStatus.Type;

export const SnapshotOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: SnapshotOptions,
    Status: OptionStatus,
  }).annotate({ identifier: "SnapshotOptionsStatus" }),
);

export type SnapshotOptionsStatus = typeof SnapshotOptionsStatus.Type;

export const VPCDerivedInfoStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: VPCDerivedInfo,
    Status: OptionStatus,
  }).annotate({ identifier: "VPCDerivedInfoStatus" }),
);

export type VPCDerivedInfoStatus = typeof VPCDerivedInfoStatus.Type;

export const CognitoOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: CognitoOptions,
    Status: OptionStatus,
  }).annotate({ identifier: "CognitoOptionsStatus" }),
);

export type CognitoOptionsStatus = typeof CognitoOptionsStatus.Type;

export const EncryptionAtRestOptionsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Options: EncryptionAtRestOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "EncryptionAtRestOptionsStatus" }),
);

export type EncryptionAtRestOptionsStatus =
  typeof EncryptionAtRestOptionsStatus.Type;

export const NodeToNodeEncryptionOptionsStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Options: NodeToNodeEncryptionOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "NodeToNodeEncryptionOptionsStatus" }),
  );

export type NodeToNodeEncryptionOptionsStatus =
  typeof NodeToNodeEncryptionOptionsStatus.Type;

export const AdvancedOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: AdvancedOptions,
    Status: OptionStatus,
  }).annotate({ identifier: "AdvancedOptionsStatus" }),
);

export type AdvancedOptionsStatus = typeof AdvancedOptionsStatus.Type;

export const LogPublishingOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: Schema_optionalKey(optionalRestJsonMember(LogPublishingOptions)),
    Status: Schema_optionalKey(optionalRestJsonMember(OptionStatus)),
  }).annotate({ identifier: "LogPublishingOptionsStatus" }),
);

export type LogPublishingOptionsStatus = typeof LogPublishingOptionsStatus.Type;

export const DomainEndpointOptionsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Options: DomainEndpointOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "DomainEndpointOptionsStatus" }),
);

export type DomainEndpointOptionsStatus =
  typeof DomainEndpointOptionsStatus.Type;

export const IdentityCenterOptionsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Options: IdentityCenterOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "IdentityCenterOptionsStatus" }),
);

export type IdentityCenterOptionsStatus =
  typeof IdentityCenterOptionsStatus.Type;

export const SoftwareUpdateOptionsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Options: Schema_optionalKey(
        optionalRestJsonMember(SoftwareUpdateOptions),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(OptionStatus)),
    }).annotate({ identifier: "SoftwareUpdateOptionsStatus" }),
);

export type SoftwareUpdateOptionsStatus =
  typeof SoftwareUpdateOptionsStatus.Type;

export const DeploymentStrategyOptionsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Options: DeploymentStrategyOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "DeploymentStrategyOptionsStatus" }),
);

export type DeploymentStrategyOptionsStatus =
  typeof DeploymentStrategyOptionsStatus.Type;

export const AutomatedSnapshotPauseOptionsStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Options: AutomatedSnapshotPauseOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "AutomatedSnapshotPauseOptionsStatus" }),
  );

export type AutomatedSnapshotPauseOptionsStatus =
  typeof AutomatedSnapshotPauseOptionsStatus.Type;

export const UseCaseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: DomainUseCase,
    Status: OptionStatus,
  }).annotate({ identifier: "UseCaseStatus" }),
);

export type UseCaseStatus = typeof UseCaseStatus.Type;

export const EngineModeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: EngineMode,
    Status: OptionStatus,
  }).annotate({ identifier: "EngineModeStatus" }),
);

export type EngineModeStatus = typeof EngineModeStatus.Type;

export const Limits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StorageTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StorageType)),
    ),
    InstanceLimits: Schema_optionalKey(optionalRestJsonMember(InstanceLimits)),
    AdditionalLimits: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AdditionalLimit)),
    ),
  }).annotate({ identifier: "Limits" }),
);

export type Limits = typeof Limits.Type;

export const DivergentItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Fields: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DivergentField).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "DivergentItem" }),
);

export type DivergentItem = typeof DivergentItem.Type;

export const ClusterConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceType: Schema_optionalKey(
      optionalRestJsonMember(OpenSearchPartitionInstanceType),
    ),
    InstanceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DedicatedMasterEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ZoneAwarenessEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ZoneAwarenessConfig: Schema_optionalKey(
      optionalRestJsonMember(ZoneAwarenessConfig),
    ),
    DedicatedMasterType: Schema_optionalKey(
      optionalRestJsonMember(OpenSearchPartitionInstanceType),
    ),
    DedicatedMasterCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    WarmEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    WarmType: Schema_optionalKey(
      optionalRestJsonMember(OpenSearchWarmPartitionInstanceType),
    ),
    WarmCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ColdStorageOptions: Schema_optionalKey(
      optionalRestJsonMember(ColdStorageOptions),
    ),
    MultiAZWithStandbyEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    NodeOptions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NodeOption)),
    ),
  }).annotate({ identifier: "ClusterConfig" }),
);

export type ClusterConfig = typeof ClusterConfig.Type;

export const GetUpgradeHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpgradeHistories: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UpgradeHistory)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetUpgradeHistoryResponseContent =
  typeof GetUpgradeHistoryResponseContent.Type;

export const ListDataSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataSourceDetails)),
      ),
    }),
);

export type ListDataSourcesResponseContent =
  typeof ListDataSourcesResponseContent.Type;

export const ListDirectQueryDataSourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DirectQueryDataSources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DirectQueryDataSource)),
      ),
    }),
  );

export type ListDirectQueryDataSourcesResponseContent =
  typeof ListDirectQueryDataSourcesResponseContent.Type;

export const AssociatePackageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainPackageDetails: Schema_optionalKey(
        optionalRestJsonMember(DomainPackageDetails),
      ),
    }),
);

export type AssociatePackageResponseContent =
  typeof AssociatePackageResponseContent.Type;

export const AssociatePackagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainPackageDetailsList: Schema_optionalKey(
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
    Schema_Struct({
      DomainPackageDetailsList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DomainPackageDetails)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDomainsForPackageResponseContent =
  typeof ListDomainsForPackageResponseContent.Type;

export const ListPackagesForDomainResponseContent =
  ListDomainsForPackageResponseContent;

export type ListPackagesForDomainResponseContent =
  typeof ListPackagesForDomainResponseContent.Type;

export const AssociatePackagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageList: Schema_Array(PackageDetailsForAssociation),
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
  }),
);

export type AssociatePackagesRequest = typeof AssociatePackagesRequest.Type;

export const CreatePackageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PackageDetails: Schema_optionalKey(
        optionalRestJsonMember(PackageDetails),
      ),
    }),
);

export type CreatePackageResponseContent =
  typeof CreatePackageResponseContent.Type;

export const DeletePackageResponseContent = CreatePackageResponseContent;

export type DeletePackageResponseContent =
  typeof DeletePackageResponseContent.Type;

export const DescribePackagesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PackageDetailsList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PackageDetails)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribePackagesResponseContent =
  typeof DescribePackagesResponseContent.Type;

export const UpdatePackageResponseContent = CreatePackageResponseContent;

export type UpdatePackageResponseContent =
  typeof UpdatePackageResponseContent.Type;

export const GetPackageVersionHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PackageID: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      PackageVersionHistoryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PackageVersionHistory)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetPackageVersionHistoryResponseContent =
  typeof GetPackageVersionHistoryResponseContent.Type;

export const AcceptInboundConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Connection: Schema_optionalKey(optionalRestJsonMember(InboundConnection)),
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
    Schema_Struct({
      Connections: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InboundConnection)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      Options: AdvancedSecurityOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "AdvancedSecurityOptionsStatus" }),
);

export type AdvancedSecurityOptionsStatus =
  typeof AdvancedSecurityOptionsStatus.Type;

export const OffPeakWindowOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: Schema_optionalKey(optionalRestJsonMember(OffPeakWindowOptions)),
    Status: Schema_optionalKey(optionalRestJsonMember(OptionStatus)),
  }).annotate({ identifier: "OffPeakWindowOptionsStatus" }),
);

export type OffPeakWindowOptionsStatus = typeof OffPeakWindowOptionsStatus.Type;

export const CreateOutboundConnectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LocalDomainInfo: DomainInformationContainer,
      RemoteDomainInfo: DomainInformationContainer,
      ConnectionAlias: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_13,
      ),
      ConnectionMode: Schema_optionalKey(
        optionalRestJsonMember(ConnectionMode),
      ),
      ConnectionProperties: Schema_optionalKey(
        optionalRestJsonMember(ConnectionProperties),
      ),
    }),
);

export type CreateOutboundConnectionRequest =
  typeof CreateOutboundConnectionRequest.Type;

export const CreateOutboundConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LocalDomainInfo: Schema_optionalKey(
        optionalRestJsonMember(DomainInformationContainer),
      ),
      RemoteDomainInfo: Schema_optionalKey(
        optionalRestJsonMember(DomainInformationContainer),
      ),
      ConnectionAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(100),
            schemaPattern_13,
          ),
        ),
      ),
      ConnectionStatus: Schema_optionalKey(
        optionalRestJsonMember(OutboundConnectionStatus),
      ),
      ConnectionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      ConnectionMode: Schema_optionalKey(
        optionalRestJsonMember(ConnectionMode),
      ),
      ConnectionProperties: Schema_optionalKey(
        optionalRestJsonMember(ConnectionProperties),
      ),
    }),
  );

export type CreateOutboundConnectionResponseContent =
  typeof CreateOutboundConnectionResponseContent.Type;

export const OutboundConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LocalDomainInfo: Schema_optionalKey(
      optionalRestJsonMember(DomainInformationContainer),
    ),
    RemoteDomainInfo: Schema_optionalKey(
      optionalRestJsonMember(DomainInformationContainer),
    ),
    ConnectionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    ConnectionAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_13,
        ),
      ),
    ),
    ConnectionStatus: Schema_optionalKey(
      optionalRestJsonMember(OutboundConnectionStatus),
    ),
    ConnectionMode: Schema_optionalKey(optionalRestJsonMember(ConnectionMode)),
    ConnectionProperties: Schema_optionalKey(
      optionalRestJsonMember(ConnectionProperties),
    ),
  }).annotate({ identifier: "OutboundConnection" }),
);

export type OutboundConnection = typeof OutboundConnection.Type;

export const DescribeDomainChangeProgressResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChangeProgressStatus: Schema_optionalKey(
        optionalRestJsonMember(ChangeProgressStatusDetails),
      ),
    }),
  );

export type DescribeDomainChangeProgressResponseContent =
  typeof DescribeDomainChangeProgressResponseContent.Type;

export const DescribeDomainHealthResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainState: Schema_optionalKey(optionalRestJsonMember(DomainState)),
      AvailabilityZoneCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      ActiveAvailabilityZoneCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      StandByAvailabilityZoneCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      DataNodeCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      DedicatedMaster: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      MasterEligibleNodeCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      WarmNodeCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      MasterNode: Schema_optionalKey(optionalRestJsonMember(MasterNodeStatus)),
      ClusterHealth: Schema_optionalKey(optionalRestJsonMember(DomainHealth)),
      TotalShards: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      TotalUnAssignedShards: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      EnvironmentInformation: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EnvironmentInfo)),
      ),
    }),
  );

export type DescribeDomainHealthResponseContent =
  typeof DescribeDomainHealthResponseContent.Type;

export const StartMigrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(schemaPattern_7),
    migrationOptions: MigrationOptions,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type StartMigrationRequest = typeof StartMigrationRequest.Type;

export const AutoTuneOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DesiredState: Schema_optionalKey(
      optionalRestJsonMember(AutoTuneDesiredState),
    ),
    MaintenanceSchedules: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AutoTuneMaintenanceSchedule).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    UseOffPeakWindow: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "AutoTuneOptionsInput" }),
);

export type AutoTuneOptionsInput = typeof AutoTuneOptionsInput.Type;

export const AutoTuneOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DesiredState: Schema_optionalKey(
      optionalRestJsonMember(AutoTuneDesiredState),
    ),
    RollbackOnDisable: Schema_optionalKey(
      optionalRestJsonMember(RollbackOnDisable),
    ),
    MaintenanceSchedules: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AutoTuneMaintenanceSchedule).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    UseOffPeakWindow: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "AutoTuneOptions" }),
);

export type AutoTuneOptions = typeof AutoTuneOptions.Type;

export const AIMLOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: Schema_optionalKey(optionalRestJsonMember(AIMLOptionsOutput)),
    Status: Schema_optionalKey(optionalRestJsonMember(OptionStatus)),
  }).annotate({ identifier: "AIMLOptionsStatus" }),
);

export type AIMLOptionsStatus = typeof AIMLOptionsStatus.Type;

export const AutoTune = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AutoTuneType: Schema_optionalKey(optionalRestJsonMember(AutoTuneType)),
    AutoTuneDetails: Schema_optionalKey(
      optionalRestJsonMember(AutoTuneDetails),
    ),
  }).annotate({ identifier: "AutoTune" }),
);

export type AutoTune = typeof AutoTune.Type;

export const LimitsByRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Limits).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "LimitsByRole",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LimitsByRole = typeof LimitsByRole.Type;

export const DiffItems = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceOnly: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(1000)),
      ),
    ),
    TargetOnly: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(1000)),
      ),
    ),
    Diverged: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DivergentItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
    ),
  }).annotate({ identifier: "DiffItems" }),
);

export type DiffItems = typeof DiffItems.Type;

export const DomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    ARN: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    Created: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Deleted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Endpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EndpointV2: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Endpoints: Schema_optionalKey(optionalRestJsonMember(EndpointsMap)),
    DomainEndpointV2HostedZoneId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Processing: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    UpgradeProcessing: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    EngineVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(18),
          schemaPattern_11,
        ),
      ),
    ),
    ClusterConfig: ClusterConfig,
    EBSOptions: Schema_optionalKey(optionalRestJsonMember(EBSOptions)),
    AccessPolicies: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(102400),
          schemaPattern_4,
        ),
      ),
    ),
    IPAddressType: Schema_optionalKey(optionalRestJsonMember(IPAddressType)),
    SnapshotOptions: Schema_optionalKey(
      optionalRestJsonMember(SnapshotOptions),
    ),
    VPCOptions: Schema_optionalKey(optionalRestJsonMember(VPCDerivedInfo)),
    CognitoOptions: Schema_optionalKey(optionalRestJsonMember(CognitoOptions)),
    EncryptionAtRestOptions: Schema_optionalKey(
      optionalRestJsonMember(EncryptionAtRestOptions),
    ),
    NodeToNodeEncryptionOptions: Schema_optionalKey(
      optionalRestJsonMember(NodeToNodeEncryptionOptions),
    ),
    AdvancedOptions: Schema_optionalKey(
      optionalRestJsonMember(AdvancedOptions),
    ),
    LogPublishingOptions: Schema_optionalKey(
      optionalRestJsonMember(LogPublishingOptions),
    ),
    ServiceSoftwareOptions: Schema_optionalKey(
      optionalRestJsonMember(ServiceSoftwareOptions),
    ),
    DomainEndpointOptions: Schema_optionalKey(
      optionalRestJsonMember(DomainEndpointOptions),
    ),
    AdvancedSecurityOptions: Schema_optionalKey(
      optionalRestJsonMember(AdvancedSecurityOptions),
    ),
    IdentityCenterOptions: Schema_optionalKey(
      optionalRestJsonMember(IdentityCenterOptions),
    ),
    AutoTuneOptions: Schema_optionalKey(
      optionalRestJsonMember(AutoTuneOptionsOutput),
    ),
    ChangeProgressDetails: Schema_optionalKey(
      optionalRestJsonMember(ChangeProgressDetails),
    ),
    OffPeakWindowOptions: Schema_optionalKey(
      optionalRestJsonMember(OffPeakWindowOptions),
    ),
    SoftwareUpdateOptions: Schema_optionalKey(
      optionalRestJsonMember(SoftwareUpdateOptions),
    ),
    DomainProcessingStatus: Schema_optionalKey(
      optionalRestJsonMember(DomainProcessingStatusType),
    ),
    ModifyingProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ModifyingProperties)),
    ),
    AIMLOptions: Schema_optionalKey(optionalRestJsonMember(AIMLOptionsOutput)),
    DeploymentStrategyOptions: Schema_optionalKey(
      optionalRestJsonMember(DeploymentStrategyOptions),
    ),
    AutomatedSnapshotPauseOptions: Schema_optionalKey(
      optionalRestJsonMember(AutomatedSnapshotPauseOptions),
    ),
    UseCase: Schema_optionalKey(optionalRestJsonMember(DomainUseCase)),
    EngineMode: Schema_optionalKey(optionalRestJsonMember(EngineMode)),
  }).annotate({ identifier: "DomainStatus" }),
);

export type DomainStatus = typeof DomainStatus.Type;

export const ClusterConfigStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: ClusterConfig,
    Status: OptionStatus,
  }).annotate({ identifier: "ClusterConfigStatus" }),
);

export type ClusterConfigStatus = typeof ClusterConfigStatus.Type;

export const DeleteOutboundConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Connection: Schema_optionalKey(
        optionalRestJsonMember(OutboundConnection),
      ),
    }),
  );

export type DeleteOutboundConnectionResponseContent =
  typeof DeleteOutboundConnectionResponseContent.Type;

export const DescribeOutboundConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Connections: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(OutboundConnection)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeOutboundConnectionsResponseContent =
  typeof DescribeOutboundConnectionsResponseContent.Type;

export const CreateDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    EngineVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(18),
          schemaPattern_11,
        ),
      ),
    ),
    ClusterConfig: Schema_optionalKey(optionalRestJsonMember(ClusterConfig)),
    EBSOptions: Schema_optionalKey(optionalRestJsonMember(EBSOptions)),
    AccessPolicies: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(102400),
          schemaPattern_4,
        ),
      ),
    ),
    IPAddressType: Schema_optionalKey(optionalRestJsonMember(IPAddressType)),
    SnapshotOptions: Schema_optionalKey(
      optionalRestJsonMember(SnapshotOptions),
    ),
    VPCOptions: Schema_optionalKey(optionalRestJsonMember(VPCOptions)),
    CognitoOptions: Schema_optionalKey(optionalRestJsonMember(CognitoOptions)),
    EncryptionAtRestOptions: Schema_optionalKey(
      optionalRestJsonMember(EncryptionAtRestOptions),
    ),
    NodeToNodeEncryptionOptions: Schema_optionalKey(
      optionalRestJsonMember(NodeToNodeEncryptionOptions),
    ),
    AdvancedOptions: Schema_optionalKey(
      optionalRestJsonMember(AdvancedOptions),
    ),
    LogPublishingOptions: Schema_optionalKey(
      optionalRestJsonMember(LogPublishingOptions),
    ),
    DomainEndpointOptions: Schema_optionalKey(
      optionalRestJsonMember(DomainEndpointOptions),
    ),
    AdvancedSecurityOptions: Schema_optionalKey(
      optionalRestJsonMember(AdvancedSecurityOptionsInput),
    ),
    IdentityCenterOptions: Schema_optionalKey(
      optionalRestJsonMember(IdentityCenterOptionsInput),
    ),
    TagList: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    AutoTuneOptions: Schema_optionalKey(
      optionalRestJsonMember(AutoTuneOptionsInput),
    ),
    OffPeakWindowOptions: Schema_optionalKey(
      optionalRestJsonMember(OffPeakWindowOptions),
    ),
    SoftwareUpdateOptions: Schema_optionalKey(
      optionalRestJsonMember(SoftwareUpdateOptions),
    ),
    AIMLOptions: Schema_optionalKey(optionalRestJsonMember(AIMLOptionsInput)),
    DeploymentStrategyOptions: Schema_optionalKey(
      optionalRestJsonMember(DeploymentStrategyOptions),
    ),
    AutomatedSnapshotPauseOptions: Schema_optionalKey(
      optionalRestJsonMember(AutomatedSnapshotPauseRequestOptions),
    ),
    UseCase: Schema_optionalKey(optionalRestJsonMember(DomainUseCase)),
    EngineMode: Schema_optionalKey(optionalRestJsonMember(EngineMode)),
  }),
);

export type CreateDomainRequest = typeof CreateDomainRequest.Type;

export const UpdateDomainConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    ClusterConfig: Schema_optionalKey(optionalRestJsonMember(ClusterConfig)),
    EBSOptions: Schema_optionalKey(optionalRestJsonMember(EBSOptions)),
    SnapshotOptions: Schema_optionalKey(
      optionalRestJsonMember(SnapshotOptions),
    ),
    VPCOptions: Schema_optionalKey(optionalRestJsonMember(VPCOptions)),
    CognitoOptions: Schema_optionalKey(optionalRestJsonMember(CognitoOptions)),
    AdvancedOptions: Schema_optionalKey(
      optionalRestJsonMember(AdvancedOptions),
    ),
    AccessPolicies: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(102400),
          schemaPattern_4,
        ),
      ),
    ),
    IPAddressType: Schema_optionalKey(optionalRestJsonMember(IPAddressType)),
    LogPublishingOptions: Schema_optionalKey(
      optionalRestJsonMember(LogPublishingOptions),
    ),
    EncryptionAtRestOptions: Schema_optionalKey(
      optionalRestJsonMember(EncryptionAtRestOptions),
    ),
    DomainEndpointOptions: Schema_optionalKey(
      optionalRestJsonMember(DomainEndpointOptions),
    ),
    NodeToNodeEncryptionOptions: Schema_optionalKey(
      optionalRestJsonMember(NodeToNodeEncryptionOptions),
    ),
    AdvancedSecurityOptions: Schema_optionalKey(
      optionalRestJsonMember(AdvancedSecurityOptionsInput),
    ),
    IdentityCenterOptions: Schema_optionalKey(
      optionalRestJsonMember(IdentityCenterOptionsInput),
    ),
    AutoTuneOptions: Schema_optionalKey(
      optionalRestJsonMember(AutoTuneOptions),
    ),
    DryRun: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    DryRunMode: Schema_optionalKey(optionalRestJsonMember(DryRunMode)),
    OffPeakWindowOptions: Schema_optionalKey(
      optionalRestJsonMember(OffPeakWindowOptions),
    ),
    SoftwareUpdateOptions: Schema_optionalKey(
      optionalRestJsonMember(SoftwareUpdateOptions),
    ),
    AIMLOptions: Schema_optionalKey(optionalRestJsonMember(AIMLOptionsInput)),
    DeploymentStrategyOptions: Schema_optionalKey(
      optionalRestJsonMember(DeploymentStrategyOptions),
    ),
    AutomatedSnapshotPauseOptions: Schema_optionalKey(
      optionalRestJsonMember(AutomatedSnapshotPauseRequestOptions),
    ),
    UseCase: Schema_optionalKey(optionalRestJsonMember(DomainUseCase)),
    EngineMode: Schema_optionalKey(optionalRestJsonMember(EngineMode)),
    AcceptedWarnings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(25),
        ),
      ),
    ),
  }),
);

export type UpdateDomainConfigRequest = typeof UpdateDomainConfigRequest.Type;

export const AutoTuneOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: Schema_optionalKey(optionalRestJsonMember(AutoTuneOptions)),
    Status: Schema_optionalKey(optionalRestJsonMember(AutoTuneStatus)),
  }).annotate({ identifier: "AutoTuneOptionsStatus" }),
);

export type AutoTuneOptionsStatus = typeof AutoTuneOptionsStatus.Type;

export const DescribeDomainAutoTunesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoTunes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AutoTune)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeDomainAutoTunesResponseContent =
  typeof DescribeDomainAutoTunesResponseContent.Type;

export const DescribeInstanceTypeLimitsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LimitsByRole: Schema_optionalKey(optionalRestJsonMember(LimitsByRole)),
    }),
  );

export type DescribeInstanceTypeLimitsResponseContent =
  typeof DescribeInstanceTypeLimitsResponseContent.Type;

export const CategoryDiffResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(optionalRestJsonMember(DiffStatus)),
    InSync: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    SourceOnly: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    TargetOnly: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Diverged: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Items: Schema_optionalKey(optionalRestJsonMember(DiffItems)),
    Truncated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CategoryDiffResult" }),
);

export type CategoryDiffResult = typeof CategoryDiffResult.Type;

export const CreateDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainStatus: Schema_optionalKey(optionalRestJsonMember(DomainStatus)),
    }),
);

export type CreateDomainResponseContent =
  typeof CreateDomainResponseContent.Type;

export const DeleteDomainResponseContent = CreateDomainResponseContent;

export type DeleteDomainResponseContent =
  typeof DeleteDomainResponseContent.Type;

export const DescribeDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainStatus: DomainStatus,
    }),
);

export type DescribeDomainResponseContent =
  typeof DescribeDomainResponseContent.Type;

export const DescribeDomainsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainStatusList: Schema_Array(DomainStatus),
    }),
);

export type DescribeDomainsResponseContent =
  typeof DescribeDomainsResponseContent.Type;

export const DescribeDryRunProgressResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DryRunProgressStatus: Schema_optionalKey(
        optionalRestJsonMember(DryRunProgressStatus),
      ),
      DryRunConfig: Schema_optionalKey(optionalRestJsonMember(DomainStatus)),
      DryRunResults: Schema_optionalKey(optionalRestJsonMember(DryRunResults)),
    }),
  );

export type DescribeDryRunProgressResponseContent =
  typeof DescribeDryRunProgressResponseContent.Type;

export const DomainConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngineVersion: Schema_optionalKey(optionalRestJsonMember(VersionStatus)),
    ClusterConfig: Schema_optionalKey(
      optionalRestJsonMember(ClusterConfigStatus),
    ),
    EBSOptions: Schema_optionalKey(optionalRestJsonMember(EBSOptionsStatus)),
    AccessPolicies: Schema_optionalKey(
      optionalRestJsonMember(AccessPoliciesStatus),
    ),
    IPAddressType: Schema_optionalKey(
      optionalRestJsonMember(IPAddressTypeStatus),
    ),
    SnapshotOptions: Schema_optionalKey(
      optionalRestJsonMember(SnapshotOptionsStatus),
    ),
    VPCOptions: Schema_optionalKey(
      optionalRestJsonMember(VPCDerivedInfoStatus),
    ),
    CognitoOptions: Schema_optionalKey(
      optionalRestJsonMember(CognitoOptionsStatus),
    ),
    EncryptionAtRestOptions: Schema_optionalKey(
      optionalRestJsonMember(EncryptionAtRestOptionsStatus),
    ),
    NodeToNodeEncryptionOptions: Schema_optionalKey(
      optionalRestJsonMember(NodeToNodeEncryptionOptionsStatus),
    ),
    AdvancedOptions: Schema_optionalKey(
      optionalRestJsonMember(AdvancedOptionsStatus),
    ),
    LogPublishingOptions: Schema_optionalKey(
      optionalRestJsonMember(LogPublishingOptionsStatus),
    ),
    DomainEndpointOptions: Schema_optionalKey(
      optionalRestJsonMember(DomainEndpointOptionsStatus),
    ),
    AdvancedSecurityOptions: Schema_optionalKey(
      optionalRestJsonMember(AdvancedSecurityOptionsStatus),
    ),
    IdentityCenterOptions: Schema_optionalKey(
      optionalRestJsonMember(IdentityCenterOptionsStatus),
    ),
    AutoTuneOptions: Schema_optionalKey(
      optionalRestJsonMember(AutoTuneOptionsStatus),
    ),
    ChangeProgressDetails: Schema_optionalKey(
      optionalRestJsonMember(ChangeProgressDetails),
    ),
    OffPeakWindowOptions: Schema_optionalKey(
      optionalRestJsonMember(OffPeakWindowOptionsStatus),
    ),
    SoftwareUpdateOptions: Schema_optionalKey(
      optionalRestJsonMember(SoftwareUpdateOptionsStatus),
    ),
    ModifyingProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ModifyingProperties)),
    ),
    AIMLOptions: Schema_optionalKey(optionalRestJsonMember(AIMLOptionsStatus)),
    DeploymentStrategyOptions: Schema_optionalKey(
      optionalRestJsonMember(DeploymentStrategyOptionsStatus),
    ),
    AutomatedSnapshotPauseOptions: Schema_optionalKey(
      optionalRestJsonMember(AutomatedSnapshotPauseOptionsStatus),
    ),
    UseCase: Schema_optionalKey(optionalRestJsonMember(UseCaseStatus)),
    EngineMode: Schema_optionalKey(optionalRestJsonMember(EngineModeStatus)),
  }).annotate({ identifier: "DomainConfig" }),
);

export type DomainConfig = typeof DomainConfig.Type;

export const CompareDomainConfigurationCategoryMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, CategoryDiffResult).check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(20).annotate({
        expected: "a value with at most 20 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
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
    Schema_Struct({
      DomainConfig: DomainConfig,
    }),
  );

export type DescribeDomainConfigResponseContent =
  typeof DescribeDomainConfigResponseContent.Type;

export const UpdateDomainConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainConfig: DomainConfig,
      DryRunResults: Schema_optionalKey(optionalRestJsonMember(DryRunResults)),
      DryRunProgressStatus: Schema_optionalKey(
        optionalRestJsonMember(DryRunProgressStatus),
      ),
    }),
  );

export type UpdateDomainConfigResponseContent =
  typeof UpdateDomainConfigResponseContent.Type;

export const CompareDomainConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SourceDomainArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_5,
          ),
        ),
      ),
      TargetDomainArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_5,
          ),
        ),
      ),
      Categories: Schema_optionalKey(
        optionalRestJsonMember(CompareDomainConfigurationCategoryMap),
      ),
    }),
  );

export type CompareDomainConfigurationResponseContent =
  typeof CompareDomainConfigurationResponseContent.Type;

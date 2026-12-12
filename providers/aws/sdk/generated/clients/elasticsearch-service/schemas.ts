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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z][a-z0-9\\-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$|^OS_[0-9]{1,2}\\.[0-9]{1,2}$",
      "u",
    ),
  ),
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
  Schema_isPattern(new globalThis.RegExp("^aos-[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-\\.]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z\\*\\.\\\\/\\?-]*$", "u")),
);

export const AcceptInboundCrossClusterSearchConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CrossClusterSearchConnectionId: Schema_String,
    }),
  );

export type AcceptInboundCrossClusterSearchConnectionRequest =
  typeof AcceptInboundCrossClusterSearchConnectionRequest.Type;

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

export const BaseException = DisabledOperationException;

export type BaseException = typeof BaseException.Type;

export const InternalException = DisabledOperationException;

export type InternalException = typeof InternalException.Type;

export const ValidationException = DisabledOperationException;

export type ValidationException = typeof ValidationException.Type;

export const AssociatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageID: Schema_String,
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
  }),
);

export type AssociatePackageRequest = typeof AssociatePackageRequest.Type;

export const AccessDeniedException = DisabledOperationException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = DisabledOperationException;

export type ConflictException = typeof ConflictException.Type;

export const AuthorizeVpcEndpointAccessRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      Account: Schema_String.check(schemaPattern_2),
    }),
  );

export type AuthorizeVpcEndpointAccessRequest =
  typeof AuthorizeVpcEndpointAccessRequest.Type;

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

export const CancelElasticsearchServiceSoftwareUpdateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
    }),
  );

export type CancelElasticsearchServiceSoftwareUpdateRequest =
  typeof CancelElasticsearchServiceSoftwareUpdateRequest.Type;

export const InvalidTypeException = DisabledOperationException;

export type InvalidTypeException = typeof InvalidTypeException.Type;

export const ResourceAlreadyExistsException = DisabledOperationException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const DeleteElasticsearchDomainRequest =
  CancelElasticsearchServiceSoftwareUpdateRequest;

export type DeleteElasticsearchDomainRequest =
  typeof DeleteElasticsearchDomainRequest.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const DeleteInboundCrossClusterSearchConnectionRequest =
  AcceptInboundCrossClusterSearchConnectionRequest;

export type DeleteInboundCrossClusterSearchConnectionRequest =
  typeof DeleteInboundCrossClusterSearchConnectionRequest.Type;

export const DeleteOutboundCrossClusterSearchConnectionRequest =
  AcceptInboundCrossClusterSearchConnectionRequest;

export type DeleteOutboundCrossClusterSearchConnectionRequest =
  typeof DeleteOutboundCrossClusterSearchConnectionRequest.Type;

export const DeletePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageID: Schema_String,
  }),
);

export type DeletePackageRequest = typeof DeletePackageRequest.Type;

export const DeleteVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcEndpointId: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
  }),
);

export type DeleteVpcEndpointRequest = typeof DeleteVpcEndpointRequest.Type;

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
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
  );

export type DescribeDomainChangeProgressRequest =
  typeof DescribeDomainChangeProgressRequest.Type;

export const DescribeElasticsearchDomainRequest =
  CancelElasticsearchServiceSoftwareUpdateRequest;

export type DescribeElasticsearchDomainRequest =
  typeof DescribeElasticsearchDomainRequest.Type;

export const DescribeElasticsearchDomainConfigRequest =
  CancelElasticsearchServiceSoftwareUpdateRequest;

export type DescribeElasticsearchDomainConfigRequest =
  typeof DescribeElasticsearchDomainConfigRequest.Type;

export const DescribeElasticsearchDomainsRequest =
  /* @__PURE__ */ initializeSchema(() =>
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

export type DescribeElasticsearchDomainsRequest =
  typeof DescribeElasticsearchDomainsRequest.Type;

export const InvalidPaginationTokenException = DisabledOperationException;

export type InvalidPaginationTokenException =
  typeof InvalidPaginationTokenException.Type;

export const DescribeReservedElasticsearchInstanceOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedElasticsearchInstanceOfferingId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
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

export type DescribeReservedElasticsearchInstanceOfferingsRequest =
  typeof DescribeReservedElasticsearchInstanceOfferingsRequest.Type;

export const DescribeReservedElasticsearchInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedElasticsearchInstanceId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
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

export type DescribeReservedElasticsearchInstancesRequest =
  typeof DescribeReservedElasticsearchInstancesRequest.Type;

export const DescribeVpcEndpointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VpcEndpointIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    }),
);

export type DescribeVpcEndpointsRequest =
  typeof DescribeVpcEndpointsRequest.Type;

export const DissociatePackageRequest = AssociatePackageRequest;

export type DissociatePackageRequest = typeof DissociatePackageRequest.Type;

export const GetCompatibleElasticsearchVersionsRequest =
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
    }),
  );

export type GetCompatibleElasticsearchVersionsRequest =
  typeof GetCompatibleElasticsearchVersionsRequest.Type;

export const GetPackageVersionHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PackageID: Schema_String,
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

export const GetUpgradeStatusRequest =
  CancelElasticsearchServiceSoftwareUpdateRequest;

export type GetUpgradeStatusRequest = typeof GetUpgradeStatusRequest.Type;

export const ListDomainsForPackageRequest = GetPackageVersionHistoryRequest;

export type ListDomainsForPackageRequest =
  typeof ListDomainsForPackageRequest.Type;

export const ListElasticsearchInstanceTypesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ElasticsearchVersion: Schema_String.check(schemaPattern_4),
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
    }),
  );

export type ListElasticsearchInstanceTypesRequest =
  typeof ListElasticsearchInstanceTypesRequest.Type;

export const ListElasticsearchVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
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

export type ListElasticsearchVersionsRequest =
  typeof ListElasticsearchVersionsRequest.Type;

export const ListElasticsearchVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ElasticsearchVersions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_4)),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListElasticsearchVersionsResponseContent =
  typeof ListElasticsearchVersionsResponseContent.Type;

export const ListPackagesForDomainRequest = DescribeDomainAutoTunesRequest;

export type ListPackagesForDomainRequest =
  typeof ListPackagesForDomainRequest.Type;

export const ListTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ARN: Schema_String,
  }),
);

export type ListTagsRequest = typeof ListTagsRequest.Type;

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

export const ListVpcEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListVpcEndpointsRequest = typeof ListVpcEndpointsRequest.Type;

export const ListVpcEndpointsForDomainRequest = ListVpcEndpointAccessRequest;

export type ListVpcEndpointsForDomainRequest =
  typeof ListVpcEndpointsForDomainRequest.Type;

export const PurchaseReservedElasticsearchInstanceOfferingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedElasticsearchInstanceOfferingId:
        Schema_String.check(schemaPattern_3),
      ReservationName: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(64),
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

export type PurchaseReservedElasticsearchInstanceOfferingRequest =
  typeof PurchaseReservedElasticsearchInstanceOfferingRequest.Type;

export const PurchaseReservedElasticsearchInstanceOfferingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedElasticsearchInstanceId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      ReservationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
  );

export type PurchaseReservedElasticsearchInstanceOfferingResponseContent =
  typeof PurchaseReservedElasticsearchInstanceOfferingResponseContent.Type;

export const RejectInboundCrossClusterSearchConnectionRequest =
  AcceptInboundCrossClusterSearchConnectionRequest;

export type RejectInboundCrossClusterSearchConnectionRequest =
  typeof RejectInboundCrossClusterSearchConnectionRequest.Type;

export const RemoveTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ARN: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type RemoveTagsRequest = typeof RemoveTagsRequest.Type;

export const RevokeVpcEndpointAccessRequest = AuthorizeVpcEndpointAccessRequest;

export type RevokeVpcEndpointAccessRequest =
  typeof RevokeVpcEndpointAccessRequest.Type;

export const StartElasticsearchServiceSoftwareUpdateRequest =
  CancelElasticsearchServiceSoftwareUpdateRequest;

export type StartElasticsearchServiceSoftwareUpdateRequest =
  typeof StartElasticsearchServiceSoftwareUpdateRequest.Type;

export const UpgradeElasticsearchDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      TargetVersion: Schema_String.check(schemaPattern_4),
      PerformCheckOnly: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type UpgradeElasticsearchDomainRequest =
  typeof UpgradeElasticsearchDomainRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const CancelledChangeProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PropertyName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CancelledValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ActiveValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CancelledChangeProperty" }),
);

export type CancelledChangeProperty = typeof CancelledChangeProperty.Type;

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
          schemaPattern_7,
        ),
      ),
    ),
    IdentityPoolId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(55),
          schemaPattern_8,
        ),
      ),
    ),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "CognitoOptions" }),
);

export type CognitoOptions = typeof CognitoOptions.Type;

export const EncryptionAtRestOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    KmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
  }).annotate({ identifier: "EncryptionAtRestOptions" }),
);

export type EncryptionAtRestOptions = typeof EncryptionAtRestOptions.Type;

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

export const DomainEngineMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainEngineMode" }),
);

export type DomainEngineMode = typeof DomainEngineMode.Type;

export const DomainInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OwnerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
    DomainName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    Region: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DomainInformation" }),
);

export type DomainInformation = typeof DomainInformation.Type;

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
    S3Key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PackageSource" }),
);

export type PackageSource = typeof PackageSource.Type;

export const ESPartitionInstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ESPartitionInstanceType" }),
);

export type ESPartitionInstanceType = typeof ESPartitionInstanceType.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    Values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMinLength(1))).check(
          Schema_isMinLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const CompatibleVersionsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    TargetVersions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_4)),
      ),
    ),
  }).annotate({ identifier: "CompatibleVersionsMap" }),
);

export type CompatibleVersionsMap = typeof CompatibleVersionsMap.Type;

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
  }).annotate({ identifier: "PackageVersionHistory" }),
);

export type PackageVersionHistory = typeof PackageVersionHistory.Type;

export const UpgradeStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpgradeStep" }),
);

export type UpgradeStep = typeof UpgradeStep.Type;

export const UpgradeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpgradeStatus" }),
);

export type UpgradeStatus = typeof UpgradeStatus.Type;

export const EngineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EngineType" }),
);

export type EngineType = typeof EngineType.Type;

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

export const ZoneAwarenessConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvailabilityZoneCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ZoneAwarenessConfig" }),
);

export type ZoneAwarenessConfig = typeof ZoneAwarenessConfig.Type;

export const ESWarmPartitionInstanceType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ESWarmPartitionInstanceType" }),
);

export type ESWarmPartitionInstanceType =
  typeof ESWarmPartitionInstanceType.Type;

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

export const LogPublishingOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CloudWatchLogsLogGroupArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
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
    MasterUserARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MasterUserName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
        ),
      ),
    ),
    MasterUserPassword: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(8),
        ),
      ),
    ),
  }).annotate({ identifier: "MasterUserOptions" }),
);

export type MasterUserOptions = typeof MasterUserOptions.Type;

export const AutoTuneDesiredState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoTuneDesiredState" }),
);

export type AutoTuneDesiredState = typeof AutoTuneDesiredState.Type;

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
  }).annotate({ identifier: "VPCDerivedInfo" }),
);

export type VPCDerivedInfo = typeof VPCDerivedInfo.Type;

export const DomainProcessingStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainProcessingStatusType" }),
);

export type DomainProcessingStatusType = typeof DomainProcessingStatusType.Type;

export const OutboundCrossClusterSearchConnectionStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "OutboundCrossClusterSearchConnectionStatusCode",
    }),
  );

export type OutboundCrossClusterSearchConnectionStatusCode =
  typeof OutboundCrossClusterSearchConnectionStatusCode.Type;

export const PackageStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageStatus" }),
);

export type PackageStatus = typeof PackageStatus.Type;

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

export const DescribePackagesFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DescribePackagesFilterName" }),
);

export type DescribePackagesFilterName = typeof DescribePackagesFilterName.Type;

export const ReservedElasticsearchInstancePaymentOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ReservedElasticsearchInstancePaymentOption",
    }),
  );

export type ReservedElasticsearchInstancePaymentOption =
  typeof ReservedElasticsearchInstancePaymentOption.Type;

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

export const RollbackOnDisable = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RollbackOnDisable" }),
);

export type RollbackOnDisable = typeof RollbackOnDisable.Type;

export const InboundCrossClusterSearchConnectionStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "InboundCrossClusterSearchConnectionStatusCode",
    }),
  );

export type InboundCrossClusterSearchConnectionStatusCode =
  typeof InboundCrossClusterSearchConnectionStatusCode.Type;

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

export const AdditionalLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LimitName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LimitValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "AdditionalLimit" }),
);

export type AdditionalLimit = typeof AdditionalLimit.Type;

export const TimeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimeUnit" }),
);

export type TimeUnit = typeof TimeUnit.Type;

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

export const AddTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ARN: Schema_String,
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

export const CancelDomainConfigChangeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DryRun: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      CancelledChangeIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)),
        ),
      ),
      CancelledChangeProperties: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CancelledChangeProperty)),
      ),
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
      schemaPattern_6,
    ),
    VpcOptions: VPCOptions,
  }),
);

export type UpdateVpcEndpointRequest = typeof UpdateVpcEndpointRequest.Type;

export const CreateOutboundCrossClusterSearchConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SourceDomainInfo: DomainInformation,
      DestinationDomainInfo: DomainInformation,
      ConnectionAlias: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(20),
      ),
    }),
  );

export type CreateOutboundCrossClusterSearchConnectionRequest =
  typeof CreateOutboundCrossClusterSearchConnectionRequest.Type;

export const CreatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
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
  }),
);

export type CreatePackageRequest = typeof CreatePackageRequest.Type;

export const UpdatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageID: Schema_String,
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
  }),
);

export type UpdatePackageRequest = typeof UpdatePackageRequest.Type;

export const DescribeElasticsearchInstanceTypeLimitsRequest =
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
      InstanceType: ESPartitionInstanceType,
      ElasticsearchVersion: Schema_String.check(schemaPattern_4),
    }),
  );

export type DescribeElasticsearchInstanceTypeLimitsRequest =
  typeof DescribeElasticsearchInstanceTypeLimitsRequest.Type;

export const ListElasticsearchInstanceTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ElasticsearchInstanceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ESPartitionInstanceType)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListElasticsearchInstanceTypesResponseContent =
  typeof ListElasticsearchInstanceTypesResponseContent.Type;

export const DescribeInboundCrossClusterSearchConnectionsRequest =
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

export type DescribeInboundCrossClusterSearchConnectionsRequest =
  typeof DescribeInboundCrossClusterSearchConnectionsRequest.Type;

export const DescribeOutboundCrossClusterSearchConnectionsRequest =
  DescribeInboundCrossClusterSearchConnectionsRequest;

export type DescribeOutboundCrossClusterSearchConnectionsRequest =
  typeof DescribeOutboundCrossClusterSearchConnectionsRequest.Type;

export const GetCompatibleElasticsearchVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CompatibleElasticsearchVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CompatibleVersionsMap)),
      ),
    }),
  );

export type GetCompatibleElasticsearchVersionsResponseContent =
  typeof GetCompatibleElasticsearchVersionsResponseContent.Type;

export const GetPackageVersionHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PackageID: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PackageVersionHistoryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PackageVersionHistory)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetPackageVersionHistoryResponseContent =
  typeof GetPackageVersionHistoryResponseContent.Type;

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

export const DomainPackageDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageID: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PackageName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(28),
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
    ReferencePath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorDetails: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
  }).annotate({ identifier: "DomainPackageDetails" }),
);

export type DomainPackageDetails = typeof DomainPackageDetails.Type;

export const AuthorizedPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PrincipalType: Schema_optionalKey(optionalRestJsonMember(PrincipalType)),
    Principal: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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

export const ElasticsearchClusterConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceType: Schema_optionalKey(
      optionalRestJsonMember(ESPartitionInstanceType),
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
      optionalRestJsonMember(ESPartitionInstanceType),
    ),
    DedicatedMasterCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    WarmEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    WarmType: Schema_optionalKey(
      optionalRestJsonMember(ESWarmPartitionInstanceType),
    ),
    WarmCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ColdStorageOptions: Schema_optionalKey(
      optionalRestJsonMember(ColdStorageOptions),
    ),
  }).annotate({ identifier: "ElasticsearchClusterConfig" }),
);

export type ElasticsearchClusterConfig = typeof ElasticsearchClusterConfig.Type;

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
          schemaPattern_9,
        ),
      ),
    ),
    CustomEndpointCertificateArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "DomainEndpointOptions" }),
);

export type DomainEndpointOptions = typeof DomainEndpointOptions.Type;

export const DeploymentStrategyOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeploymentStrategy: DeploymentStrategy,
  }).annotate({ identifier: "DeploymentStrategyOptions" }),
);

export type DeploymentStrategyOptions = typeof DeploymentStrategyOptions.Type;

export const OutboundCrossClusterSearchConnectionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StatusCode: Schema_optionalKey(
        optionalRestJsonMember(OutboundCrossClusterSearchConnectionStatusCode),
      ),
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "OutboundCrossClusterSearchConnectionStatus" }),
  );

export type OutboundCrossClusterSearchConnectionStatus =
  typeof OutboundCrossClusterSearchConnectionStatus.Type;

export const PackageDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageID: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PackageName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(28),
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
  }).annotate({ identifier: "PackageDetails" }),
);

export type PackageDetails = typeof PackageDetails.Type;

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcEndpointId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    VpcEndpointOwner: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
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
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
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
          schemaPattern_6,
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

export const ChangeProgressStatusDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChangeId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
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
      ConfigChangeStatus: Schema_optionalKey(
        optionalRestJsonMember(ConfigChangeStatus),
      ),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      InitiatedBy: Schema_optionalKey(optionalRestJsonMember(InitiatedBy)),
    }).annotate({ identifier: "ChangeProgressStatusDetails" }),
);

export type ChangeProgressStatusDetails =
  typeof ChangeProgressStatusDetails.Type;

export const ChangeProgressDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChangeId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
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
    InitiatedBy: Schema_optionalKey(optionalRestJsonMember(InitiatedBy)),
  }).annotate({ identifier: "ChangeProgressDetails" }),
);

export type ChangeProgressDetails = typeof ChangeProgressDetails.Type;

export const DescribePackagesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(DescribePackagesFilterName),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_11)).check(
          Schema_isMinLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "DescribePackagesFilter" }),
);

export type DescribePackagesFilter = typeof DescribePackagesFilter.Type;

export const ReservedElasticsearchInstanceOffering =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedElasticsearchInstanceOfferingId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      ElasticsearchInstanceType: Schema_optionalKey(
        optionalRestJsonMember(ESPartitionInstanceType),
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
        optionalRestJsonMember(ReservedElasticsearchInstancePaymentOption),
      ),
      RecurringCharges: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecurringCharge)),
      ),
    }).annotate({ identifier: "ReservedElasticsearchInstanceOffering" }),
  );

export type ReservedElasticsearchInstanceOffering =
  typeof ReservedElasticsearchInstanceOffering.Type;

export const ReservedElasticsearchInstance = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReservationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      ReservedElasticsearchInstanceId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      ReservedElasticsearchInstanceOfferingId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ElasticsearchInstanceType: Schema_optionalKey(
        optionalRestJsonMember(ESPartitionInstanceType),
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
      ElasticsearchInstanceCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PaymentOption: Schema_optionalKey(
        optionalRestJsonMember(ReservedElasticsearchInstancePaymentOption),
      ),
      RecurringCharges: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecurringCharge)),
      ),
    }).annotate({ identifier: "ReservedElasticsearchInstance" }),
);

export type ReservedElasticsearchInstance =
  typeof ReservedElasticsearchInstance.Type;

export const VpcEndpointError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcEndpointId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(VpcEndpointErrorCode)),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VpcEndpointError" }),
);

export type VpcEndpointError = typeof VpcEndpointError.Type;

export const InboundCrossClusterSearchConnectionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StatusCode: Schema_optionalKey(
        optionalRestJsonMember(InboundCrossClusterSearchConnectionStatusCode),
      ),
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "InboundCrossClusterSearchConnectionStatus" }),
  );

export type InboundCrossClusterSearchConnectionStatus =
  typeof InboundCrossClusterSearchConnectionStatus.Type;

export const SAMLOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Idp: Schema_optionalKey(optionalRestJsonMember(SAMLIdp)),
    MasterUserName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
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

export const AutoTuneOptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(optionalRestJsonMember(AutoTuneState)),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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

export const DissociatePackageResponseContent = AssociatePackageResponseContent;

export type DissociatePackageResponseContent =
  typeof DissociatePackageResponseContent.Type;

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

export const CancelElasticsearchServiceSoftwareUpdateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceSoftwareOptions: Schema_optionalKey(
        optionalRestJsonMember(ServiceSoftwareOptions),
      ),
    }),
  );

export type CancelElasticsearchServiceSoftwareUpdateResponseContent =
  typeof CancelElasticsearchServiceSoftwareUpdateResponseContent.Type;

export const StartElasticsearchServiceSoftwareUpdateResponseContent =
  CancelElasticsearchServiceSoftwareUpdateResponseContent;

export type StartElasticsearchServiceSoftwareUpdateResponseContent =
  typeof StartElasticsearchServiceSoftwareUpdateResponseContent.Type;

export const CreateOutboundCrossClusterSearchConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SourceDomainInfo: Schema_optionalKey(
        optionalRestJsonMember(DomainInformation),
      ),
      DestinationDomainInfo: Schema_optionalKey(
        optionalRestJsonMember(DomainInformation),
      ),
      ConnectionAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(20),
          ),
        ),
      ),
      ConnectionStatus: Schema_optionalKey(
        optionalRestJsonMember(OutboundCrossClusterSearchConnectionStatus),
      ),
      CrossClusterSearchConnectionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateOutboundCrossClusterSearchConnectionResponseContent =
  typeof CreateOutboundCrossClusterSearchConnectionResponseContent.Type;

export const OutboundCrossClusterSearchConnection =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SourceDomainInfo: Schema_optionalKey(
        optionalRestJsonMember(DomainInformation),
      ),
      DestinationDomainInfo: Schema_optionalKey(
        optionalRestJsonMember(DomainInformation),
      ),
      CrossClusterSearchConnectionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ConnectionAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(20),
          ),
        ),
      ),
      ConnectionStatus: Schema_optionalKey(
        optionalRestJsonMember(OutboundCrossClusterSearchConnectionStatus),
      ),
    }).annotate({ identifier: "OutboundCrossClusterSearchConnection" }),
  );

export type OutboundCrossClusterSearchConnection =
  typeof OutboundCrossClusterSearchConnection.Type;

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

export const UpgradeElasticsearchDomainResponseContent =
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
      TargetVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      PerformCheckOnly: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      ChangeProgressDetails: Schema_optionalKey(
        optionalRestJsonMember(ChangeProgressDetails),
      ),
    }),
  );

export type UpgradeElasticsearchDomainResponseContent =
  typeof UpgradeElasticsearchDomainResponseContent.Type;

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

export const DescribeReservedElasticsearchInstanceOfferingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ReservedElasticsearchInstanceOfferings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ReservedElasticsearchInstanceOffering),
        ),
      ),
    }),
  );

export type DescribeReservedElasticsearchInstanceOfferingsResponseContent =
  typeof DescribeReservedElasticsearchInstanceOfferingsResponseContent.Type;

export const DescribeReservedElasticsearchInstancesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ReservedElasticsearchInstances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReservedElasticsearchInstance)),
      ),
    }),
  );

export type DescribeReservedElasticsearchInstancesResponseContent =
  typeof DescribeReservedElasticsearchInstancesResponseContent.Type;

export const DescribeVpcEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcEndpoints: Schema_Array(VpcEndpoint),
      VpcEndpointErrors: Schema_Array(VpcEndpointError),
    }),
  );

export type DescribeVpcEndpointsResponseContent =
  typeof DescribeVpcEndpointsResponseContent.Type;

export const InboundCrossClusterSearchConnection =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SourceDomainInfo: Schema_optionalKey(
        optionalRestJsonMember(DomainInformation),
      ),
      DestinationDomainInfo: Schema_optionalKey(
        optionalRestJsonMember(DomainInformation),
      ),
      CrossClusterSearchConnectionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ConnectionStatus: Schema_optionalKey(
        optionalRestJsonMember(InboundCrossClusterSearchConnectionStatus),
      ),
    }).annotate({ identifier: "InboundCrossClusterSearchConnection" }),
  );

export type InboundCrossClusterSearchConnection =
  typeof InboundCrossClusterSearchConnection.Type;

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

export const AutoTuneDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScheduledAutoTuneDetails: Schema_optionalKey(
      optionalRestJsonMember(ScheduledAutoTuneDetails),
    ),
  }).annotate({ identifier: "AutoTuneDetails" }),
);

export type AutoTuneDetails = typeof AutoTuneDetails.Type;

export const ElasticsearchVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: Schema_String.check(schemaPattern_4),
    Status: OptionStatus,
  }).annotate({ identifier: "ElasticsearchVersionStatus" }),
);

export type ElasticsearchVersionStatus = typeof ElasticsearchVersionStatus.Type;

export const ElasticsearchClusterConfigStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Options: ElasticsearchClusterConfig,
      Status: OptionStatus,
    }).annotate({ identifier: "ElasticsearchClusterConfigStatus" }),
  );

export type ElasticsearchClusterConfigStatus =
  typeof ElasticsearchClusterConfigStatus.Type;

export const EBSOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: EBSOptions,
    Status: OptionStatus,
  }).annotate({ identifier: "EBSOptionsStatus" }),
);

export type EBSOptionsStatus = typeof EBSOptionsStatus.Type;

export const AccessPoliciesStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: Schema_String,
    Status: OptionStatus,
  }).annotate({ identifier: "AccessPoliciesStatus" }),
);

export type AccessPoliciesStatus = typeof AccessPoliciesStatus.Type;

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
    Options: DomainEngineMode,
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

export const DeleteOutboundCrossClusterSearchConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CrossClusterSearchConnection: Schema_optionalKey(
        optionalRestJsonMember(OutboundCrossClusterSearchConnection),
      ),
    }),
  );

export type DeleteOutboundCrossClusterSearchConnectionResponseContent =
  typeof DeleteOutboundCrossClusterSearchConnectionResponseContent.Type;

export const DescribeOutboundCrossClusterSearchConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CrossClusterSearchConnections: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(OutboundCrossClusterSearchConnection),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeOutboundCrossClusterSearchConnectionsResponseContent =
  typeof DescribeOutboundCrossClusterSearchConnectionsResponseContent.Type;

export const AcceptInboundCrossClusterSearchConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CrossClusterSearchConnection: Schema_optionalKey(
        optionalRestJsonMember(InboundCrossClusterSearchConnection),
      ),
    }),
  );

export type AcceptInboundCrossClusterSearchConnectionResponseContent =
  typeof AcceptInboundCrossClusterSearchConnectionResponseContent.Type;

export const DeleteInboundCrossClusterSearchConnectionResponseContent =
  AcceptInboundCrossClusterSearchConnectionResponseContent;

export type DeleteInboundCrossClusterSearchConnectionResponseContent =
  typeof DeleteInboundCrossClusterSearchConnectionResponseContent.Type;

export const DescribeInboundCrossClusterSearchConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CrossClusterSearchConnections: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(InboundCrossClusterSearchConnection),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeInboundCrossClusterSearchConnectionsResponseContent =
  typeof DescribeInboundCrossClusterSearchConnectionsResponseContent.Type;

export const RejectInboundCrossClusterSearchConnectionResponseContent =
  AcceptInboundCrossClusterSearchConnectionResponseContent;

export type RejectInboundCrossClusterSearchConnectionResponseContent =
  typeof RejectInboundCrossClusterSearchConnectionResponseContent.Type;

export const ElasticsearchDomainStatus = /* @__PURE__ */ initializeSchema(() =>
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
    ARN: Schema_String,
    Created: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Deleted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Endpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Endpoints: Schema_optionalKey(optionalRestJsonMember(EndpointsMap)),
    Processing: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    UpgradeProcessing: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ElasticsearchVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    ElasticsearchClusterConfig: ElasticsearchClusterConfig,
    EBSOptions: Schema_optionalKey(optionalRestJsonMember(EBSOptions)),
    AccessPolicies: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    AutoTuneOptions: Schema_optionalKey(
      optionalRestJsonMember(AutoTuneOptionsOutput),
    ),
    ChangeProgressDetails: Schema_optionalKey(
      optionalRestJsonMember(ChangeProgressDetails),
    ),
    DomainProcessingStatus: Schema_optionalKey(
      optionalRestJsonMember(DomainProcessingStatusType),
    ),
    ModifyingProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ModifyingProperties)),
    ),
    DeploymentStrategyOptions: Schema_optionalKey(
      optionalRestJsonMember(DeploymentStrategyOptions),
    ),
    AutomatedSnapshotPauseOptions: Schema_optionalKey(
      optionalRestJsonMember(AutomatedSnapshotPauseOptions),
    ),
    UseCase: Schema_optionalKey(optionalRestJsonMember(DomainUseCase)),
    EngineMode: Schema_optionalKey(optionalRestJsonMember(DomainEngineMode)),
  }).annotate({ identifier: "ElasticsearchDomainStatus" }),
);

export type ElasticsearchDomainStatus = typeof ElasticsearchDomainStatus.Type;

export const AdvancedSecurityOptionsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Options: AdvancedSecurityOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "AdvancedSecurityOptionsStatus" }),
);

export type AdvancedSecurityOptionsStatus =
  typeof AdvancedSecurityOptionsStatus.Type;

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
  }).annotate({ identifier: "AutoTuneOptions" }),
);

export type AutoTuneOptions = typeof AutoTuneOptions.Type;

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

export const CreateElasticsearchDomainResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainStatus: Schema_optionalKey(
        optionalRestJsonMember(ElasticsearchDomainStatus),
      ),
    }),
  );

export type CreateElasticsearchDomainResponseContent =
  typeof CreateElasticsearchDomainResponseContent.Type;

export const DeleteElasticsearchDomainResponseContent =
  CreateElasticsearchDomainResponseContent;

export type DeleteElasticsearchDomainResponseContent =
  typeof DeleteElasticsearchDomainResponseContent.Type;

export const DescribeElasticsearchDomainResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainStatus: ElasticsearchDomainStatus,
    }),
  );

export type DescribeElasticsearchDomainResponseContent =
  typeof DescribeElasticsearchDomainResponseContent.Type;

export const DescribeElasticsearchDomainsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainStatusList: Schema_Array(ElasticsearchDomainStatus),
    }),
  );

export type DescribeElasticsearchDomainsResponseContent =
  typeof DescribeElasticsearchDomainsResponseContent.Type;

export const CreateElasticsearchDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      ElasticsearchVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      ElasticsearchClusterConfig: Schema_optionalKey(
        optionalRestJsonMember(ElasticsearchClusterConfig),
      ),
      EBSOptions: Schema_optionalKey(optionalRestJsonMember(EBSOptions)),
      AccessPolicies: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SnapshotOptions: Schema_optionalKey(
        optionalRestJsonMember(SnapshotOptions),
      ),
      VPCOptions: Schema_optionalKey(optionalRestJsonMember(VPCOptions)),
      CognitoOptions: Schema_optionalKey(
        optionalRestJsonMember(CognitoOptions),
      ),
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
      AutoTuneOptions: Schema_optionalKey(
        optionalRestJsonMember(AutoTuneOptionsInput),
      ),
      TagList: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      DeploymentStrategyOptions: Schema_optionalKey(
        optionalRestJsonMember(DeploymentStrategyOptions),
      ),
      AutomatedSnapshotPauseOptions: Schema_optionalKey(
        optionalRestJsonMember(AutomatedSnapshotPauseRequestOptions),
      ),
      UseCase: Schema_optionalKey(optionalRestJsonMember(DomainUseCase)),
      EngineMode: Schema_optionalKey(optionalRestJsonMember(DomainEngineMode)),
    }),
  );

export type CreateElasticsearchDomainRequest =
  typeof CreateElasticsearchDomainRequest.Type;

export const UpdateElasticsearchDomainConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
      ElasticsearchClusterConfig: Schema_optionalKey(
        optionalRestJsonMember(ElasticsearchClusterConfig),
      ),
      EBSOptions: Schema_optionalKey(optionalRestJsonMember(EBSOptions)),
      SnapshotOptions: Schema_optionalKey(
        optionalRestJsonMember(SnapshotOptions),
      ),
      VPCOptions: Schema_optionalKey(optionalRestJsonMember(VPCOptions)),
      CognitoOptions: Schema_optionalKey(
        optionalRestJsonMember(CognitoOptions),
      ),
      AdvancedOptions: Schema_optionalKey(
        optionalRestJsonMember(AdvancedOptions),
      ),
      AccessPolicies: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LogPublishingOptions: Schema_optionalKey(
        optionalRestJsonMember(LogPublishingOptions),
      ),
      DomainEndpointOptions: Schema_optionalKey(
        optionalRestJsonMember(DomainEndpointOptions),
      ),
      AdvancedSecurityOptions: Schema_optionalKey(
        optionalRestJsonMember(AdvancedSecurityOptionsInput),
      ),
      NodeToNodeEncryptionOptions: Schema_optionalKey(
        optionalRestJsonMember(NodeToNodeEncryptionOptions),
      ),
      EncryptionAtRestOptions: Schema_optionalKey(
        optionalRestJsonMember(EncryptionAtRestOptions),
      ),
      AutoTuneOptions: Schema_optionalKey(
        optionalRestJsonMember(AutoTuneOptions),
      ),
      DryRun: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      DeploymentStrategyOptions: Schema_optionalKey(
        optionalRestJsonMember(DeploymentStrategyOptions),
      ),
      AutomatedSnapshotPauseOptions: Schema_optionalKey(
        optionalRestJsonMember(AutomatedSnapshotPauseRequestOptions),
      ),
      UseCase: Schema_optionalKey(optionalRestJsonMember(DomainUseCase)),
      EngineMode: Schema_optionalKey(optionalRestJsonMember(DomainEngineMode)),
    }),
  );

export type UpdateElasticsearchDomainConfigRequest =
  typeof UpdateElasticsearchDomainConfigRequest.Type;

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

export const DescribeElasticsearchInstanceTypeLimitsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LimitsByRole: Schema_optionalKey(optionalRestJsonMember(LimitsByRole)),
    }),
  );

export type DescribeElasticsearchInstanceTypeLimitsResponseContent =
  typeof DescribeElasticsearchInstanceTypeLimitsResponseContent.Type;

export const ElasticsearchDomainConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ElasticsearchVersion: Schema_optionalKey(
      optionalRestJsonMember(ElasticsearchVersionStatus),
    ),
    ElasticsearchClusterConfig: Schema_optionalKey(
      optionalRestJsonMember(ElasticsearchClusterConfigStatus),
    ),
    EBSOptions: Schema_optionalKey(optionalRestJsonMember(EBSOptionsStatus)),
    AccessPolicies: Schema_optionalKey(
      optionalRestJsonMember(AccessPoliciesStatus),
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
    AutoTuneOptions: Schema_optionalKey(
      optionalRestJsonMember(AutoTuneOptionsStatus),
    ),
    ChangeProgressDetails: Schema_optionalKey(
      optionalRestJsonMember(ChangeProgressDetails),
    ),
    ModifyingProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ModifyingProperties)),
    ),
    DeploymentStrategyOptions: Schema_optionalKey(
      optionalRestJsonMember(DeploymentStrategyOptionsStatus),
    ),
    AutomatedSnapshotPauseOptions: Schema_optionalKey(
      optionalRestJsonMember(AutomatedSnapshotPauseOptionsStatus),
    ),
    UseCase: Schema_optionalKey(optionalRestJsonMember(UseCaseStatus)),
    EngineMode: Schema_optionalKey(optionalRestJsonMember(EngineModeStatus)),
  }).annotate({ identifier: "ElasticsearchDomainConfig" }),
);

export type ElasticsearchDomainConfig = typeof ElasticsearchDomainConfig.Type;

export const DescribeElasticsearchDomainConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainConfig: ElasticsearchDomainConfig,
    }),
  );

export type DescribeElasticsearchDomainConfigResponseContent =
  typeof DescribeElasticsearchDomainConfigResponseContent.Type;

export const UpdateElasticsearchDomainConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainConfig: ElasticsearchDomainConfig,
      DryRunResults: Schema_optionalKey(optionalRestJsonMember(DryRunResults)),
    }),
  );

export type UpdateElasticsearchDomainConfigResponseContent =
  typeof UpdateElasticsearchDomainConfigResponseContent.Type;

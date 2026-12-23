// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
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
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$|^OS_[0-9]{1,2}\\.[0-9]{1,2}$",
      "u",
    ),
  ),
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
  isPattern(new globalThis.RegExp("^aos-[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-\\.]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z\\*\\.\\\\/\\?-]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

export const AcceptInboundCrossClusterSearchConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CrossClusterSearchConnectionId: Schema_String,
    }),
  );

export type AcceptInboundCrossClusterSearchConnectionRequest =
  typeof AcceptInboundCrossClusterSearchConnectionRequest.Type;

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

export const BaseException = DisabledOperationException;

export type BaseException = typeof BaseException.Type;

export const InternalException = DisabledOperationException;

export type InternalException = typeof InternalException.Type;

export const ValidationException = DisabledOperationException;

export type ValidationException = typeof ValidationException.Type;

export const AssociatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageID: Schema_String,
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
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
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      Account: Schema_String.check(schemaPattern_2),
    }),
  );

export type AuthorizeVpcEndpointAccessRequest =
  typeof AuthorizeVpcEndpointAccessRequest.Type;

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

export const CancelElasticsearchServiceSoftwareUpdateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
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
  Schema_Record(Schema_String, Never),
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
  Struct({
    PackageID: Schema_String,
  }),
);

export type DeletePackageRequest = typeof DeletePackageRequest.Type;

export const DeleteVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcEndpointId: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
  }),
);

export type DeleteVpcEndpointRequest = typeof DeleteVpcEndpointRequest.Type;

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

export type DescribeElasticsearchDomainsRequest =
  typeof DescribeElasticsearchDomainsRequest.Type;

export const InvalidPaginationTokenException = DisabledOperationException;

export type InvalidPaginationTokenException =
  typeof InvalidPaginationTokenException.Type;

export const DescribeReservedElasticsearchInstanceOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedElasticsearchInstanceOfferingId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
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

export type DescribeReservedElasticsearchInstanceOfferingsRequest =
  typeof DescribeReservedElasticsearchInstanceOfferingsRequest.Type;

export const DescribeReservedElasticsearchInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedElasticsearchInstanceId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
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

export type DescribeReservedElasticsearchInstancesRequest =
  typeof DescribeReservedElasticsearchInstancesRequest.Type;

export const DescribeVpcEndpointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpcEndpointIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(256),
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

export type GetCompatibleElasticsearchVersionsRequest =
  typeof GetCompatibleElasticsearchVersionsRequest.Type;

export const GetPackageVersionHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PackageID: Schema_String,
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

export const GetUpgradeStatusRequest =
  CancelElasticsearchServiceSoftwareUpdateRequest;

export type GetUpgradeStatusRequest = typeof GetUpgradeStatusRequest.Type;

export const ListDomainsForPackageRequest = GetPackageVersionHistoryRequest;

export type ListDomainsForPackageRequest =
  typeof ListDomainsForPackageRequest.Type;

export const ListElasticsearchInstanceTypesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ElasticsearchVersion: Schema_String.check(schemaPattern_4),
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
    }),
  );

export type ListElasticsearchInstanceTypesRequest =
  typeof ListElasticsearchInstanceTypesRequest.Type;

export const ListElasticsearchVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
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

export type ListElasticsearchVersionsRequest =
  typeof ListElasticsearchVersionsRequest.Type;

export const ListElasticsearchVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ElasticsearchVersions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_4)),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListElasticsearchVersionsResponseContent =
  typeof ListElasticsearchVersionsResponseContent.Type;

export const ListPackagesForDomainRequest = DescribeDomainAutoTunesRequest;

export type ListPackagesForDomainRequest =
  typeof ListPackagesForDomainRequest.Type;

export const ListTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: Schema_String,
  }),
);

export type ListTagsRequest = typeof ListTagsRequest.Type;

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

export const ListVpcEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListVpcEndpointsRequest = typeof ListVpcEndpointsRequest.Type;

export const ListVpcEndpointsForDomainRequest = ListVpcEndpointAccessRequest;

export type ListVpcEndpointsForDomainRequest =
  typeof ListVpcEndpointsForDomainRequest.Type;

export const PurchaseReservedElasticsearchInstanceOfferingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedElasticsearchInstanceOfferingId:
        Schema_String.check(schemaPattern_3),
      ReservationName: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(64),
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

export type PurchaseReservedElasticsearchInstanceOfferingRequest =
  typeof PurchaseReservedElasticsearchInstanceOfferingRequest.Type;

export const PurchaseReservedElasticsearchInstanceOfferingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedElasticsearchInstanceId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      ReservationName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(5), isMaxCodePoints(64)),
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
  Struct({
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

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Value: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const CancelledChangeProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PropertyName: optionalKey(optionalRestJsonMember(Schema_String)),
    CancelledValue: optionalKey(optionalRestJsonMember(Schema_String)),
    ActiveValue: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CancelledChangeProperty" }),
);

export type CancelledChangeProperty = typeof CancelledChangeProperty.Type;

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
          schemaPattern_7,
        ),
      ),
    ),
    IdentityPoolId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(55),
          schemaPattern_8,
        ),
      ),
    ),
    RoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "CognitoOptions" }),
);

export type CognitoOptions = typeof CognitoOptions.Type;

export const EncryptionAtRestOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    KmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
  }).annotate({ identifier: "EncryptionAtRestOptions" }),
);

export type EncryptionAtRestOptions = typeof EncryptionAtRestOptions.Type;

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

export const DomainEngineMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainEngineMode" }),
);

export type DomainEngineMode = typeof DomainEngineMode.Type;

export const DomainInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OwnerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    Region: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DomainInformation" }),
);

export type DomainInformation = typeof DomainInformation.Type;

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
    S3Key: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PackageSource" }),
);

export type PackageSource = typeof PackageSource.Type;

export const ESPartitionInstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ESPartitionInstanceType" }),
);

export type ESPartitionInstanceType = typeof ESPartitionInstanceType.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    Values: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const CompatibleVersionsMap = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    TargetVersions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_4)),
      ),
    ),
  }).annotate({ identifier: "CompatibleVersionsMap" }),
);

export type CompatibleVersionsMap = typeof CompatibleVersionsMap.Type;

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

export const ZoneAwarenessConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZoneCount: optionalKey(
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
  Struct({
    Enabled: Schema_Boolean,
  }).annotate({ identifier: "ColdStorageOptions" }),
);

export type ColdStorageOptions = typeof ColdStorageOptions.Type;

export const VolumeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VolumeType" }),
);

export type VolumeType = typeof VolumeType.Type;

export const LogPublishingOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudWatchLogsLogGroupArn: optionalKey(
      optionalRestJsonMember(Schema_String),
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
    MasterUserARN: optionalKey(optionalRestJsonMember(Schema_String)),
    MasterUserName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
      ),
    ),
    MasterUserPassword: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(8),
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

export const InboundCrossClusterSearchConnectionStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "InboundCrossClusterSearchConnectionStatusCode",
    }),
  );

export type InboundCrossClusterSearchConnectionStatusCode =
  typeof InboundCrossClusterSearchConnectionStatusCode.Type;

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
  Struct({
    LimitName: optionalKey(optionalRestJsonMember(Schema_String)),
    LimitValues: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "AdditionalLimit" }),
);

export type AdditionalLimit = typeof AdditionalLimit.Type;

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

export const AddTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: Schema_String,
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

export const CancelDomainConfigChangeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      CancelledChangeIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)),
        ),
      ),
      CancelledChangeProperties: optionalKey(
        optionalRestJsonMember(Schema_Array(CancelledChangeProperty)),
      ),
    }),
  );

export type CancelDomainConfigChangeResponseContent =
  typeof CancelDomainConfigChangeResponseContent.Type;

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
      schemaPattern_6,
    ),
    VpcOptions: VPCOptions,
  }),
);

export type UpdateVpcEndpointRequest = typeof UpdateVpcEndpointRequest.Type;

export const CreateOutboundCrossClusterSearchConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceDomainInfo: DomainInformation,
      DestinationDomainInfo: DomainInformation,
      ConnectionAlias: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(20),
      ),
    }),
  );

export type CreateOutboundCrossClusterSearchConnectionRequest =
  typeof CreateOutboundCrossClusterSearchConnectionRequest.Type;

export const CreatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    PackageType: PackageType,
    PackageDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    PackageSource: PackageSource,
  }),
);

export type CreatePackageRequest = typeof CreatePackageRequest.Type;

export const UpdatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageID: Schema_String,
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
  }),
);

export type UpdatePackageRequest = typeof UpdatePackageRequest.Type;

export const DescribeElasticsearchInstanceTypeLimitsRequest =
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
      InstanceType: ESPartitionInstanceType,
      ElasticsearchVersion: Schema_String.check(schemaPattern_4),
    }),
  );

export type DescribeElasticsearchInstanceTypeLimitsRequest =
  typeof DescribeElasticsearchInstanceTypeLimitsRequest.Type;

export const ListElasticsearchInstanceTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ElasticsearchInstanceTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(ESPartitionInstanceType)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListElasticsearchInstanceTypesResponseContent =
  typeof ListElasticsearchInstanceTypesResponseContent.Type;

export const DescribeInboundCrossClusterSearchConnectionsRequest =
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

export type DescribeInboundCrossClusterSearchConnectionsRequest =
  typeof DescribeInboundCrossClusterSearchConnectionsRequest.Type;

export const DescribeOutboundCrossClusterSearchConnectionsRequest =
  DescribeInboundCrossClusterSearchConnectionsRequest;

export type DescribeOutboundCrossClusterSearchConnectionsRequest =
  typeof DescribeOutboundCrossClusterSearchConnectionsRequest.Type;

export const GetCompatibleElasticsearchVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CompatibleElasticsearchVersions: optionalKey(
        optionalRestJsonMember(Schema_Array(CompatibleVersionsMap)),
      ),
    }),
  );

export type GetCompatibleElasticsearchVersionsResponseContent =
  typeof GetCompatibleElasticsearchVersionsResponseContent.Type;

export const GetPackageVersionHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PackageID: optionalKey(optionalRestJsonMember(Schema_String)),
      PackageVersionHistoryList: optionalKey(
        optionalRestJsonMember(Schema_Array(PackageVersionHistory)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetPackageVersionHistoryResponseContent =
  typeof GetPackageVersionHistoryResponseContent.Type;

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

export const DomainPackageDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageID: optionalKey(optionalRestJsonMember(Schema_String)),
    PackageName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(28),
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
    ReferencePath: optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorDetails: optionalKey(optionalRestJsonMember(ErrorDetails)),
  }).annotate({ identifier: "DomainPackageDetails" }),
);

export type DomainPackageDetails = typeof DomainPackageDetails.Type;

export const AuthorizedPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrincipalType: optionalKey(optionalRestJsonMember(PrincipalType)),
    Principal: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const ElasticsearchClusterConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceType: optionalKey(optionalRestJsonMember(ESPartitionInstanceType)),
    InstanceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DedicatedMasterEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ZoneAwarenessEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ZoneAwarenessConfig: optionalKey(
      optionalRestJsonMember(ZoneAwarenessConfig),
    ),
    DedicatedMasterType: optionalKey(
      optionalRestJsonMember(ESPartitionInstanceType),
    ),
    DedicatedMasterCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    WarmEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    WarmType: optionalKey(optionalRestJsonMember(ESWarmPartitionInstanceType)),
    WarmCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ColdStorageOptions: optionalKey(optionalRestJsonMember(ColdStorageOptions)),
  }).annotate({ identifier: "ElasticsearchClusterConfig" }),
);

export type ElasticsearchClusterConfig = typeof ElasticsearchClusterConfig.Type;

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
          schemaPattern_9,
        ),
      ),
    ),
    CustomEndpointCertificateArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "DomainEndpointOptions" }),
);

export type DomainEndpointOptions = typeof DomainEndpointOptions.Type;

export const DeploymentStrategyOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeploymentStrategy: DeploymentStrategy,
  }).annotate({ identifier: "DeploymentStrategyOptions" }),
);

export type DeploymentStrategyOptions = typeof DeploymentStrategyOptions.Type;

export const OutboundCrossClusterSearchConnectionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StatusCode: optionalKey(
        optionalRestJsonMember(OutboundCrossClusterSearchConnectionStatusCode),
      ),
      Message: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "OutboundCrossClusterSearchConnectionStatus" }),
  );

export type OutboundCrossClusterSearchConnectionStatus =
  typeof OutboundCrossClusterSearchConnectionStatus.Type;

export const PackageDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageID: optionalKey(optionalRestJsonMember(Schema_String)),
    PackageName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(28),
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
  }).annotate({ identifier: "PackageDetails" }),
);

export type PackageDetails = typeof PackageDetails.Type;

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcEndpointId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    VpcEndpointOwner: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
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
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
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
          schemaPattern_6,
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
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    ConfigChangeStatus: optionalKey(optionalRestJsonMember(ConfigChangeStatus)),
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
    InitiatedBy: optionalKey(optionalRestJsonMember(InitiatedBy)),
  }).annotate({ identifier: "ChangeProgressDetails" }),
);

export type ChangeProgressDetails = typeof ChangeProgressDetails.Type;

export const DescribePackagesFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(optionalRestJsonMember(DescribePackagesFilterName)),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_11)).check(
          isMinLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "DescribePackagesFilter" }),
);

export type DescribePackagesFilter = typeof DescribePackagesFilter.Type;

export const ReservedElasticsearchInstanceOffering =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedElasticsearchInstanceOfferingId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      ElasticsearchInstanceType: optionalKey(
        optionalRestJsonMember(ESPartitionInstanceType),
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
        optionalRestJsonMember(ReservedElasticsearchInstancePaymentOption),
      ),
      RecurringCharges: optionalKey(
        optionalRestJsonMember(Schema_Array(RecurringCharge)),
      ),
    }).annotate({ identifier: "ReservedElasticsearchInstanceOffering" }),
  );

export type ReservedElasticsearchInstanceOffering =
  typeof ReservedElasticsearchInstanceOffering.Type;

export const ReservedElasticsearchInstance = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReservationName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(5), isMaxCodePoints(64)),
        ),
      ),
      ReservedElasticsearchInstanceId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      ReservedElasticsearchInstanceOfferingId: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ElasticsearchInstanceType: optionalKey(
        optionalRestJsonMember(ESPartitionInstanceType),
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
      ElasticsearchInstanceCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(Schema_String)),
      PaymentOption: optionalKey(
        optionalRestJsonMember(ReservedElasticsearchInstancePaymentOption),
      ),
      RecurringCharges: optionalKey(
        optionalRestJsonMember(Schema_Array(RecurringCharge)),
      ),
    }).annotate({ identifier: "ReservedElasticsearchInstance" }),
);

export type ReservedElasticsearchInstance =
  typeof ReservedElasticsearchInstance.Type;

export const VpcEndpointError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcEndpointId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    ErrorCode: optionalKey(optionalRestJsonMember(VpcEndpointErrorCode)),
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VpcEndpointError" }),
);

export type VpcEndpointError = typeof VpcEndpointError.Type;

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

export const InboundCrossClusterSearchConnectionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StatusCode: optionalKey(
        optionalRestJsonMember(InboundCrossClusterSearchConnectionStatusCode),
      ),
      Message: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "InboundCrossClusterSearchConnectionStatus" }),
  );

export type InboundCrossClusterSearchConnectionStatus =
  typeof InboundCrossClusterSearchConnectionStatus.Type;

export const SAMLOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Idp: optionalKey(optionalRestJsonMember(SAMLIdp)),
    MasterUserName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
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

export const AutoTuneOptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    State: optionalKey(optionalRestJsonMember(AutoTuneState)),
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const DissociatePackageResponseContent = AssociatePackageResponseContent;

export type DissociatePackageResponseContent =
  typeof DissociatePackageResponseContent.Type;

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

export const CancelElasticsearchServiceSoftwareUpdateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServiceSoftwareOptions: optionalKey(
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
    Struct({
      SourceDomainInfo: optionalKey(optionalRestJsonMember(DomainInformation)),
      DestinationDomainInfo: optionalKey(
        optionalRestJsonMember(DomainInformation),
      ),
      ConnectionAlias: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(20)),
        ),
      ),
      ConnectionStatus: optionalKey(
        optionalRestJsonMember(OutboundCrossClusterSearchConnectionStatus),
      ),
      CrossClusterSearchConnectionId: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateOutboundCrossClusterSearchConnectionResponseContent =
  typeof CreateOutboundCrossClusterSearchConnectionResponseContent.Type;

export const OutboundCrossClusterSearchConnection =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceDomainInfo: optionalKey(optionalRestJsonMember(DomainInformation)),
      DestinationDomainInfo: optionalKey(
        optionalRestJsonMember(DomainInformation),
      ),
      CrossClusterSearchConnectionId: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ConnectionAlias: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(20)),
        ),
      ),
      ConnectionStatus: optionalKey(
        optionalRestJsonMember(OutboundCrossClusterSearchConnectionStatus),
      ),
    }).annotate({ identifier: "OutboundCrossClusterSearchConnection" }),
  );

export type OutboundCrossClusterSearchConnection =
  typeof OutboundCrossClusterSearchConnection.Type;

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

export const DescribeReservedElasticsearchInstanceOfferingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      ReservedElasticsearchInstanceOfferings: optionalKey(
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
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      ReservedElasticsearchInstances: optionalKey(
        optionalRestJsonMember(Schema_Array(ReservedElasticsearchInstance)),
      ),
    }),
  );

export type DescribeReservedElasticsearchInstancesResponseContent =
  typeof DescribeReservedElasticsearchInstancesResponseContent.Type;

export const DescribeVpcEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcEndpoints: Schema_Array(VpcEndpoint),
      VpcEndpointErrors: Schema_Array(VpcEndpointError),
    }),
  );

export type DescribeVpcEndpointsResponseContent =
  typeof DescribeVpcEndpointsResponseContent.Type;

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
    ChangeId: Schema_String.check(schemaPattern_3),
    CutoverOptions: optionalKey(optionalRestJsonMember(CutoverOptions)),
    TrafficSplitOptions: optionalKey(
      optionalRestJsonMember(TrafficSplitOptions),
    ),
    RetentionOptions: optionalKey(optionalRestJsonMember(RetentionOptions)),
  }),
);

export type UpdateCloneResponseContent = typeof UpdateCloneResponseContent.Type;

export const InboundCrossClusterSearchConnection =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceDomainInfo: optionalKey(optionalRestJsonMember(DomainInformation)),
      DestinationDomainInfo: optionalKey(
        optionalRestJsonMember(DomainInformation),
      ),
      CrossClusterSearchConnectionId: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ConnectionStatus: optionalKey(
        optionalRestJsonMember(InboundCrossClusterSearchConnectionStatus),
      ),
    }).annotate({ identifier: "InboundCrossClusterSearchConnection" }),
  );

export type InboundCrossClusterSearchConnection =
  typeof InboundCrossClusterSearchConnection.Type;

export const AdvancedSecurityOptionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      InternalUserDatabaseEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      MasterUserOptions: optionalKey(optionalRestJsonMember(MasterUserOptions)),
      SAMLOptions: optionalKey(optionalRestJsonMember(SAMLOptionsInput)),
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
    AnonymousAuthDisableDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AnonymousAuthEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AdvancedSecurityOptions" }),
);

export type AdvancedSecurityOptions = typeof AdvancedSecurityOptions.Type;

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

export const ElasticsearchVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: Schema_String.check(schemaPattern_4),
    Status: OptionStatus,
  }).annotate({ identifier: "ElasticsearchVersionStatus" }),
);

export type ElasticsearchVersionStatus = typeof ElasticsearchVersionStatus.Type;

export const ElasticsearchClusterConfigStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Options: ElasticsearchClusterConfig,
      Status: OptionStatus,
    }).annotate({ identifier: "ElasticsearchClusterConfigStatus" }),
  );

export type ElasticsearchClusterConfigStatus =
  typeof ElasticsearchClusterConfigStatus.Type;

export const EBSOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: EBSOptions,
    Status: OptionStatus,
  }).annotate({ identifier: "EBSOptionsStatus" }),
);

export type EBSOptionsStatus = typeof EBSOptionsStatus.Type;

export const AccessPoliciesStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: Schema_String,
    Status: OptionStatus,
  }).annotate({ identifier: "AccessPoliciesStatus" }),
);

export type AccessPoliciesStatus = typeof AccessPoliciesStatus.Type;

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
    Options: DomainEngineMode,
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

export const DeleteOutboundCrossClusterSearchConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CrossClusterSearchConnection: optionalKey(
        optionalRestJsonMember(OutboundCrossClusterSearchConnection),
      ),
    }),
  );

export type DeleteOutboundCrossClusterSearchConnectionResponseContent =
  typeof DeleteOutboundCrossClusterSearchConnectionResponseContent.Type;

export const DescribeOutboundCrossClusterSearchConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CrossClusterSearchConnections: optionalKey(
        optionalRestJsonMember(
          Schema_Array(OutboundCrossClusterSearchConnection),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeOutboundCrossClusterSearchConnectionsResponseContent =
  typeof DescribeOutboundCrossClusterSearchConnectionsResponseContent.Type;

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

export const AcceptInboundCrossClusterSearchConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CrossClusterSearchConnection: optionalKey(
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
    Struct({
      CrossClusterSearchConnections: optionalKey(
        optionalRestJsonMember(
          Schema_Array(InboundCrossClusterSearchConnection),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeInboundCrossClusterSearchConnectionsResponseContent =
  typeof DescribeInboundCrossClusterSearchConnectionsResponseContent.Type;

export const RejectInboundCrossClusterSearchConnectionResponseContent =
  AcceptInboundCrossClusterSearchConnectionResponseContent;

export type RejectInboundCrossClusterSearchConnectionResponseContent =
  typeof RejectInboundCrossClusterSearchConnectionResponseContent.Type;

export const AdvancedSecurityOptionsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Options: AdvancedSecurityOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "AdvancedSecurityOptionsStatus" }),
);

export type AdvancedSecurityOptionsStatus =
  typeof AdvancedSecurityOptionsStatus.Type;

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
  }).annotate({ identifier: "AutoTuneOptions" }),
);

export type AutoTuneOptions = typeof AutoTuneOptions.Type;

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
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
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
      ConfigChangeStatus: optionalKey(
        optionalRestJsonMember(ConfigChangeStatus),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      InitiatedBy: optionalKey(optionalRestJsonMember(InitiatedBy)),
      ClonedBlueGreenUpgradeDetails: optionalKey(
        optionalRestJsonMember(ClonedBlueGreenUpgradeDetails),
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

export const UpgradeElasticsearchDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      TargetVersion: Schema_String.check(schemaPattern_4),
      PerformCheckOnly: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      DeploymentStrategyOptions: optionalKey(
        optionalRestJsonMember(DeploymentStrategyOverrideOptions),
      ),
    }),
  );

export type UpgradeElasticsearchDomainRequest =
  typeof UpgradeElasticsearchDomainRequest.Type;

export const UpgradeElasticsearchDomainResponseContent =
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
      TargetVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      PerformCheckOnly: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      DeploymentStrategyOptions: optionalKey(
        optionalRestJsonMember(DeploymentStrategyOverrideOptions),
      ),
      ChangeProgressDetails: optionalKey(
        optionalRestJsonMember(ChangeProgressDetails),
      ),
    }),
  );

export type UpgradeElasticsearchDomainResponseContent =
  typeof UpgradeElasticsearchDomainResponseContent.Type;

export const ElasticsearchDomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    DomainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(28),
      schemaPattern,
    ),
    ARN: Schema_String,
    Created: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Deleted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Endpoint: optionalKey(optionalRestJsonMember(Schema_String)),
    Endpoints: optionalKey(optionalRestJsonMember(EndpointsMap)),
    Processing: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    UpgradeProcessing: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ElasticsearchVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    ElasticsearchClusterConfig: ElasticsearchClusterConfig,
    EBSOptions: optionalKey(optionalRestJsonMember(EBSOptions)),
    AccessPolicies: optionalKey(optionalRestJsonMember(Schema_String)),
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
    AutoTuneOptions: optionalKey(optionalRestJsonMember(AutoTuneOptionsOutput)),
    ChangeProgressDetails: optionalKey(
      optionalRestJsonMember(ChangeProgressDetails),
    ),
    DomainProcessingStatus: optionalKey(
      optionalRestJsonMember(DomainProcessingStatusType),
    ),
    ModifyingProperties: optionalKey(
      optionalRestJsonMember(Schema_Array(ModifyingProperties)),
    ),
    DeploymentStrategyOptions: optionalKey(
      optionalRestJsonMember(DeploymentStrategyOptions),
    ),
    AutomatedSnapshotPauseOptions: optionalKey(
      optionalRestJsonMember(AutomatedSnapshotPauseOptions),
    ),
    UseCase: optionalKey(optionalRestJsonMember(DomainUseCase)),
    EngineMode: optionalKey(optionalRestJsonMember(DomainEngineMode)),
  }).annotate({ identifier: "ElasticsearchDomainStatus" }),
);

export type ElasticsearchDomainStatus = typeof ElasticsearchDomainStatus.Type;

export const CatalogOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: optionalKey(optionalRestJsonMember(CatalogOptions)),
    Status: optionalKey(optionalRestJsonMember(OptionStatus)),
  }).annotate({ identifier: "CatalogOptionsStatus" }),
);

export type CatalogOptionsStatus = typeof CatalogOptionsStatus.Type;

export const CreateElasticsearchDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      ElasticsearchVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      ElasticsearchClusterConfig: optionalKey(
        optionalRestJsonMember(ElasticsearchClusterConfig),
      ),
      EBSOptions: optionalKey(optionalRestJsonMember(EBSOptions)),
      AccessPolicies: optionalKey(optionalRestJsonMember(Schema_String)),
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
      AutoTuneOptions: optionalKey(
        optionalRestJsonMember(AutoTuneOptionsInput),
      ),
      TagList: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      DeploymentStrategyOptions: optionalKey(
        optionalRestJsonMember(DeploymentStrategyOptions),
      ),
      AutomatedSnapshotPauseOptions: optionalKey(
        optionalRestJsonMember(AutomatedSnapshotPauseRequestOptions),
      ),
      UseCase: optionalKey(optionalRestJsonMember(DomainUseCase)),
      EngineMode: optionalKey(optionalRestJsonMember(DomainEngineMode)),
    }),
  );

export type CreateElasticsearchDomainRequest =
  typeof CreateElasticsearchDomainRequest.Type;

export const UpdateElasticsearchDomainConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern,
      ),
      ElasticsearchClusterConfig: optionalKey(
        optionalRestJsonMember(ElasticsearchClusterConfig),
      ),
      EBSOptions: optionalKey(optionalRestJsonMember(EBSOptions)),
      SnapshotOptions: optionalKey(optionalRestJsonMember(SnapshotOptions)),
      VPCOptions: optionalKey(optionalRestJsonMember(VPCOptions)),
      CognitoOptions: optionalKey(optionalRestJsonMember(CognitoOptions)),
      AdvancedOptions: optionalKey(optionalRestJsonMember(AdvancedOptions)),
      AccessPolicies: optionalKey(optionalRestJsonMember(Schema_String)),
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
      NodeToNodeEncryptionOptions: optionalKey(
        optionalRestJsonMember(NodeToNodeEncryptionOptions),
      ),
      EncryptionAtRestOptions: optionalKey(
        optionalRestJsonMember(EncryptionAtRestOptions),
      ),
      AutoTuneOptions: optionalKey(optionalRestJsonMember(AutoTuneOptions)),
      DryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      DeploymentStrategyOptions: optionalKey(
        optionalRestJsonMember(DeploymentStrategyOptions),
      ),
      AutomatedSnapshotPauseOptions: optionalKey(
        optionalRestJsonMember(AutomatedSnapshotPauseRequestOptions),
      ),
      UseCase: optionalKey(optionalRestJsonMember(DomainUseCase)),
      EngineMode: optionalKey(optionalRestJsonMember(DomainEngineMode)),
    }),
  );

export type UpdateElasticsearchDomainConfigRequest =
  typeof UpdateElasticsearchDomainConfigRequest.Type;

export const AutoTuneOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Options: optionalKey(optionalRestJsonMember(AutoTuneOptions)),
    Status: optionalKey(optionalRestJsonMember(AutoTuneStatus)),
  }).annotate({ identifier: "AutoTuneOptionsStatus" }),
);

export type AutoTuneOptionsStatus = typeof AutoTuneOptionsStatus.Type;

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

export const DescribeElasticsearchInstanceTypeLimitsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LimitsByRole: optionalKey(optionalRestJsonMember(LimitsByRole)),
    }),
  );

export type DescribeElasticsearchInstanceTypeLimitsResponseContent =
  typeof DescribeElasticsearchInstanceTypeLimitsResponseContent.Type;

export const CreateElasticsearchDomainResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainStatus: optionalKey(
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
    Struct({
      DomainStatus: ElasticsearchDomainStatus,
    }),
  );

export type DescribeElasticsearchDomainResponseContent =
  typeof DescribeElasticsearchDomainResponseContent.Type;

export const DescribeElasticsearchDomainsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainStatusList: Schema_Array(ElasticsearchDomainStatus),
    }),
  );

export type DescribeElasticsearchDomainsResponseContent =
  typeof DescribeElasticsearchDomainsResponseContent.Type;

export const ElasticsearchDomainConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ElasticsearchVersion: optionalKey(
      optionalRestJsonMember(ElasticsearchVersionStatus),
    ),
    ElasticsearchClusterConfig: optionalKey(
      optionalRestJsonMember(ElasticsearchClusterConfigStatus),
    ),
    EBSOptions: optionalKey(optionalRestJsonMember(EBSOptionsStatus)),
    AccessPolicies: optionalKey(optionalRestJsonMember(AccessPoliciesStatus)),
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
    AutoTuneOptions: optionalKey(optionalRestJsonMember(AutoTuneOptionsStatus)),
    ChangeProgressDetails: optionalKey(
      optionalRestJsonMember(ChangeProgressDetails),
    ),
    ModifyingProperties: optionalKey(
      optionalRestJsonMember(Schema_Array(ModifyingProperties)),
    ),
    DeploymentStrategyOptions: optionalKey(
      optionalRestJsonMember(DeploymentStrategyOptionsStatus),
    ),
    AutomatedSnapshotPauseOptions: optionalKey(
      optionalRestJsonMember(AutomatedSnapshotPauseOptionsStatus),
    ),
    UseCase: optionalKey(optionalRestJsonMember(UseCaseStatus)),
    EngineMode: optionalKey(optionalRestJsonMember(EngineModeStatus)),
  }).annotate({ identifier: "ElasticsearchDomainConfig" }),
);

export type ElasticsearchDomainConfig = typeof ElasticsearchDomainConfig.Type;

export const DescribeElasticsearchDomainConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainConfig: ElasticsearchDomainConfig,
    }),
  );

export type DescribeElasticsearchDomainConfigResponseContent =
  typeof DescribeElasticsearchDomainConfigResponseContent.Type;

export const UpdateElasticsearchDomainConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainConfig: ElasticsearchDomainConfig,
      DryRunResults: optionalKey(optionalRestJsonMember(DryRunResults)),
    }),
  );

export type UpdateElasticsearchDomainConfigResponseContent =
  typeof UpdateElasticsearchDomainConfigResponseContent.Type;

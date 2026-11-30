// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type ChangeStatus = "PENDING" | "INSYNC";

export const ChangeStatus = Schema.Literals(["PENDING", "INSYNC"]).annotate({
  identifier: "ChangeStatus",
});

export type ChangeInfo = {
  readonly Id: string;
  readonly Status: ChangeStatus;
  readonly SubmittedAt: string;
  readonly Comment?: string;
};

export const ChangeInfo = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  Status: ChangeStatus,
  SubmittedAt: Schema.String.annotate({ format: "date-time" }),
  Comment: Schema.optionalKey(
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
}).annotate({ identifier: "ChangeInfo" });

export type VPCRegion =
  | "us-east-1"
  | "us-east-2"
  | "us-west-1"
  | "us-west-2"
  | "eu-west-1"
  | "eu-west-2"
  | "eu-west-3"
  | "eu-central-1"
  | "eu-central-2"
  | "ap-east-1"
  | "me-south-1"
  | "us-gov-west-1"
  | "us-gov-east-1"
  | "us-iso-east-1"
  | "us-iso-west-1"
  | "us-isob-east-1"
  | "me-central-1"
  | "ap-southeast-1"
  | "ap-southeast-2"
  | "ap-southeast-3"
  | "ap-south-1"
  | "ap-south-2"
  | "ap-northeast-1"
  | "ap-northeast-2"
  | "ap-northeast-3"
  | "eu-north-1"
  | "sa-east-1"
  | "ca-central-1"
  | "cn-north-1"
  | "cn-northwest-1"
  | "af-south-1"
  | "eu-south-1"
  | "eu-south-2"
  | "ap-southeast-4"
  | "il-central-1"
  | "ca-west-1"
  | "ap-southeast-5"
  | "mx-central-1"
  | "us-isof-south-1"
  | "us-isof-east-1"
  | "ap-southeast-7"
  | "ap-east-2"
  | "eu-isoe-west-1"
  | "ap-southeast-6"
  | "us-isob-west-1"
  | "eusc-de-east-1";

export const VPCRegion = Schema.Literals([
  "us-east-1",
  "us-east-2",
  "us-west-1",
  "us-west-2",
  "eu-west-1",
  "eu-west-2",
  "eu-west-3",
  "eu-central-1",
  "eu-central-2",
  "ap-east-1",
  "me-south-1",
  "us-gov-west-1",
  "us-gov-east-1",
  "us-iso-east-1",
  "us-iso-west-1",
  "us-isob-east-1",
  "me-central-1",
  "ap-southeast-1",
  "ap-southeast-2",
  "ap-southeast-3",
  "ap-south-1",
  "ap-south-2",
  "ap-northeast-1",
  "ap-northeast-2",
  "ap-northeast-3",
  "eu-north-1",
  "sa-east-1",
  "ca-central-1",
  "cn-north-1",
  "cn-northwest-1",
  "af-south-1",
  "eu-south-1",
  "eu-south-2",
  "ap-southeast-4",
  "il-central-1",
  "ca-west-1",
  "ap-southeast-5",
  "mx-central-1",
  "us-isof-south-1",
  "us-isof-east-1",
  "ap-southeast-7",
  "ap-east-2",
  "eu-isoe-west-1",
  "ap-southeast-6",
  "us-isob-west-1",
  "eusc-de-east-1",
]).annotate({ identifier: "VPCRegion" });

export type VPC = { readonly VPCRegion?: VPCRegion; readonly VPCId?: string };

export const VPC = Schema.Struct({
  VPCRegion: Schema.optionalKey(VPCRegion),
  VPCId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
}).annotate({ identifier: "VPC" });

export type CidrCollectionChangeAction = "PUT" | "DELETE_IF_EXISTS";

export const CidrCollectionChangeAction = Schema.Literals([
  "PUT",
  "DELETE_IF_EXISTS",
]).annotate({ identifier: "CidrCollectionChangeAction" });

export type CidrCollectionChange = {
  readonly LocationName: string;
  readonly Action: CidrCollectionChangeAction;
  readonly CidrList: globalThis.ReadonlyArray<string>;
};

export const CidrCollectionChange = Schema.Struct({
  LocationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z_\\-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z_\\-]+$",
      }),
    ),
  Action: CidrCollectionChangeAction,
  CidrList: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(1000).annotate({
        expected: "a value with a length of at most 1000",
      }),
    ),
}).annotate({ identifier: "CidrCollectionChange" });

export type ChangeAction = "CREATE" | "DELETE" | "UPSERT";

export const ChangeAction = Schema.Literals([
  "CREATE",
  "DELETE",
  "UPSERT",
]).annotate({ identifier: "ChangeAction" });

export type RRType =
  | "SOA"
  | "A"
  | "TXT"
  | "NS"
  | "CNAME"
  | "MX"
  | "NAPTR"
  | "PTR"
  | "SRV"
  | "SPF"
  | "AAAA"
  | "CAA"
  | "DS"
  | "TLSA"
  | "SSHFP"
  | "SVCB"
  | "HTTPS";

export const RRType = Schema.Literals([
  "SOA",
  "A",
  "TXT",
  "NS",
  "CNAME",
  "MX",
  "NAPTR",
  "PTR",
  "SRV",
  "SPF",
  "AAAA",
  "CAA",
  "DS",
  "TLSA",
  "SSHFP",
  "SVCB",
  "HTTPS",
]).annotate({ identifier: "RRType" });

export type ResourceRecordSetRegion =
  | "us-east-1"
  | "us-east-2"
  | "us-west-1"
  | "us-west-2"
  | "ca-central-1"
  | "eu-west-1"
  | "eu-west-2"
  | "eu-west-3"
  | "eu-central-1"
  | "eu-central-2"
  | "ap-southeast-1"
  | "ap-southeast-2"
  | "ap-southeast-3"
  | "ap-northeast-1"
  | "ap-northeast-2"
  | "ap-northeast-3"
  | "eu-north-1"
  | "sa-east-1"
  | "cn-north-1"
  | "cn-northwest-1"
  | "ap-east-1"
  | "me-south-1"
  | "me-central-1"
  | "ap-south-1"
  | "ap-south-2"
  | "af-south-1"
  | "eu-south-1"
  | "eu-south-2"
  | "ap-southeast-4"
  | "il-central-1"
  | "ca-west-1"
  | "ap-southeast-5"
  | "mx-central-1"
  | "ap-southeast-7"
  | "us-gov-east-1"
  | "us-gov-west-1"
  | "ap-east-2"
  | "ap-southeast-6"
  | "eusc-de-east-1";

export const ResourceRecordSetRegion = Schema.Literals([
  "us-east-1",
  "us-east-2",
  "us-west-1",
  "us-west-2",
  "ca-central-1",
  "eu-west-1",
  "eu-west-2",
  "eu-west-3",
  "eu-central-1",
  "eu-central-2",
  "ap-southeast-1",
  "ap-southeast-2",
  "ap-southeast-3",
  "ap-northeast-1",
  "ap-northeast-2",
  "ap-northeast-3",
  "eu-north-1",
  "sa-east-1",
  "cn-north-1",
  "cn-northwest-1",
  "ap-east-1",
  "me-south-1",
  "me-central-1",
  "ap-south-1",
  "ap-south-2",
  "af-south-1",
  "eu-south-1",
  "eu-south-2",
  "ap-southeast-4",
  "il-central-1",
  "ca-west-1",
  "ap-southeast-5",
  "mx-central-1",
  "ap-southeast-7",
  "us-gov-east-1",
  "us-gov-west-1",
  "ap-east-2",
  "ap-southeast-6",
  "eusc-de-east-1",
]).annotate({ identifier: "ResourceRecordSetRegion" });

export type GeoLocation = {
  readonly ContinentCode?: string;
  readonly CountryCode?: string;
  readonly SubdivisionCode?: string;
};

export const GeoLocation = Schema.Struct({
  ContinentCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2).annotate({
        expected: "a string with at most 2 code points",
      }),
    ),
  ),
  CountryCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2).annotate({
        expected: "a string with at most 2 code points",
      }),
    ),
  ),
  SubdivisionCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(3).annotate({
        expected: "a string with at most 3 code points",
      }),
    ),
  ),
}).annotate({ identifier: "GeoLocation" });

export type ResourceRecordSetFailover = "PRIMARY" | "SECONDARY";

export const ResourceRecordSetFailover = Schema.Literals([
  "PRIMARY",
  "SECONDARY",
]).annotate({ identifier: "ResourceRecordSetFailover" });

export type ResourceRecord = { readonly Value: string };

export const ResourceRecord = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(4000).annotate({
      expected: "a string with at most 4000 code points",
    }),
  ),
}).annotate({ identifier: "ResourceRecord" });

export type AliasTarget = {
  readonly HostedZoneId: string;
  readonly DNSName: string;
  readonly EvaluateTargetHealth: boolean;
};

export const AliasTarget = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  DNSName: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  EvaluateTargetHealth: Schema.Boolean.annotate({ default: false }),
}).annotate({ identifier: "AliasTarget" });

export type CidrRoutingConfig = {
  readonly CollectionId: string;
  readonly LocationName: string;
};

export const CidrRoutingConfig = Schema.Struct({
  CollectionId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
    }),
  ),
  LocationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z_\\-\\*]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z_\\-\\*]+$",
      }),
    ),
}).annotate({ identifier: "CidrRoutingConfig" });

export type Coordinates = {
  readonly Latitude: string;
  readonly Longitude: string;
};

export const Coordinates = Schema.Struct({
  Latitude: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(6).annotate({
        expected: "a string with at most 6 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[-+]?[0-9]{1,2}(\\.[0-9]{0,2})?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[-+]?[0-9]{1,2}(\\.[0-9]{0,2})?$",
      }),
    ),
  Longitude: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(7).annotate({
        expected: "a string with at most 7 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[-+]?[0-9]{1,3}(\\.[0-9]{0,2})?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[-+]?[0-9]{1,3}(\\.[0-9]{0,2})?$",
      }),
    ),
}).annotate({ identifier: "Coordinates" });

export type GeoProximityLocation = {
  readonly AWSRegion?: string;
  readonly LocalZoneGroup?: string;
  readonly Coordinates?: Coordinates;
  readonly Bias?: number;
};

export const GeoProximityLocation = Schema.Struct({
  AWSRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  LocalZoneGroup: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Coordinates: Schema.optionalKey(Coordinates),
  Bias: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(-99).annotate({
        expected: "a value greater than or equal to -99",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(99).annotate({
        expected: "a value less than or equal to 99",
      }),
    ),
  ),
}).annotate({ identifier: "GeoProximityLocation" });

export type ResourceRecordSet = {
  readonly Name: string;
  readonly Type: RRType;
  readonly SetIdentifier?: string;
  readonly Weight?: number;
  readonly Region?: ResourceRecordSetRegion;
  readonly GeoLocation?: GeoLocation;
  readonly Failover?: ResourceRecordSetFailover;
  readonly MultiValueAnswer?: boolean;
  readonly TTL?: number;
  readonly ResourceRecords?: globalThis.ReadonlyArray<ResourceRecord>;
  readonly AliasTarget?: AliasTarget;
  readonly HealthCheckId?: string;
  readonly TrafficPolicyInstanceId?: string;
  readonly CidrRoutingConfig?: CidrRoutingConfig;
  readonly GeoProximityLocation?: GeoProximityLocation;
};

export const ResourceRecordSet = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  Type: RRType,
  SetIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Weight: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(255).annotate({
        expected: "a value less than or equal to 255",
      }),
    ),
  ),
  Region: Schema.optionalKey(ResourceRecordSetRegion),
  GeoLocation: Schema.optionalKey(GeoLocation),
  Failover: Schema.optionalKey(ResourceRecordSetFailover),
  MultiValueAnswer: Schema.optionalKey(Schema.Boolean),
  TTL: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  ),
  ResourceRecords: Schema.optionalKey(
    Schema.Array(ResourceRecord).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  AliasTarget: Schema.optionalKey(AliasTarget),
  HealthCheckId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  TrafficPolicyInstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  CidrRoutingConfig: Schema.optionalKey(CidrRoutingConfig),
  GeoProximityLocation: Schema.optionalKey(GeoProximityLocation),
}).annotate({ identifier: "ResourceRecordSet" });

export type Change = {
  readonly Action: ChangeAction;
  readonly ResourceRecordSet: ResourceRecordSet;
};

export const Change = Schema.Struct({
  Action: ChangeAction,
  ResourceRecordSet: ResourceRecordSet,
}).annotate({ identifier: "Change" });

export type ChangeBatch = {
  readonly Comment?: string;
  readonly Changes: globalThis.ReadonlyArray<Change>;
};

export const ChangeBatch = Schema.Struct({
  Comment: Schema.optionalKey(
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
  Changes: Schema.Array(Change).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "ChangeBatch" });

export type TagResourceType = "healthcheck" | "hostedzone";

export const TagResourceType = Schema.Literals([
  "healthcheck",
  "hostedzone",
]).annotate({ identifier: "TagResourceType" });

export type Tag = { readonly Key?: string; readonly Value?: string };

export const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Value: Schema.optionalKey(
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
}).annotate({ identifier: "Tag" });

export type CidrCollection = {
  readonly Arn?: string;
  readonly Id?: string;
  readonly Name?: string;
  readonly Version?: number;
};

export const CidrCollection = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9A-Za-z_\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9A-Za-z_\\-]+$",
        }),
      ),
  ),
  Version: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
}).annotate({ identifier: "CidrCollection" });

export type HealthCheckType =
  | "HTTP"
  | "HTTPS"
  | "HTTP_STR_MATCH"
  | "HTTPS_STR_MATCH"
  | "TCP"
  | "CALCULATED"
  | "CLOUDWATCH_METRIC"
  | "RECOVERY_CONTROL";

export const HealthCheckType = Schema.Literals([
  "HTTP",
  "HTTPS",
  "HTTP_STR_MATCH",
  "HTTPS_STR_MATCH",
  "TCP",
  "CALCULATED",
  "CLOUDWATCH_METRIC",
  "RECOVERY_CONTROL",
]).annotate({ identifier: "HealthCheckType" });

export type HealthCheckRegion =
  | "us-east-1"
  | "us-west-1"
  | "us-west-2"
  | "eu-west-1"
  | "ap-southeast-1"
  | "ap-southeast-2"
  | "ap-northeast-1"
  | "sa-east-1";

export const HealthCheckRegion = Schema.Literals([
  "us-east-1",
  "us-west-1",
  "us-west-2",
  "eu-west-1",
  "ap-southeast-1",
  "ap-southeast-2",
  "ap-northeast-1",
  "sa-east-1",
]).annotate({ identifier: "HealthCheckRegion" });

export type CloudWatchRegion =
  | "us-east-1"
  | "us-east-2"
  | "us-west-1"
  | "us-west-2"
  | "ca-central-1"
  | "eu-central-1"
  | "eu-central-2"
  | "eu-west-1"
  | "eu-west-2"
  | "eu-west-3"
  | "ap-east-1"
  | "me-south-1"
  | "me-central-1"
  | "ap-south-1"
  | "ap-south-2"
  | "ap-southeast-1"
  | "ap-southeast-2"
  | "ap-southeast-3"
  | "ap-northeast-1"
  | "ap-northeast-2"
  | "ap-northeast-3"
  | "eu-north-1"
  | "sa-east-1"
  | "cn-northwest-1"
  | "cn-north-1"
  | "af-south-1"
  | "eu-south-1"
  | "eu-south-2"
  | "us-gov-west-1"
  | "us-gov-east-1"
  | "us-iso-east-1"
  | "us-iso-west-1"
  | "us-isob-east-1"
  | "ap-southeast-4"
  | "il-central-1"
  | "ca-west-1"
  | "ap-southeast-5"
  | "mx-central-1"
  | "us-isof-south-1"
  | "us-isof-east-1"
  | "ap-southeast-7"
  | "ap-east-2"
  | "eu-isoe-west-1"
  | "ap-southeast-6"
  | "us-isob-west-1"
  | "eusc-de-east-1";

export const CloudWatchRegion = Schema.Literals([
  "us-east-1",
  "us-east-2",
  "us-west-1",
  "us-west-2",
  "ca-central-1",
  "eu-central-1",
  "eu-central-2",
  "eu-west-1",
  "eu-west-2",
  "eu-west-3",
  "ap-east-1",
  "me-south-1",
  "me-central-1",
  "ap-south-1",
  "ap-south-2",
  "ap-southeast-1",
  "ap-southeast-2",
  "ap-southeast-3",
  "ap-northeast-1",
  "ap-northeast-2",
  "ap-northeast-3",
  "eu-north-1",
  "sa-east-1",
  "cn-northwest-1",
  "cn-north-1",
  "af-south-1",
  "eu-south-1",
  "eu-south-2",
  "us-gov-west-1",
  "us-gov-east-1",
  "us-iso-east-1",
  "us-iso-west-1",
  "us-isob-east-1",
  "ap-southeast-4",
  "il-central-1",
  "ca-west-1",
  "ap-southeast-5",
  "mx-central-1",
  "us-isof-south-1",
  "us-isof-east-1",
  "ap-southeast-7",
  "ap-east-2",
  "eu-isoe-west-1",
  "ap-southeast-6",
  "us-isob-west-1",
  "eusc-de-east-1",
]).annotate({ identifier: "CloudWatchRegion" });

export type AlarmIdentifier = {
  readonly Region: CloudWatchRegion;
  readonly Name: string;
};

export const AlarmIdentifier = Schema.Struct({
  Region: CloudWatchRegion,
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "AlarmIdentifier" });

export type InsufficientDataHealthStatus =
  | "Healthy"
  | "Unhealthy"
  | "LastKnownStatus";

export const InsufficientDataHealthStatus = Schema.Literals([
  "Healthy",
  "Unhealthy",
  "LastKnownStatus",
]).annotate({ identifier: "InsufficientDataHealthStatus" });

export type HealthCheckConfig = {
  readonly IPAddress?: string;
  readonly Port?: number;
  readonly Type: HealthCheckType;
  readonly ResourcePath?: string;
  readonly FullyQualifiedDomainName?: string;
  readonly SearchString?: string;
  readonly RequestInterval?: number;
  readonly FailureThreshold?: number;
  readonly MeasureLatency?: boolean;
  readonly Inverted?: boolean;
  readonly Disabled?: boolean;
  readonly HealthThreshold?: number;
  readonly ChildHealthChecks?: globalThis.ReadonlyArray<string>;
  readonly EnableSNI?: boolean;
  readonly Regions?: globalThis.ReadonlyArray<HealthCheckRegion>;
  readonly AlarmIdentifier?: AlarmIdentifier;
  readonly InsufficientDataHealthStatus?: InsufficientDataHealthStatus;
  readonly RoutingControlArn?: string;
};

export const HealthCheckConfig = Schema.Struct({
  IPAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
        }),
      ),
  ),
  Port: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  ),
  Type: HealthCheckType,
  ResourcePath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  FullyQualifiedDomainName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  SearchString: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  RequestInterval: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(10).annotate({
        expected: "a value greater than or equal to 10",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(30).annotate({
        expected: "a value less than or equal to 30",
      }),
    ),
  ),
  FailureThreshold: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  ),
  MeasureLatency: Schema.optionalKey(Schema.Boolean),
  Inverted: Schema.optionalKey(Schema.Boolean),
  Disabled: Schema.optionalKey(Schema.Boolean),
  HealthThreshold: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(256).annotate({
        expected: "a value less than or equal to 256",
      }),
    ),
  ),
  ChildHealthChecks: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(256).annotate({
          expected: "a value with a length of at most 256",
        }),
      ),
  ),
  EnableSNI: Schema.optionalKey(Schema.Boolean),
  Regions: Schema.optionalKey(
    Schema.Array(HealthCheckRegion)
      .check(
        Schema.isMinLength(3).annotate({
          expected: "a value with a length of at least 3",
        }),
      )
      .check(
        Schema.isMaxLength(64).annotate({
          expected: "a value with a length of at most 64",
        }),
      ),
  ),
  AlarmIdentifier: Schema.optionalKey(AlarmIdentifier),
  InsufficientDataHealthStatus: Schema.optionalKey(
    InsufficientDataHealthStatus,
  ),
  RoutingControlArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
}).annotate({ identifier: "HealthCheckConfig" });

export type LinkedService = {
  readonly ServicePrincipal?: string;
  readonly Description?: string;
};

export const LinkedService = Schema.Struct({
  ServicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Description: Schema.optionalKey(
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
}).annotate({ identifier: "LinkedService" });

export type ComparisonOperator =
  | "GreaterThanOrEqualToThreshold"
  | "GreaterThanThreshold"
  | "LessThanThreshold"
  | "LessThanOrEqualToThreshold";

export const ComparisonOperator = Schema.Literals([
  "GreaterThanOrEqualToThreshold",
  "GreaterThanThreshold",
  "LessThanThreshold",
  "LessThanOrEqualToThreshold",
]).annotate({ identifier: "ComparisonOperator" });

export type Statistic =
  | "Average"
  | "Sum"
  | "SampleCount"
  | "Maximum"
  | "Minimum";

export const Statistic = Schema.Literals([
  "Average",
  "Sum",
  "SampleCount",
  "Maximum",
  "Minimum",
]).annotate({ identifier: "Statistic" });

export type Dimension = { readonly Name: string; readonly Value: string };

export const Dimension = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
}).annotate({ identifier: "Dimension" });

export type CloudWatchAlarmConfiguration = {
  readonly EvaluationPeriods: number;
  readonly Threshold: number;
  readonly ComparisonOperator: ComparisonOperator;
  readonly Period: number;
  readonly MetricName: string;
  readonly Namespace: string;
  readonly Statistic: Statistic;
  readonly Dimensions?: globalThis.ReadonlyArray<Dimension>;
};

export const CloudWatchAlarmConfiguration = Schema.Struct({
  EvaluationPeriods: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ),
  Threshold: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  ComparisonOperator: ComparisonOperator,
  Period: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(60).annotate({
      expected: "a value greater than or equal to 60",
    }),
  ),
  MetricName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Statistic: Statistic,
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
}).annotate({ identifier: "CloudWatchAlarmConfiguration" });

export type HealthCheck = {
  readonly Id: string;
  readonly CallerReference: string;
  readonly LinkedService?: LinkedService;
  readonly HealthCheckConfig: HealthCheckConfig;
  readonly HealthCheckVersion: number;
  readonly CloudWatchAlarmConfiguration?: CloudWatchAlarmConfiguration;
};

export const HealthCheck = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  CallerReference: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  LinkedService: Schema.optionalKey(LinkedService),
  HealthCheckConfig: HealthCheckConfig,
  HealthCheckVersion: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ),
  CloudWatchAlarmConfiguration: Schema.optionalKey(
    CloudWatchAlarmConfiguration,
  ),
}).annotate({ identifier: "HealthCheck" });

export type HostedZoneConfig = {
  readonly Comment?: string;
  readonly PrivateZone?: boolean;
};

export const HostedZoneConfig = Schema.Struct({
  Comment: Schema.optionalKey(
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
  PrivateZone: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "HostedZoneConfig" });

export type AcceleratedRecoveryStatus =
  | "ENABLING"
  | "ENABLE_FAILED"
  | "ENABLING_HOSTED_ZONE_LOCKED"
  | "ENABLED"
  | "DISABLING"
  | "DISABLE_FAILED"
  | "DISABLED"
  | "DISABLING_HOSTED_ZONE_LOCKED";

export const AcceleratedRecoveryStatus = Schema.Literals([
  "ENABLING",
  "ENABLE_FAILED",
  "ENABLING_HOSTED_ZONE_LOCKED",
  "ENABLED",
  "DISABLING",
  "DISABLE_FAILED",
  "DISABLED",
  "DISABLING_HOSTED_ZONE_LOCKED",
]).annotate({ identifier: "AcceleratedRecoveryStatus" });

export type HostedZoneFailureReasons = {
  readonly AcceleratedRecovery?: string;
};

export const HostedZoneFailureReasons = Schema.Struct({
  AcceleratedRecovery: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HostedZoneFailureReasons" });

export type HostedZoneFeatures = {
  readonly AcceleratedRecoveryStatus?: AcceleratedRecoveryStatus;
  readonly FailureReasons?: HostedZoneFailureReasons;
};

export const HostedZoneFeatures = Schema.Struct({
  AcceleratedRecoveryStatus: Schema.optionalKey(AcceleratedRecoveryStatus),
  FailureReasons: Schema.optionalKey(HostedZoneFailureReasons),
}).annotate({ identifier: "HostedZoneFeatures" });

export type HostedZone = {
  readonly Id: string;
  readonly Name: string;
  readonly CallerReference: string;
  readonly Config?: HostedZoneConfig;
  readonly ResourceRecordSetCount?: number;
  readonly LinkedService?: LinkedService;
  readonly Features?: HostedZoneFeatures;
};

export const HostedZone = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  CallerReference: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Config: Schema.optionalKey(HostedZoneConfig),
  ResourceRecordSetCount: Schema.optionalKey(Schema.Finite),
  LinkedService: Schema.optionalKey(LinkedService),
  Features: Schema.optionalKey(HostedZoneFeatures),
}).annotate({ identifier: "HostedZone" });

export type DelegationSet = {
  readonly Id?: string;
  readonly CallerReference?: string;
  readonly NameServers: globalThis.ReadonlyArray<string>;
};

export const DelegationSet = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  CallerReference: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  NameServers: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "DelegationSet" });

export type KeySigningKey = {
  readonly Name?: string;
  readonly KmsArn?: string;
  readonly Flag?: number;
  readonly SigningAlgorithmMnemonic?: string;
  readonly SigningAlgorithmType?: number;
  readonly DigestAlgorithmMnemonic?: string;
  readonly DigestAlgorithmType?: number;
  readonly KeyTag?: number;
  readonly DigestValue?: string;
  readonly PublicKey?: string;
  readonly DSRecord?: string;
  readonly DNSKEYRecord?: string;
  readonly Status?: string;
  readonly StatusMessage?: string;
  readonly CreatedDate?: string;
  readonly LastModifiedDate?: string;
};

export const KeySigningKey = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  KmsArn: Schema.optionalKey(Schema.String),
  Flag: Schema.optionalKey(
    Schema.Number.annotate({ default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  SigningAlgorithmMnemonic: Schema.optionalKey(Schema.String),
  SigningAlgorithmType: Schema.optionalKey(
    Schema.Number.annotate({ default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  DigestAlgorithmMnemonic: Schema.optionalKey(Schema.String),
  DigestAlgorithmType: Schema.optionalKey(
    Schema.Number.annotate({ default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  KeyTag: Schema.optionalKey(
    Schema.Number.annotate({ default: 0 })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(65536).annotate({
          expected: "a value less than or equal to 65536",
        }),
      ),
  ),
  DigestValue: Schema.optionalKey(Schema.String),
  PublicKey: Schema.optionalKey(Schema.String),
  DSRecord: Schema.optionalKey(Schema.String),
  DNSKEYRecord: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(150).annotate({
        expected: "a string with at most 150 code points",
      }),
    ),
  ),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LastModifiedDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "KeySigningKey" });

export type QueryLoggingConfig = {
  readonly Id: string;
  readonly HostedZoneId: string;
  readonly CloudWatchLogsLogGroupArn: string;
};

export const QueryLoggingConfig = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  CloudWatchLogsLogGroupArn: Schema.String,
}).annotate({ identifier: "QueryLoggingConfig" });

export type TrafficPolicy = {
  readonly Id: string;
  readonly Version: number;
  readonly Name: string;
  readonly Type: RRType;
  readonly Document: string;
  readonly Comment?: string;
};

export const TrafficPolicy = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  Version: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(1000).annotate({
      expected: "a value less than or equal to 1000",
    }),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
  Type: RRType,
  Document: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(102400).annotate({
      expected: "a string with at most 102400 code points",
    }),
  ),
  Comment: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
}).annotate({ identifier: "TrafficPolicy" });

export type TrafficPolicyInstance = {
  readonly Id: string;
  readonly HostedZoneId: string;
  readonly Name: string;
  readonly TTL: number;
  readonly State: string;
  readonly Message: string;
  readonly TrafficPolicyId: string;
  readonly TrafficPolicyVersion: number;
  readonly TrafficPolicyType: RRType;
};

export const TrafficPolicyInstance = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  TTL: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0).annotate({
      expected: "a value greater than or equal to 0",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(2147483647).annotate({
      expected: "a value less than or equal to 2147483647",
    }),
  ),
  State: Schema.String,
  Message: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  TrafficPolicyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  TrafficPolicyVersion: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(1000).annotate({
      expected: "a value less than or equal to 1000",
    }),
  ),
  TrafficPolicyType: RRType,
}).annotate({ identifier: "TrafficPolicyInstance" });

export type AccountLimitType =
  | "MAX_HEALTH_CHECKS_BY_OWNER"
  | "MAX_HOSTED_ZONES_BY_OWNER"
  | "MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER"
  | "MAX_REUSABLE_DELEGATION_SETS_BY_OWNER"
  | "MAX_TRAFFIC_POLICIES_BY_OWNER";

export const AccountLimitType = Schema.Literals([
  "MAX_HEALTH_CHECKS_BY_OWNER",
  "MAX_HOSTED_ZONES_BY_OWNER",
  "MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER",
  "MAX_REUSABLE_DELEGATION_SETS_BY_OWNER",
  "MAX_TRAFFIC_POLICIES_BY_OWNER",
]).annotate({ identifier: "AccountLimitType" });

export type AccountLimit = {
  readonly Type: AccountLimitType;
  readonly Value: number;
};

export const AccountLimit = Schema.Struct({
  Type: AccountLimitType,
  Value: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ),
}).annotate({ identifier: "AccountLimit" });

export type DNSSECStatus = {
  readonly ServeSignature?: string;
  readonly StatusMessage?: string;
};

export const DNSSECStatus = Schema.Struct({
  ServeSignature: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
}).annotate({ identifier: "DNSSECStatus" });

export type GeoLocationDetails = {
  readonly ContinentCode?: string;
  readonly ContinentName?: string;
  readonly CountryCode?: string;
  readonly CountryName?: string;
  readonly SubdivisionCode?: string;
  readonly SubdivisionName?: string;
};

export const GeoLocationDetails = Schema.Struct({
  ContinentCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2).annotate({
        expected: "a string with at most 2 code points",
      }),
    ),
  ),
  ContinentName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  CountryCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2).annotate({
        expected: "a string with at most 2 code points",
      }),
    ),
  ),
  CountryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  SubdivisionCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(3).annotate({
        expected: "a string with at most 3 code points",
      }),
    ),
  ),
  SubdivisionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
}).annotate({ identifier: "GeoLocationDetails" });

export type StatusReport = {
  readonly Status?: string;
  readonly CheckedTime?: string;
};

export const StatusReport = Schema.Struct({
  Status: Schema.optionalKey(Schema.String),
  CheckedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "StatusReport" });

export type HealthCheckObservation = {
  readonly Region?: HealthCheckRegion;
  readonly IPAddress?: string;
  readonly StatusReport?: StatusReport;
};

export const HealthCheckObservation = Schema.Struct({
  Region: Schema.optionalKey(HealthCheckRegion),
  IPAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
        }),
      ),
  ),
  StatusReport: Schema.optionalKey(StatusReport),
}).annotate({ identifier: "HealthCheckObservation" });

export type HostedZoneLimitType =
  | "MAX_RRSETS_BY_ZONE"
  | "MAX_VPCS_ASSOCIATED_BY_ZONE";

export const HostedZoneLimitType = Schema.Literals([
  "MAX_RRSETS_BY_ZONE",
  "MAX_VPCS_ASSOCIATED_BY_ZONE",
]).annotate({ identifier: "HostedZoneLimitType" });

export type HostedZoneLimit = {
  readonly Type: HostedZoneLimitType;
  readonly Value: number;
};

export const HostedZoneLimit = Schema.Struct({
  Type: HostedZoneLimitType,
  Value: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ),
}).annotate({ identifier: "HostedZoneLimit" });

export type ReusableDelegationSetLimitType =
  "MAX_ZONES_BY_REUSABLE_DELEGATION_SET";

export const ReusableDelegationSetLimitType = Schema.Literal(
  "MAX_ZONES_BY_REUSABLE_DELEGATION_SET",
).annotate({ identifier: "ReusableDelegationSetLimitType" });

export type ReusableDelegationSetLimit = {
  readonly Type: ReusableDelegationSetLimitType;
  readonly Value: number;
};

export const ReusableDelegationSetLimit = Schema.Struct({
  Type: ReusableDelegationSetLimitType,
  Value: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ),
}).annotate({ identifier: "ReusableDelegationSetLimit" });

export type CidrBlockSummary = {
  readonly CidrBlock?: string;
  readonly LocationName?: string;
};

export const CidrBlockSummary = Schema.Struct({
  CidrBlock: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  LocationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9A-Za-z_\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9A-Za-z_\\-]+$",
        }),
      ),
  ),
}).annotate({ identifier: "CidrBlockSummary" });

export type CollectionSummary = {
  readonly Arn?: string;
  readonly Id?: string;
  readonly Name?: string;
  readonly Version?: number;
};

export const CollectionSummary = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9A-Za-z_\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9A-Za-z_\\-]+$",
        }),
      ),
  ),
  Version: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
}).annotate({ identifier: "CollectionSummary" });

export type LocationSummary = { readonly LocationName?: string };

export const LocationSummary = Schema.Struct({
  LocationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9A-Za-z_\\-\\*]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9A-Za-z_\\-\\*]+$",
        }),
      ),
  ),
}).annotate({ identifier: "LocationSummary" });

export type HostedZoneType = "PrivateHostedZone";

export const HostedZoneType = Schema.Literal("PrivateHostedZone").annotate({
  identifier: "HostedZoneType",
});

export type HostedZoneOwner = {
  readonly OwningAccount?: string;
  readonly OwningService?: string;
};

export const HostedZoneOwner = Schema.Struct({
  OwningAccount: Schema.optionalKey(Schema.String),
  OwningService: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
}).annotate({ identifier: "HostedZoneOwner" });

export type HostedZoneSummary = {
  readonly HostedZoneId: string;
  readonly Name: string;
  readonly Owner: HostedZoneOwner;
};

export const HostedZoneSummary = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  Owner: HostedZoneOwner,
}).annotate({ identifier: "HostedZoneSummary" });

export type ResourceTagSet = {
  readonly ResourceType?: TagResourceType;
  readonly ResourceId?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ResourceTagSet = Schema.Struct({
  ResourceType: Schema.optionalKey(TagResourceType),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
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
  ),
}).annotate({ identifier: "ResourceTagSet" });

export type TrafficPolicySummary = {
  readonly Id: string;
  readonly Name: string;
  readonly Type: RRType;
  readonly LatestVersion: number;
  readonly TrafficPolicyCount: number;
};

export const TrafficPolicySummary = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
  Type: RRType,
  LatestVersion: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(1000).annotate({
      expected: "a value less than or equal to 1000",
    }),
  ),
  TrafficPolicyCount: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(1000).annotate({
      expected: "a value less than or equal to 1000",
    }),
  ),
}).annotate({ identifier: "TrafficPolicySummary" });

export type ResettableElementName =
  | "FullyQualifiedDomainName"
  | "Regions"
  | "ResourcePath"
  | "ChildHealthChecks";

export const ResettableElementName = Schema.Literals([
  "FullyQualifiedDomainName",
  "Regions",
  "ResourcePath",
  "ChildHealthChecks",
]).annotate({ identifier: "ResettableElementName" });

export type ActivateKeySigningKeyRequest = {
  readonly HostedZoneId: string;
  readonly Name: string;
};

export const ActivateKeySigningKeyRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
});

export type ActivateKeySigningKeyResponse = { readonly ChangeInfo: ChangeInfo };

export const ActivateKeySigningKeyResponse = Schema.Struct({
  ChangeInfo: ChangeInfo,
});

export type ConcurrentModification = { readonly message?: string };

export const ConcurrentModification = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidInput = { readonly message?: string };

export const InvalidInput = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidKeySigningKeyStatus = { readonly message?: string };

export const InvalidKeySigningKeyStatus = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidKMSArn = { readonly message?: string };

export const InvalidKMSArn = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidSigningStatus = { readonly message?: string };

export const InvalidSigningStatus = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NoSuchKeySigningKey = { readonly message?: string };

export const NoSuchKeySigningKey = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AssociateVPCWithHostedZoneRequest = {
  readonly HostedZoneId: string;
  readonly VPC: VPC;
  readonly Comment?: string;
};

export const AssociateVPCWithHostedZoneRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  VPC: VPC,
  Comment: Schema.optionalKey(Schema.String),
});

export type AssociateVPCWithHostedZoneResponse = {
  readonly ChangeInfo: ChangeInfo;
};

export const AssociateVPCWithHostedZoneResponse = Schema.Struct({
  ChangeInfo: ChangeInfo,
});

export type ConflictingDomainExists = { readonly message?: string };

export const ConflictingDomainExists = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidVPCId = { readonly message?: string };

export const InvalidVPCId = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type LimitsExceeded = { readonly message?: string };

export const LimitsExceeded = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NoSuchHostedZone = { readonly message?: string };

export const NoSuchHostedZone = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NotAuthorizedException = { readonly message?: string };

export const NotAuthorizedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PriorRequestNotComplete = { readonly message?: string };

export const PriorRequestNotComplete = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PublicZoneVPCAssociation = { readonly message?: string };

export const PublicZoneVPCAssociation = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ChangeCidrCollectionRequest = {
  readonly Id: string;
  readonly CollectionVersion?: number;
  readonly Changes: globalThis.ReadonlyArray<CidrCollectionChange>;
};

export const ChangeCidrCollectionRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
    }),
  ),
  CollectionVersion: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
  Changes: Schema.Array(CidrCollectionChange)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(1000).annotate({
        expected: "a value with a length of at most 1000",
      }),
    ),
});

export type ChangeCidrCollectionResponse = { readonly Id: string };

export const ChangeCidrCollectionResponse = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(6500).annotate({
      expected: "a string with at most 6500 code points",
    }),
  ),
});

export type CidrBlockInUseException = { readonly Message?: string };

export const CidrBlockInUseException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CidrCollectionVersionMismatchException = {
  readonly Message?: string;
};

export const CidrCollectionVersionMismatchException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type NoSuchCidrCollectionException = { readonly Message?: string };

export const NoSuchCidrCollectionException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ChangeResourceRecordSetsRequest = {
  readonly HostedZoneId: string;
  readonly ChangeBatch: ChangeBatch;
};

export const ChangeResourceRecordSetsRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  ChangeBatch: ChangeBatch,
});

export type ChangeResourceRecordSetsResponse = {
  readonly ChangeInfo: ChangeInfo;
};

export const ChangeResourceRecordSetsResponse = Schema.Struct({
  ChangeInfo: ChangeInfo,
});

export type InvalidChangeBatch = {
  readonly messages?: globalThis.ReadonlyArray<string>;
  readonly message?: string;
};

export const InvalidChangeBatch = Schema.Struct({
  messages: Schema.optionalKey(Schema.Array(Schema.String)),
  message: Schema.optionalKey(Schema.String),
});

export type NoSuchHealthCheck = { readonly message?: string };

export const NoSuchHealthCheck = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ChangeTagsForResourceRequest = {
  readonly ResourceType: TagResourceType;
  readonly ResourceId: string;
  readonly AddTags?: globalThis.ReadonlyArray<Tag>;
  readonly RemoveTagKeys?: globalThis.ReadonlyArray<string>;
};

export const ChangeTagsForResourceRequest = Schema.Struct({
  ResourceType: TagResourceType,
  ResourceId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  AddTags: Schema.optionalKey(
    Schema.Array(Tag)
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
  ),
  RemoveTagKeys: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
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
  ),
});

export type ChangeTagsForResourceResponse = {
  readonly [x: string]: Schema.Json;
};

export const ChangeTagsForResourceResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type ThrottlingException = { readonly message?: string };

export const ThrottlingException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateCidrCollectionRequest = {
  readonly Name: string;
  readonly CallerReference: string;
};

export const CreateCidrCollectionRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z_\\-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z_\\-]+$",
      }),
    ),
  CallerReference: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\p{ASCII}+$", "u")).annotate({
        expected: "a string matching the RegExp ^\\p{ASCII}+$",
      }),
    ),
});

export type CreateCidrCollectionResponse = {
  readonly Collection?: CidrCollection;
  readonly Location?: string;
};

export const CreateCidrCollectionResponse = Schema.Struct({
  Collection: Schema.optionalKey(CidrCollection),
  Location: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
});

export type CidrCollectionAlreadyExistsException = {
  readonly Message?: string;
};

export const CidrCollectionAlreadyExistsException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CreateHealthCheckRequest = {
  readonly CallerReference: string;
  readonly HealthCheckConfig: HealthCheckConfig;
};

export const CreateHealthCheckRequest = Schema.Struct({
  CallerReference: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  HealthCheckConfig: HealthCheckConfig,
});

export type CreateHealthCheckResponse = {
  readonly HealthCheck: HealthCheck;
  readonly Location: string;
};

export const CreateHealthCheckResponse = Schema.Struct({
  HealthCheck: HealthCheck,
  Location: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type HealthCheckAlreadyExists = { readonly message?: string };

export const HealthCheckAlreadyExists = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TooManyHealthChecks = { readonly message?: string };

export const TooManyHealthChecks = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateHostedZoneRequest = {
  readonly Name: string;
  readonly VPC?: VPC;
  readonly CallerReference: string;
  readonly HostedZoneConfig?: HostedZoneConfig;
  readonly DelegationSetId?: string;
};

export const CreateHostedZoneRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  VPC: Schema.optionalKey(VPC),
  CallerReference: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  HostedZoneConfig: Schema.optionalKey(HostedZoneConfig),
  DelegationSetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
});

export type CreateHostedZoneResponse = {
  readonly HostedZone: HostedZone;
  readonly ChangeInfo: ChangeInfo;
  readonly DelegationSet: DelegationSet;
  readonly VPC?: VPC;
  readonly Location: string;
};

export const CreateHostedZoneResponse = Schema.Struct({
  HostedZone: HostedZone,
  ChangeInfo: ChangeInfo,
  DelegationSet: DelegationSet,
  VPC: Schema.optionalKey(VPC),
  Location: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type DelegationSetNotAvailable = { readonly message?: string };

export const DelegationSetNotAvailable = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DelegationSetNotReusable = { readonly message?: string };

export const DelegationSetNotReusable = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type HostedZoneAlreadyExists = { readonly message?: string };

export const HostedZoneAlreadyExists = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDomainName = { readonly message?: string };

export const InvalidDomainName = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NoSuchDelegationSet = { readonly message?: string };

export const NoSuchDelegationSet = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TooManyHostedZones = { readonly message?: string };

export const TooManyHostedZones = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateKeySigningKeyRequest = {
  readonly CallerReference: string;
  readonly HostedZoneId: string;
  readonly KeyManagementServiceArn: string;
  readonly Name: string;
  readonly Status: string;
};

export const CreateKeySigningKeyRequest = Schema.Struct({
  CallerReference: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  KeyManagementServiceArn: Schema.String,
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Status: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(150).annotate({
      expected: "a string with at most 150 code points",
    }),
  ),
});

export type CreateKeySigningKeyResponse = {
  readonly ChangeInfo: ChangeInfo;
  readonly KeySigningKey: KeySigningKey;
  readonly Location: string;
};

export const CreateKeySigningKeyResponse = Schema.Struct({
  ChangeInfo: ChangeInfo,
  KeySigningKey: KeySigningKey,
  Location: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type InvalidArgument = { readonly message?: string };

export const InvalidArgument = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidKeySigningKeyName = { readonly message?: string };

export const InvalidKeySigningKeyName = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KeySigningKeyAlreadyExists = { readonly message?: string };

export const KeySigningKeyAlreadyExists = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TooManyKeySigningKeys = { readonly message?: string };

export const TooManyKeySigningKeys = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateQueryLoggingConfigRequest = {
  readonly HostedZoneId: string;
  readonly CloudWatchLogsLogGroupArn: string;
};

export const CreateQueryLoggingConfigRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  CloudWatchLogsLogGroupArn: Schema.String,
});

export type CreateQueryLoggingConfigResponse = {
  readonly QueryLoggingConfig: QueryLoggingConfig;
  readonly Location: string;
};

export const CreateQueryLoggingConfigResponse = Schema.Struct({
  QueryLoggingConfig: QueryLoggingConfig,
  Location: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type InsufficientCloudWatchLogsResourcePolicy = {
  readonly message?: string;
};

export const InsufficientCloudWatchLogsResourcePolicy = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NoSuchCloudWatchLogsLogGroup = { readonly message?: string };

export const NoSuchCloudWatchLogsLogGroup = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type QueryLoggingConfigAlreadyExists = { readonly message?: string };

export const QueryLoggingConfigAlreadyExists = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateReusableDelegationSetRequest = {
  readonly CallerReference: string;
  readonly HostedZoneId?: string;
};

export const CreateReusableDelegationSetRequest = Schema.Struct({
  CallerReference: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  HostedZoneId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
});

export type CreateReusableDelegationSetResponse = {
  readonly DelegationSet: DelegationSet;
  readonly Location: string;
};

export const CreateReusableDelegationSetResponse = Schema.Struct({
  DelegationSet: DelegationSet,
  Location: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type DelegationSetAlreadyCreated = { readonly message?: string };

export const DelegationSetAlreadyCreated = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DelegationSetAlreadyReusable = { readonly message?: string };

export const DelegationSetAlreadyReusable = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type HostedZoneNotFound = { readonly message?: string };

export const HostedZoneNotFound = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateTrafficPolicyRequest = {
  readonly Name: string;
  readonly Document: string;
  readonly Comment?: string;
};

export const CreateTrafficPolicyRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
  Document: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(102400).annotate({
      expected: "a string with at most 102400 code points",
    }),
  ),
  Comment: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
});

export type CreateTrafficPolicyResponse = {
  readonly TrafficPolicy: TrafficPolicy;
  readonly Location: string;
};

export const CreateTrafficPolicyResponse = Schema.Struct({
  TrafficPolicy: TrafficPolicy,
  Location: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type InvalidTrafficPolicyDocument = { readonly message?: string };

export const InvalidTrafficPolicyDocument = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TooManyTrafficPolicies = { readonly message?: string };

export const TooManyTrafficPolicies = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TrafficPolicyAlreadyExists = { readonly message?: string };

export const TrafficPolicyAlreadyExists = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateTrafficPolicyInstanceRequest = {
  readonly HostedZoneId: string;
  readonly Name: string;
  readonly TTL: number;
  readonly TrafficPolicyId: string;
  readonly TrafficPolicyVersion: number;
};

export const CreateTrafficPolicyInstanceRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  TTL: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0).annotate({
      expected: "a value greater than or equal to 0",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(2147483647).annotate({
      expected: "a value less than or equal to 2147483647",
    }),
  ),
  TrafficPolicyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  TrafficPolicyVersion: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(1000).annotate({
      expected: "a value less than or equal to 1000",
    }),
  ),
});

export type CreateTrafficPolicyInstanceResponse = {
  readonly TrafficPolicyInstance: TrafficPolicyInstance;
  readonly Location: string;
};

export const CreateTrafficPolicyInstanceResponse = Schema.Struct({
  TrafficPolicyInstance: TrafficPolicyInstance,
  Location: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type NoSuchTrafficPolicy = { readonly message?: string };

export const NoSuchTrafficPolicy = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TooManyTrafficPolicyInstances = { readonly message?: string };

export const TooManyTrafficPolicyInstances = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TrafficPolicyInstanceAlreadyExists = { readonly message?: string };

export const TrafficPolicyInstanceAlreadyExists = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateTrafficPolicyVersionRequest = {
  readonly Id: string;
  readonly Document: string;
  readonly Comment?: string;
};

export const CreateTrafficPolicyVersionRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  Document: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(102400).annotate({
      expected: "a string with at most 102400 code points",
    }),
  ),
  Comment: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
});

export type CreateTrafficPolicyVersionResponse = {
  readonly TrafficPolicy: TrafficPolicy;
  readonly Location: string;
};

export const CreateTrafficPolicyVersionResponse = Schema.Struct({
  TrafficPolicy: TrafficPolicy,
  Location: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type TooManyTrafficPolicyVersionsForCurrentPolicy = {
  readonly message?: string;
};

export const TooManyTrafficPolicyVersionsForCurrentPolicy = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateVPCAssociationAuthorizationRequest = {
  readonly HostedZoneId: string;
  readonly VPC: VPC;
};

export const CreateVPCAssociationAuthorizationRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  VPC: VPC,
});

export type CreateVPCAssociationAuthorizationResponse = {
  readonly HostedZoneId: string;
  readonly VPC: VPC;
};

export const CreateVPCAssociationAuthorizationResponse = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  VPC: VPC,
});

export type TooManyVPCAssociationAuthorizations = { readonly message?: string };

export const TooManyVPCAssociationAuthorizations = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeactivateKeySigningKeyRequest = {
  readonly HostedZoneId: string;
  readonly Name: string;
};

export const DeactivateKeySigningKeyRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
});

export type DeactivateKeySigningKeyResponse = {
  readonly ChangeInfo: ChangeInfo;
};

export const DeactivateKeySigningKeyResponse = Schema.Struct({
  ChangeInfo: ChangeInfo,
});

export type KeySigningKeyInParentDSRecord = { readonly message?: string };

export const KeySigningKeyInParentDSRecord = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KeySigningKeyInUse = { readonly message?: string };

export const KeySigningKeyInUse = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteCidrCollectionRequest = { readonly Id: string };

export const DeleteCidrCollectionRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
    }),
  ),
});

export type DeleteCidrCollectionResponse = {
  readonly [x: string]: Schema.Json;
};

export const DeleteCidrCollectionResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type CidrCollectionInUseException = { readonly Message?: string };

export const CidrCollectionInUseException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteHealthCheckRequest = { readonly HealthCheckId: string };

export const DeleteHealthCheckRequest = Schema.Struct({
  HealthCheckId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type DeleteHealthCheckResponse = { readonly [x: string]: Schema.Json };

export const DeleteHealthCheckResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type HealthCheckInUse = { readonly message?: string };

export const HealthCheckInUse = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteHostedZoneRequest = { readonly Id: string };

export const DeleteHostedZoneRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
});

export type DeleteHostedZoneResponse = { readonly ChangeInfo: ChangeInfo };

export const DeleteHostedZoneResponse = Schema.Struct({
  ChangeInfo: ChangeInfo,
});

export type HostedZoneNotEmpty = { readonly message?: string };

export const HostedZoneNotEmpty = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteKeySigningKeyRequest = {
  readonly HostedZoneId: string;
  readonly Name: string;
};

export const DeleteKeySigningKeyRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
});

export type DeleteKeySigningKeyResponse = { readonly ChangeInfo: ChangeInfo };

export const DeleteKeySigningKeyResponse = Schema.Struct({
  ChangeInfo: ChangeInfo,
});

export type DeleteQueryLoggingConfigRequest = { readonly Id: string };

export const DeleteQueryLoggingConfigRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
});

export type DeleteQueryLoggingConfigResponse = {
  readonly [x: string]: Schema.Json;
};

export const DeleteQueryLoggingConfigResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type NoSuchQueryLoggingConfig = { readonly message?: string };

export const NoSuchQueryLoggingConfig = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteReusableDelegationSetRequest = { readonly Id: string };

export const DeleteReusableDelegationSetRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
});

export type DeleteReusableDelegationSetResponse = {
  readonly [x: string]: Schema.Json;
};

export const DeleteReusableDelegationSetResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DelegationSetInUse = { readonly message?: string };

export const DelegationSetInUse = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteTrafficPolicyRequest = {
  readonly Id: string;
  readonly Version: number;
};

export const DeleteTrafficPolicyRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  Version: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(1000).annotate({
      expected: "a value less than or equal to 1000",
    }),
  ),
});

export type DeleteTrafficPolicyResponse = { readonly [x: string]: Schema.Json };

export const DeleteTrafficPolicyResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type TrafficPolicyInUse = { readonly message?: string };

export const TrafficPolicyInUse = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteTrafficPolicyInstanceRequest = { readonly Id: string };

export const DeleteTrafficPolicyInstanceRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
});

export type DeleteTrafficPolicyInstanceResponse = {
  readonly [x: string]: Schema.Json;
};

export const DeleteTrafficPolicyInstanceResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type NoSuchTrafficPolicyInstance = { readonly message?: string };

export const NoSuchTrafficPolicyInstance = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteVPCAssociationAuthorizationRequest = {
  readonly HostedZoneId: string;
  readonly VPC: VPC;
};

export const DeleteVPCAssociationAuthorizationRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  VPC: VPC,
});

export type DeleteVPCAssociationAuthorizationResponse = {
  readonly [x: string]: Schema.Json;
};

export const DeleteVPCAssociationAuthorizationResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type VPCAssociationAuthorizationNotFound = { readonly message?: string };

export const VPCAssociationAuthorizationNotFound = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DisableHostedZoneDNSSECRequest = { readonly HostedZoneId: string };

export const DisableHostedZoneDNSSECRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
});

export type DisableHostedZoneDNSSECResponse = {
  readonly ChangeInfo: ChangeInfo;
};

export const DisableHostedZoneDNSSECResponse = Schema.Struct({
  ChangeInfo: ChangeInfo,
});

export type DNSSECNotFound = { readonly message?: string };

export const DNSSECNotFound = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DisassociateVPCFromHostedZoneRequest = {
  readonly HostedZoneId: string;
  readonly VPC: VPC;
  readonly Comment?: string;
};

export const DisassociateVPCFromHostedZoneRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  VPC: VPC,
  Comment: Schema.optionalKey(Schema.String),
});

export type DisassociateVPCFromHostedZoneResponse = {
  readonly ChangeInfo: ChangeInfo;
};

export const DisassociateVPCFromHostedZoneResponse = Schema.Struct({
  ChangeInfo: ChangeInfo,
});

export type LastVPCAssociation = { readonly message?: string };

export const LastVPCAssociation = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type VPCAssociationNotFound = { readonly message?: string };

export const VPCAssociationNotFound = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type EnableHostedZoneDNSSECRequest = { readonly HostedZoneId: string };

export const EnableHostedZoneDNSSECRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
});

export type EnableHostedZoneDNSSECResponse = {
  readonly ChangeInfo: ChangeInfo;
};

export const EnableHostedZoneDNSSECResponse = Schema.Struct({
  ChangeInfo: ChangeInfo,
});

export type HostedZonePartiallyDelegated = { readonly message?: string };

export const HostedZonePartiallyDelegated = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KeySigningKeyWithActiveStatusNotFound = {
  readonly message?: string;
};

export const KeySigningKeyWithActiveStatusNotFound = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetAccountLimitRequest = { readonly Type: AccountLimitType };

export const GetAccountLimitRequest = Schema.Struct({ Type: AccountLimitType });

export type GetAccountLimitResponse = {
  readonly Limit: AccountLimit;
  readonly Count: number;
};

export const GetAccountLimitResponse = Schema.Struct({
  Limit: AccountLimit,
  Count: Schema.Number.annotate({ default: 0 })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
});

export type GetChangeRequest = { readonly Id: string };

export const GetChangeRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(6500).annotate({
      expected: "a string with at most 6500 code points",
    }),
  ),
});

export type GetChangeResponse = { readonly ChangeInfo: ChangeInfo };

export const GetChangeResponse = Schema.Struct({ ChangeInfo: ChangeInfo });

export type NoSuchChange = { readonly message?: string };

export const NoSuchChange = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetCheckerIpRangesRequest = { readonly [x: string]: never };

export const GetCheckerIpRangesRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type GetCheckerIpRangesResponse = {
  readonly CheckerIpRanges: globalThis.ReadonlyArray<string>;
};

export const GetCheckerIpRangesResponse = Schema.Struct({
  CheckerIpRanges: Schema.Array(Schema.String),
});

export type GetDNSSECRequest = { readonly HostedZoneId: string };

export const GetDNSSECRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
});

export type GetDNSSECResponse = {
  readonly Status: DNSSECStatus;
  readonly KeySigningKeys: globalThis.ReadonlyArray<KeySigningKey>;
};

export const GetDNSSECResponse = Schema.Struct({
  Status: DNSSECStatus,
  KeySigningKeys: Schema.Array(KeySigningKey),
});

export type GetGeoLocationRequest = {
  readonly ContinentCode?: string;
  readonly CountryCode?: string;
  readonly SubdivisionCode?: string;
};

export const GetGeoLocationRequest = Schema.Struct({
  ContinentCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2).annotate({
        expected: "a string with at most 2 code points",
      }),
    ),
  ),
  CountryCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2).annotate({
        expected: "a string with at most 2 code points",
      }),
    ),
  ),
  SubdivisionCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(3).annotate({
        expected: "a string with at most 3 code points",
      }),
    ),
  ),
});

export type GetGeoLocationResponse = {
  readonly GeoLocationDetails: GeoLocationDetails;
};

export const GetGeoLocationResponse = Schema.Struct({
  GeoLocationDetails: GeoLocationDetails,
});

export type NoSuchGeoLocation = { readonly message?: string };

export const NoSuchGeoLocation = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetHealthCheckRequest = { readonly HealthCheckId: string };

export const GetHealthCheckRequest = Schema.Struct({
  HealthCheckId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetHealthCheckResponse = { readonly HealthCheck: HealthCheck };

export const GetHealthCheckResponse = Schema.Struct({
  HealthCheck: HealthCheck,
});

export type IncompatibleVersion = { readonly message?: string };

export const IncompatibleVersion = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetHealthCheckCountRequest = { readonly [x: string]: never };

export const GetHealthCheckCountRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type GetHealthCheckCountResponse = { readonly HealthCheckCount: number };

export const GetHealthCheckCountResponse = Schema.Struct({
  HealthCheckCount: Schema.Finite,
});

export type GetHealthCheckLastFailureReasonRequest = {
  readonly HealthCheckId: string;
};

export const GetHealthCheckLastFailureReasonRequest = Schema.Struct({
  HealthCheckId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetHealthCheckLastFailureReasonResponse = {
  readonly HealthCheckObservations: globalThis.ReadonlyArray<HealthCheckObservation>;
};

export const GetHealthCheckLastFailureReasonResponse = Schema.Struct({
  HealthCheckObservations: Schema.Array(HealthCheckObservation),
});

export type GetHealthCheckStatusRequest = { readonly HealthCheckId: string };

export const GetHealthCheckStatusRequest = Schema.Struct({
  HealthCheckId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetHealthCheckStatusResponse = {
  readonly HealthCheckObservations: globalThis.ReadonlyArray<HealthCheckObservation>;
};

export const GetHealthCheckStatusResponse = Schema.Struct({
  HealthCheckObservations: Schema.Array(HealthCheckObservation),
});

export type GetHostedZoneRequest = { readonly Id: string };

export const GetHostedZoneRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
});

export type GetHostedZoneResponse = {
  readonly HostedZone: HostedZone;
  readonly DelegationSet?: DelegationSet;
  readonly VPCs?: globalThis.ReadonlyArray<VPC>;
};

export const GetHostedZoneResponse = Schema.Struct({
  HostedZone: HostedZone,
  DelegationSet: Schema.optionalKey(DelegationSet),
  VPCs: Schema.optionalKey(
    Schema.Array(VPC).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type GetHostedZoneCountRequest = { readonly [x: string]: never };

export const GetHostedZoneCountRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type GetHostedZoneCountResponse = { readonly HostedZoneCount: number };

export const GetHostedZoneCountResponse = Schema.Struct({
  HostedZoneCount: Schema.Finite,
});

export type GetHostedZoneLimitRequest = {
  readonly Type: HostedZoneLimitType;
  readonly HostedZoneId: string;
};

export const GetHostedZoneLimitRequest = Schema.Struct({
  Type: HostedZoneLimitType,
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
});

export type GetHostedZoneLimitResponse = {
  readonly Limit: HostedZoneLimit;
  readonly Count: number;
};

export const GetHostedZoneLimitResponse = Schema.Struct({
  Limit: HostedZoneLimit,
  Count: Schema.Number.annotate({ default: 0 })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
});

export type HostedZoneNotPrivate = { readonly message?: string };

export const HostedZoneNotPrivate = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetQueryLoggingConfigRequest = { readonly Id: string };

export const GetQueryLoggingConfigRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
});

export type GetQueryLoggingConfigResponse = {
  readonly QueryLoggingConfig: QueryLoggingConfig;
};

export const GetQueryLoggingConfigResponse = Schema.Struct({
  QueryLoggingConfig: QueryLoggingConfig,
});

export type GetReusableDelegationSetRequest = { readonly Id: string };

export const GetReusableDelegationSetRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
});

export type GetReusableDelegationSetResponse = {
  readonly DelegationSet: DelegationSet;
};

export const GetReusableDelegationSetResponse = Schema.Struct({
  DelegationSet: DelegationSet,
});

export type GetReusableDelegationSetLimitRequest = {
  readonly Type: ReusableDelegationSetLimitType;
  readonly DelegationSetId: string;
};

export const GetReusableDelegationSetLimitRequest = Schema.Struct({
  Type: ReusableDelegationSetLimitType,
  DelegationSetId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
});

export type GetReusableDelegationSetLimitResponse = {
  readonly Limit: ReusableDelegationSetLimit;
  readonly Count: number;
};

export const GetReusableDelegationSetLimitResponse = Schema.Struct({
  Limit: ReusableDelegationSetLimit,
  Count: Schema.Number.annotate({ default: 0 })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
});

export type GetTrafficPolicyRequest = {
  readonly Id: string;
  readonly Version: number;
};

export const GetTrafficPolicyRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  Version: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(1000).annotate({
      expected: "a value less than or equal to 1000",
    }),
  ),
});

export type GetTrafficPolicyResponse = {
  readonly TrafficPolicy: TrafficPolicy;
};

export const GetTrafficPolicyResponse = Schema.Struct({
  TrafficPolicy: TrafficPolicy,
});

export type GetTrafficPolicyInstanceRequest = { readonly Id: string };

export const GetTrafficPolicyInstanceRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
});

export type GetTrafficPolicyInstanceResponse = {
  readonly TrafficPolicyInstance: TrafficPolicyInstance;
};

export const GetTrafficPolicyInstanceResponse = Schema.Struct({
  TrafficPolicyInstance: TrafficPolicyInstance,
});

export type GetTrafficPolicyInstanceCountRequest = {
  readonly [x: string]: never;
};

export const GetTrafficPolicyInstanceCountRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type GetTrafficPolicyInstanceCountResponse = {
  readonly TrafficPolicyInstanceCount: number;
};

export const GetTrafficPolicyInstanceCountResponse = Schema.Struct({
  TrafficPolicyInstanceCount: Schema.Finite,
});

export type ListCidrBlocksRequest = {
  readonly CollectionId: string;
  readonly LocationName?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListCidrBlocksRequest = Schema.Struct({
  CollectionId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
    }),
  ),
  LocationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9A-Za-z_\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9A-Za-z_\\-]+$",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(Schema.Finite),
});

export type ListCidrBlocksResponse = {
  readonly NextToken?: string;
  readonly CidrBlocks?: globalThis.ReadonlyArray<CidrBlockSummary>;
};

export const ListCidrBlocksResponse = Schema.Struct({
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  CidrBlocks: Schema.optionalKey(Schema.Array(CidrBlockSummary)),
});

export type NoSuchCidrLocationException = { readonly Message?: string };

export const NoSuchCidrLocationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ListCidrCollectionsRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListCidrCollectionsRequest = Schema.Struct({
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(Schema.Finite),
});

export type ListCidrCollectionsResponse = {
  readonly NextToken?: string;
  readonly CidrCollections?: globalThis.ReadonlyArray<CollectionSummary>;
};

export const ListCidrCollectionsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  CidrCollections: Schema.optionalKey(Schema.Array(CollectionSummary)),
});

export type ListCidrLocationsRequest = {
  readonly CollectionId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListCidrLocationsRequest = Schema.Struct({
  CollectionId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
    }),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(Schema.Finite),
});

export type ListCidrLocationsResponse = {
  readonly NextToken?: string;
  readonly CidrLocations?: globalThis.ReadonlyArray<LocationSummary>;
};

export const ListCidrLocationsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  CidrLocations: Schema.optionalKey(Schema.Array(LocationSummary)),
});

export type ListGeoLocationsRequest = {
  readonly StartContinentCode?: string;
  readonly StartCountryCode?: string;
  readonly StartSubdivisionCode?: string;
  readonly MaxItems?: number;
};

export const ListGeoLocationsRequest = Schema.Struct({
  StartContinentCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2).annotate({
        expected: "a string with at most 2 code points",
      }),
    ),
  ),
  StartCountryCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2).annotate({
        expected: "a string with at most 2 code points",
      }),
    ),
  ),
  StartSubdivisionCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(3).annotate({
        expected: "a string with at most 3 code points",
      }),
    ),
  ),
  MaxItems: Schema.optionalKey(Schema.Finite),
});

export type ListGeoLocationsResponse = {
  readonly GeoLocationDetailsList: globalThis.ReadonlyArray<GeoLocationDetails>;
  readonly IsTruncated: boolean;
  readonly NextContinentCode?: string;
  readonly NextCountryCode?: string;
  readonly NextSubdivisionCode?: string;
  readonly MaxItems: number;
};

export const ListGeoLocationsResponse = Schema.Struct({
  GeoLocationDetailsList: Schema.Array(GeoLocationDetails),
  IsTruncated: Schema.Boolean.annotate({ default: false }),
  NextContinentCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2).annotate({
        expected: "a string with at most 2 code points",
      }),
    ),
  ),
  NextCountryCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2).annotate({
        expected: "a string with at most 2 code points",
      }),
    ),
  ),
  NextSubdivisionCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(3).annotate({
        expected: "a string with at most 3 code points",
      }),
    ),
  ),
  MaxItems: Schema.Finite,
});

export type ListHealthChecksRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListHealthChecksRequest = Schema.Struct({
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  MaxItems: Schema.optionalKey(Schema.Finite),
});

export type ListHealthChecksResponse = {
  readonly HealthChecks: globalThis.ReadonlyArray<HealthCheck>;
  readonly Marker: string;
  readonly IsTruncated: boolean;
  readonly NextMarker?: string;
  readonly MaxItems: number;
};

export const ListHealthChecksResponse = Schema.Struct({
  HealthChecks: Schema.Array(HealthCheck),
  Marker: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  IsTruncated: Schema.Boolean.annotate({ default: false }),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  MaxItems: Schema.Finite,
});

export type ListHostedZonesRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
  readonly DelegationSetId?: string;
  readonly HostedZoneType?: HostedZoneType;
};

export const ListHostedZonesRequest = Schema.Struct({
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  MaxItems: Schema.optionalKey(Schema.Finite),
  DelegationSetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  HostedZoneType: Schema.optionalKey(HostedZoneType),
});

export type ListHostedZonesResponse = {
  readonly HostedZones: globalThis.ReadonlyArray<HostedZone>;
  readonly Marker: string;
  readonly IsTruncated: boolean;
  readonly NextMarker?: string;
  readonly MaxItems: number;
};

export const ListHostedZonesResponse = Schema.Struct({
  HostedZones: Schema.Array(HostedZone),
  Marker: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  IsTruncated: Schema.Boolean.annotate({ default: false }),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  MaxItems: Schema.Finite,
});

export type ListHostedZonesByNameRequest = {
  readonly DNSName?: string;
  readonly HostedZoneId?: string;
  readonly MaxItems?: number;
};

export const ListHostedZonesByNameRequest = Schema.Struct({
  DNSName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  HostedZoneId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  MaxItems: Schema.optionalKey(Schema.Finite),
});

export type ListHostedZonesByNameResponse = {
  readonly HostedZones: globalThis.ReadonlyArray<HostedZone>;
  readonly DNSName?: string;
  readonly HostedZoneId?: string;
  readonly IsTruncated: boolean;
  readonly NextDNSName?: string;
  readonly NextHostedZoneId?: string;
  readonly MaxItems: number;
};

export const ListHostedZonesByNameResponse = Schema.Struct({
  HostedZones: Schema.Array(HostedZone),
  DNSName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  HostedZoneId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  IsTruncated: Schema.Boolean.annotate({ default: false }),
  NextDNSName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  NextHostedZoneId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  MaxItems: Schema.Finite,
});

export type ListHostedZonesByVPCRequest = {
  readonly VPCId: string;
  readonly VPCRegion: VPCRegion;
  readonly MaxItems?: number;
  readonly NextToken?: string;
};

export const ListHostedZonesByVPCRequest = Schema.Struct({
  VPCId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  VPCRegion: VPCRegion,
  MaxItems: Schema.optionalKey(Schema.Finite),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
});

export type ListHostedZonesByVPCResponse = {
  readonly HostedZoneSummaries: globalThis.ReadonlyArray<HostedZoneSummary>;
  readonly MaxItems: number;
  readonly NextToken?: string;
};

export const ListHostedZonesByVPCResponse = Schema.Struct({
  HostedZoneSummaries: Schema.Array(HostedZoneSummary),
  MaxItems: Schema.Finite,
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
});

export type InvalidPaginationToken = { readonly message?: string };

export const InvalidPaginationToken = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ListQueryLoggingConfigsRequest = {
  readonly HostedZoneId?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListQueryLoggingConfigsRequest = Schema.Struct({
  HostedZoneId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(Schema.Finite),
});

export type ListQueryLoggingConfigsResponse = {
  readonly QueryLoggingConfigs: globalThis.ReadonlyArray<QueryLoggingConfig>;
  readonly NextToken?: string;
};

export const ListQueryLoggingConfigsResponse = Schema.Struct({
  QueryLoggingConfigs: Schema.Array(QueryLoggingConfig),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
});

export type ListResourceRecordSetsRequest = {
  readonly HostedZoneId: string;
  readonly StartRecordName?: string;
  readonly StartRecordType?: RRType;
  readonly StartRecordIdentifier?: string;
  readonly MaxItems?: number;
};

export const ListResourceRecordSetsRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  StartRecordName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  StartRecordType: Schema.optionalKey(RRType),
  StartRecordIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  MaxItems: Schema.optionalKey(Schema.Finite),
});

export type ListResourceRecordSetsResponse = {
  readonly ResourceRecordSets: globalThis.ReadonlyArray<ResourceRecordSet>;
  readonly IsTruncated: boolean;
  readonly NextRecordName?: string;
  readonly NextRecordType?: RRType;
  readonly NextRecordIdentifier?: string;
  readonly MaxItems: number;
};

export const ListResourceRecordSetsResponse = Schema.Struct({
  ResourceRecordSets: Schema.Array(ResourceRecordSet),
  IsTruncated: Schema.Boolean.annotate({ default: false }),
  NextRecordName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  NextRecordType: Schema.optionalKey(RRType),
  NextRecordIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  MaxItems: Schema.Finite,
});

export type ListReusableDelegationSetsRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListReusableDelegationSetsRequest = Schema.Struct({
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  MaxItems: Schema.optionalKey(Schema.Finite),
});

export type ListReusableDelegationSetsResponse = {
  readonly DelegationSets: globalThis.ReadonlyArray<DelegationSet>;
  readonly Marker: string;
  readonly IsTruncated: boolean;
  readonly NextMarker?: string;
  readonly MaxItems: number;
};

export const ListReusableDelegationSetsResponse = Schema.Struct({
  DelegationSets: Schema.Array(DelegationSet),
  Marker: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  IsTruncated: Schema.Boolean.annotate({ default: false }),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  MaxItems: Schema.Finite,
});

export type ListTagsForResourceRequest = {
  readonly ResourceType: TagResourceType;
  readonly ResourceId: string;
};

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceType: TagResourceType,
  ResourceId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type ListTagsForResourceResponse = {
  readonly ResourceTagSet: ResourceTagSet;
};

export const ListTagsForResourceResponse = Schema.Struct({
  ResourceTagSet: ResourceTagSet,
});

export type ListTagsForResourcesRequest = {
  readonly ResourceType: TagResourceType;
  readonly ResourceIds: globalThis.ReadonlyArray<string>;
};

export const ListTagsForResourcesRequest = Schema.Struct({
  ResourceType: TagResourceType,
  ResourceIds: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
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
});

export type ListTagsForResourcesResponse = {
  readonly ResourceTagSets: globalThis.ReadonlyArray<ResourceTagSet>;
};

export const ListTagsForResourcesResponse = Schema.Struct({
  ResourceTagSets: Schema.Array(ResourceTagSet),
});

export type ListTrafficPoliciesRequest = {
  readonly TrafficPolicyIdMarker?: string;
  readonly MaxItems?: number;
};

export const ListTrafficPoliciesRequest = Schema.Struct({
  TrafficPolicyIdMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  MaxItems: Schema.optionalKey(Schema.Finite),
});

export type ListTrafficPoliciesResponse = {
  readonly TrafficPolicySummaries: globalThis.ReadonlyArray<TrafficPolicySummary>;
  readonly IsTruncated: boolean;
  readonly TrafficPolicyIdMarker: string;
  readonly MaxItems: number;
};

export const ListTrafficPoliciesResponse = Schema.Struct({
  TrafficPolicySummaries: Schema.Array(TrafficPolicySummary),
  IsTruncated: Schema.Boolean.annotate({ default: false }),
  TrafficPolicyIdMarker: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  MaxItems: Schema.Finite,
});

export type ListTrafficPolicyInstancesRequest = {
  readonly HostedZoneIdMarker?: string;
  readonly TrafficPolicyInstanceNameMarker?: string;
  readonly TrafficPolicyInstanceTypeMarker?: RRType;
  readonly MaxItems?: number;
};

export const ListTrafficPolicyInstancesRequest = Schema.Struct({
  HostedZoneIdMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  TrafficPolicyInstanceNameMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  TrafficPolicyInstanceTypeMarker: Schema.optionalKey(RRType),
  MaxItems: Schema.optionalKey(Schema.Finite),
});

export type ListTrafficPolicyInstancesResponse = {
  readonly TrafficPolicyInstances: globalThis.ReadonlyArray<TrafficPolicyInstance>;
  readonly HostedZoneIdMarker?: string;
  readonly TrafficPolicyInstanceNameMarker?: string;
  readonly TrafficPolicyInstanceTypeMarker?: RRType;
  readonly IsTruncated: boolean;
  readonly MaxItems: number;
};

export const ListTrafficPolicyInstancesResponse = Schema.Struct({
  TrafficPolicyInstances: Schema.Array(TrafficPolicyInstance),
  HostedZoneIdMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  TrafficPolicyInstanceNameMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  TrafficPolicyInstanceTypeMarker: Schema.optionalKey(RRType),
  IsTruncated: Schema.Boolean.annotate({ default: false }),
  MaxItems: Schema.Finite,
});

export type ListTrafficPolicyInstancesByHostedZoneRequest = {
  readonly HostedZoneId: string;
  readonly TrafficPolicyInstanceNameMarker?: string;
  readonly TrafficPolicyInstanceTypeMarker?: RRType;
  readonly MaxItems?: number;
};

export const ListTrafficPolicyInstancesByHostedZoneRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  TrafficPolicyInstanceNameMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  TrafficPolicyInstanceTypeMarker: Schema.optionalKey(RRType),
  MaxItems: Schema.optionalKey(Schema.Finite),
});

export type ListTrafficPolicyInstancesByHostedZoneResponse = {
  readonly TrafficPolicyInstances: globalThis.ReadonlyArray<TrafficPolicyInstance>;
  readonly TrafficPolicyInstanceNameMarker?: string;
  readonly TrafficPolicyInstanceTypeMarker?: RRType;
  readonly IsTruncated: boolean;
  readonly MaxItems: number;
};

export const ListTrafficPolicyInstancesByHostedZoneResponse = Schema.Struct({
  TrafficPolicyInstances: Schema.Array(TrafficPolicyInstance),
  TrafficPolicyInstanceNameMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  TrafficPolicyInstanceTypeMarker: Schema.optionalKey(RRType),
  IsTruncated: Schema.Boolean.annotate({ default: false }),
  MaxItems: Schema.Finite,
});

export type ListTrafficPolicyInstancesByPolicyRequest = {
  readonly TrafficPolicyId: string;
  readonly TrafficPolicyVersion: number;
  readonly HostedZoneIdMarker?: string;
  readonly TrafficPolicyInstanceNameMarker?: string;
  readonly TrafficPolicyInstanceTypeMarker?: RRType;
  readonly MaxItems?: number;
};

export const ListTrafficPolicyInstancesByPolicyRequest = Schema.Struct({
  TrafficPolicyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  TrafficPolicyVersion: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(1000).annotate({
      expected: "a value less than or equal to 1000",
    }),
  ),
  HostedZoneIdMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  TrafficPolicyInstanceNameMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  TrafficPolicyInstanceTypeMarker: Schema.optionalKey(RRType),
  MaxItems: Schema.optionalKey(Schema.Finite),
});

export type ListTrafficPolicyInstancesByPolicyResponse = {
  readonly TrafficPolicyInstances: globalThis.ReadonlyArray<TrafficPolicyInstance>;
  readonly HostedZoneIdMarker?: string;
  readonly TrafficPolicyInstanceNameMarker?: string;
  readonly TrafficPolicyInstanceTypeMarker?: RRType;
  readonly IsTruncated: boolean;
  readonly MaxItems: number;
};

export const ListTrafficPolicyInstancesByPolicyResponse = Schema.Struct({
  TrafficPolicyInstances: Schema.Array(TrafficPolicyInstance),
  HostedZoneIdMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  TrafficPolicyInstanceNameMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  TrafficPolicyInstanceTypeMarker: Schema.optionalKey(RRType),
  IsTruncated: Schema.Boolean.annotate({ default: false }),
  MaxItems: Schema.Finite,
});

export type ListTrafficPolicyVersionsRequest = {
  readonly Id: string;
  readonly TrafficPolicyVersionMarker?: string;
  readonly MaxItems?: number;
};

export const ListTrafficPolicyVersionsRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  TrafficPolicyVersionMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(4).annotate({
        expected: "a string with at most 4 code points",
      }),
    ),
  ),
  MaxItems: Schema.optionalKey(Schema.Finite),
});

export type ListTrafficPolicyVersionsResponse = {
  readonly TrafficPolicies: globalThis.ReadonlyArray<TrafficPolicy>;
  readonly IsTruncated: boolean;
  readonly TrafficPolicyVersionMarker: string;
  readonly MaxItems: number;
};

export const ListTrafficPolicyVersionsResponse = Schema.Struct({
  TrafficPolicies: Schema.Array(TrafficPolicy),
  IsTruncated: Schema.Boolean.annotate({ default: false }),
  TrafficPolicyVersionMarker: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(4).annotate({
      expected: "a string with at most 4 code points",
    }),
  ),
  MaxItems: Schema.Finite,
});

export type ListVPCAssociationAuthorizationsRequest = {
  readonly HostedZoneId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListVPCAssociationAuthorizationsRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(Schema.Finite),
});

export type ListVPCAssociationAuthorizationsResponse = {
  readonly HostedZoneId: string;
  readonly NextToken?: string;
  readonly VPCs: globalThis.ReadonlyArray<VPC>;
};

export const ListVPCAssociationAuthorizationsResponse = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  VPCs: Schema.Array(VPC).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type TestDNSAnswerRequest = {
  readonly HostedZoneId: string;
  readonly RecordName: string;
  readonly RecordType: RRType;
  readonly ResolverIP?: string;
  readonly EDNS0ClientSubnetIP?: string;
  readonly EDNS0ClientSubnetMask?: string;
};

export const TestDNSAnswerRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  RecordName: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  RecordType: RRType,
  ResolverIP: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
        }),
      ),
  ),
  EDNS0ClientSubnetIP: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
        }),
      ),
  ),
  EDNS0ClientSubnetMask: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(3).annotate({
        expected: "a string with at most 3 code points",
      }),
    ),
  ),
});

export type TestDNSAnswerResponse = {
  readonly Nameserver: string;
  readonly RecordName: string;
  readonly RecordType: RRType;
  readonly RecordData: globalThis.ReadonlyArray<string>;
  readonly ResponseCode: string;
  readonly Protocol: string;
};

export const TestDNSAnswerResponse = Schema.Struct({
  Nameserver: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  RecordName: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  RecordType: RRType,
  RecordData: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  ResponseCode: Schema.String,
  Protocol: Schema.String,
});

export type UpdateHealthCheckRequest = {
  readonly HealthCheckId: string;
  readonly HealthCheckVersion?: number;
  readonly IPAddress?: string;
  readonly Port?: number;
  readonly ResourcePath?: string;
  readonly FullyQualifiedDomainName?: string;
  readonly SearchString?: string;
  readonly FailureThreshold?: number;
  readonly Inverted?: boolean;
  readonly Disabled?: boolean;
  readonly HealthThreshold?: number;
  readonly ChildHealthChecks?: globalThis.ReadonlyArray<string>;
  readonly EnableSNI?: boolean;
  readonly Regions?: globalThis.ReadonlyArray<HealthCheckRegion>;
  readonly AlarmIdentifier?: AlarmIdentifier;
  readonly InsufficientDataHealthStatus?: InsufficientDataHealthStatus;
  readonly ResetElements?: globalThis.ReadonlyArray<ResettableElementName>;
};

export const UpdateHealthCheckRequest = Schema.Struct({
  HealthCheckId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  HealthCheckVersion: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
  IPAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
        }),
      ),
  ),
  Port: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  ),
  ResourcePath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  FullyQualifiedDomainName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  SearchString: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  FailureThreshold: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  ),
  Inverted: Schema.optionalKey(Schema.Boolean),
  Disabled: Schema.optionalKey(Schema.Boolean),
  HealthThreshold: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(256).annotate({
        expected: "a value less than or equal to 256",
      }),
    ),
  ),
  ChildHealthChecks: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(256).annotate({
          expected: "a value with a length of at most 256",
        }),
      ),
  ),
  EnableSNI: Schema.optionalKey(Schema.Boolean),
  Regions: Schema.optionalKey(
    Schema.Array(HealthCheckRegion)
      .check(
        Schema.isMinLength(3).annotate({
          expected: "a value with a length of at least 3",
        }),
      )
      .check(
        Schema.isMaxLength(64).annotate({
          expected: "a value with a length of at most 64",
        }),
      ),
  ),
  AlarmIdentifier: Schema.optionalKey(AlarmIdentifier),
  InsufficientDataHealthStatus: Schema.optionalKey(
    InsufficientDataHealthStatus,
  ),
  ResetElements: Schema.optionalKey(
    Schema.Array(ResettableElementName)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(64).annotate({
          expected: "a value with a length of at most 64",
        }),
      ),
  ),
});

export type UpdateHealthCheckResponse = { readonly HealthCheck: HealthCheck };

export const UpdateHealthCheckResponse = Schema.Struct({
  HealthCheck: HealthCheck,
});

export type HealthCheckVersionMismatch = { readonly message?: string };

export const HealthCheckVersionMismatch = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UpdateHostedZoneCommentRequest = {
  readonly Id: string;
  readonly Comment?: string;
};

export const UpdateHostedZoneCommentRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  Comment: Schema.optionalKey(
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
});

export type UpdateHostedZoneCommentResponse = {
  readonly HostedZone: HostedZone;
};

export const UpdateHostedZoneCommentResponse = Schema.Struct({
  HostedZone: HostedZone,
});

export type UpdateHostedZoneFeaturesRequest = {
  readonly HostedZoneId: string;
  readonly EnableAcceleratedRecovery?: boolean;
};

export const UpdateHostedZoneFeaturesRequest = Schema.Struct({
  HostedZoneId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  EnableAcceleratedRecovery: Schema.optionalKey(Schema.Boolean),
});

export type UpdateHostedZoneFeaturesResponse = {
  readonly [x: string]: Schema.Json;
};

export const UpdateHostedZoneFeaturesResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type UpdateTrafficPolicyCommentRequest = {
  readonly Id: string;
  readonly Version: number;
  readonly Comment: string;
};

export const UpdateTrafficPolicyCommentRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  Version: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(1000).annotate({
      expected: "a value less than or equal to 1000",
    }),
  ),
  Comment: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type UpdateTrafficPolicyCommentResponse = {
  readonly TrafficPolicy: TrafficPolicy;
};

export const UpdateTrafficPolicyCommentResponse = Schema.Struct({
  TrafficPolicy: TrafficPolicy,
});

export type UpdateTrafficPolicyInstanceRequest = {
  readonly Id: string;
  readonly TTL: number;
  readonly TrafficPolicyId: string;
  readonly TrafficPolicyVersion: number;
};

export const UpdateTrafficPolicyInstanceRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  TTL: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0).annotate({
      expected: "a value greater than or equal to 0",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(2147483647).annotate({
      expected: "a value less than or equal to 2147483647",
    }),
  ),
  TrafficPolicyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  TrafficPolicyVersion: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(1000).annotate({
      expected: "a value less than or equal to 1000",
    }),
  ),
});

export type UpdateTrafficPolicyInstanceResponse = {
  readonly TrafficPolicyInstance: TrafficPolicyInstance;
};

export const UpdateTrafficPolicyInstanceResponse = Schema.Struct({
  TrafficPolicyInstance: TrafficPolicyInstance,
});

export type ConflictingTypes = { readonly message?: string };

export const ConflictingTypes = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

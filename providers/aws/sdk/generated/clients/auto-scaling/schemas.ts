// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws/rest-xml-codecs";
import { Schema } from "effect";

export type TrafficSourceIdentifier = {
  readonly Identifier: string;
  readonly Type?: string;
};

export const TrafficSourceIdentifier = Schema.Struct({
  Identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(511).annotate({
        expected: "a string with at most 511 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Type: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(511).annotate({
          expected: "a string with at most 511 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "TrafficSourceIdentifier" });

export type FailedScheduledUpdateGroupActionRequest = {
  readonly ScheduledActionName: string;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
};

export const FailedScheduledUpdateGroupActionRequest = Schema.Struct({
  ScheduledActionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ErrorCode: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  ErrorMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
}).annotate({ identifier: "FailedScheduledUpdateGroupActionRequest" });

export type ScheduledUpdateGroupActionRequest = {
  readonly ScheduledActionName: string;
  readonly StartTime?: string;
  readonly EndTime?: string;
  readonly Recurrence?: string;
  readonly MinSize?: number;
  readonly MaxSize?: number;
  readonly DesiredCapacity?: number;
  readonly TimeZone?: string;
};

export const ScheduledUpdateGroupActionRequest = Schema.Struct({
  ScheduledActionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  StartTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  EndTime: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  Recurrence: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  MinSize: Schema.optionalKey(Schema.Finite),
  MaxSize: Schema.optionalKey(Schema.Finite),
  DesiredCapacity: Schema.optionalKey(Schema.Finite),
  TimeZone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "ScheduledUpdateGroupActionRequest" });

export type LaunchTemplateSpecification = {
  readonly LaunchTemplateId?: string;
  readonly LaunchTemplateName?: string;
  readonly Version?: string;
};

export const LaunchTemplateSpecification = awsXmlStruct(
  Schema.Struct({
    LaunchTemplateId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    LaunchTemplateName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\(\\)\\.\\-/_]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z0-9\\(\\)\\.\\-/_]+$",
          }),
        ),
    ),
    Version: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }).annotate({ identifier: "LaunchTemplateSpecification" }),
);

export type VCpuCountRequest = { readonly Min: number; readonly Max?: number };

export const VCpuCountRequest = Schema.Struct({
  Min: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0).annotate({
      expected: "a value greater than or equal to 0",
    }),
  ),
  Max: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ),
}).annotate({ identifier: "VCpuCountRequest" });

export type MemoryMiBRequest = { readonly Min: number; readonly Max?: number };

export const MemoryMiBRequest = Schema.Struct({
  Min: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0).annotate({
      expected: "a value greater than or equal to 0",
    }),
  ),
  Max: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ),
}).annotate({ identifier: "MemoryMiBRequest" });

export type CpuManufacturer = "intel" | "amd" | "amazon-web-services" | "apple";

export const CpuManufacturer = Schema.Literals([
  "intel",
  "amd",
  "amazon-web-services",
  "apple",
]).annotate({ identifier: "CpuManufacturer" });

export type MemoryGiBPerVCpuRequest = {
  readonly Min?: number;
  readonly Max?: number;
};

export const MemoryGiBPerVCpuRequest = awsXmlStruct(
  Schema.Struct({
    Min: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
    ),
    Max: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
    ),
  }).annotate({ identifier: "MemoryGiBPerVCpuRequest" }),
);

export type InstanceGeneration = "current" | "previous";

export const InstanceGeneration = Schema.Literals([
  "current",
  "previous",
]).annotate({ identifier: "InstanceGeneration" });

export type BareMetal = "included" | "excluded" | "required";

export const BareMetal = Schema.Literals([
  "included",
  "excluded",
  "required",
]).annotate({ identifier: "BareMetal" });

export type BurstablePerformance = "included" | "excluded" | "required";

export const BurstablePerformance = Schema.Literals([
  "included",
  "excluded",
  "required",
]).annotate({ identifier: "BurstablePerformance" });

export type NetworkInterfaceCountRequest = {
  readonly Min?: number;
  readonly Max?: number;
};

export const NetworkInterfaceCountRequest = awsXmlStruct(
  Schema.Struct({
    Min: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Max: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "NetworkInterfaceCountRequest" }),
);

export type LocalStorage = "included" | "excluded" | "required";

export const LocalStorage = Schema.Literals([
  "included",
  "excluded",
  "required",
]).annotate({ identifier: "LocalStorage" });

export type LocalStorageType = "hdd" | "ssd";

export const LocalStorageType = Schema.Literals(["hdd", "ssd"]).annotate({
  identifier: "LocalStorageType",
});

export type TotalLocalStorageGBRequest = {
  readonly Min?: number;
  readonly Max?: number;
};

export const TotalLocalStorageGBRequest = awsXmlStruct(
  Schema.Struct({
    Min: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
    ),
    Max: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
    ),
  }).annotate({ identifier: "TotalLocalStorageGBRequest" }),
);

export type BaselineEbsBandwidthMbpsRequest = {
  readonly Min?: number;
  readonly Max?: number;
};

export const BaselineEbsBandwidthMbpsRequest = awsXmlStruct(
  Schema.Struct({
    Min: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Max: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "BaselineEbsBandwidthMbpsRequest" }),
);

export type AcceleratorType = "gpu" | "fpga" | "inference";

export const AcceleratorType = Schema.Literals([
  "gpu",
  "fpga",
  "inference",
]).annotate({ identifier: "AcceleratorType" });

export type AcceleratorCountRequest = {
  readonly Min?: number;
  readonly Max?: number;
};

export const AcceleratorCountRequest = awsXmlStruct(
  Schema.Struct({
    Min: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Max: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "AcceleratorCountRequest" }),
);

export type AcceleratorManufacturer =
  | "nvidia"
  | "amd"
  | "amazon-web-services"
  | "xilinx";

export const AcceleratorManufacturer = Schema.Literals([
  "nvidia",
  "amd",
  "amazon-web-services",
  "xilinx",
]).annotate({ identifier: "AcceleratorManufacturer" });

export type AcceleratorName =
  | "a100"
  | "v100"
  | "k80"
  | "t4"
  | "m60"
  | "radeon-pro-v520"
  | "vu9p";

export const AcceleratorName = Schema.Literals([
  "a100",
  "v100",
  "k80",
  "t4",
  "m60",
  "radeon-pro-v520",
  "vu9p",
]).annotate({ identifier: "AcceleratorName" });

export type AcceleratorTotalMemoryMiBRequest = {
  readonly Min?: number;
  readonly Max?: number;
};

export const AcceleratorTotalMemoryMiBRequest = awsXmlStruct(
  Schema.Struct({
    Min: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Max: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "AcceleratorTotalMemoryMiBRequest" }),
);

export type NetworkBandwidthGbpsRequest = {
  readonly Min?: number;
  readonly Max?: number;
};

export const NetworkBandwidthGbpsRequest = awsXmlStruct(
  Schema.Struct({
    Min: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
    ),
    Max: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
    ),
  }).annotate({ identifier: "NetworkBandwidthGbpsRequest" }),
);

export type PerformanceFactorReferenceRequest = {
  readonly InstanceFamily?: string;
};

export const PerformanceFactorReferenceRequest = awsXmlStruct(
  Schema.Struct({ InstanceFamily: Schema.optionalKey(Schema.String) }).annotate(
    { identifier: "PerformanceFactorReferenceRequest" },
  ),
);

export type CpuPerformanceFactorRequest = {
  readonly References?: globalThis.ReadonlyArray<PerformanceFactorReferenceRequest>;
};

export const CpuPerformanceFactorRequest = awsXmlStruct(
  Schema.Struct({
    References: Schema.optionalKey(
      awsXmlList(Schema.Array(PerformanceFactorReferenceRequest), "item", true),
    ),
  }).annotate({ identifier: "CpuPerformanceFactorRequest" }),
  {
    References: "Reference",
  },
);

export type BaselinePerformanceFactorsRequest = {
  readonly Cpu?: CpuPerformanceFactorRequest;
};

export const BaselinePerformanceFactorsRequest = awsXmlStruct(
  Schema.Struct({
    Cpu: Schema.optionalKey(CpuPerformanceFactorRequest),
  }).annotate({ identifier: "BaselinePerformanceFactorsRequest" }),
);

export type InstanceRequirements = {
  readonly VCpuCount: VCpuCountRequest;
  readonly MemoryMiB: MemoryMiBRequest;
  readonly CpuManufacturers?: globalThis.ReadonlyArray<CpuManufacturer>;
  readonly MemoryGiBPerVCpu?: MemoryGiBPerVCpuRequest;
  readonly ExcludedInstanceTypes?: globalThis.ReadonlyArray<string>;
  readonly InstanceGenerations?: globalThis.ReadonlyArray<InstanceGeneration>;
  readonly SpotMaxPricePercentageOverLowestPrice?: number;
  readonly MaxSpotPriceAsPercentageOfOptimalOnDemandPrice?: number;
  readonly OnDemandMaxPricePercentageOverLowestPrice?: number;
  readonly BareMetal?: BareMetal;
  readonly BurstablePerformance?: BurstablePerformance;
  readonly RequireHibernateSupport?: boolean;
  readonly NetworkInterfaceCount?: NetworkInterfaceCountRequest;
  readonly LocalStorage?: LocalStorage;
  readonly LocalStorageTypes?: globalThis.ReadonlyArray<LocalStorageType>;
  readonly TotalLocalStorageGB?: TotalLocalStorageGBRequest;
  readonly BaselineEbsBandwidthMbps?: BaselineEbsBandwidthMbpsRequest;
  readonly AcceleratorTypes?: globalThis.ReadonlyArray<AcceleratorType>;
  readonly AcceleratorCount?: AcceleratorCountRequest;
  readonly AcceleratorManufacturers?: globalThis.ReadonlyArray<AcceleratorManufacturer>;
  readonly AcceleratorNames?: globalThis.ReadonlyArray<AcceleratorName>;
  readonly AcceleratorTotalMemoryMiB?: AcceleratorTotalMemoryMiBRequest;
  readonly NetworkBandwidthGbps?: NetworkBandwidthGbpsRequest;
  readonly AllowedInstanceTypes?: globalThis.ReadonlyArray<string>;
  readonly BaselinePerformanceFactors?: BaselinePerformanceFactorsRequest;
};

export const InstanceRequirements = Schema.Struct({
  VCpuCount: VCpuCountRequest,
  MemoryMiB: MemoryMiBRequest,
  CpuManufacturers: Schema.optionalKey(
    awsXmlList(Schema.Array(CpuManufacturer), "member", true),
  ),
  MemoryGiBPerVCpu: Schema.optionalKey(MemoryGiBPerVCpuRequest),
  ExcludedInstanceTypes: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(30).annotate({
              expected: "a string with at most 30 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp("^[a-zA-Z0-9\\.\\*\\-]+$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[a-zA-Z0-9\\.\\*\\-]+$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(400).annotate({
            expected: "a value with a length of at most 400",
          }),
        ),
      "member",
      true,
    ),
  ),
  InstanceGenerations: Schema.optionalKey(
    awsXmlList(Schema.Array(InstanceGeneration), "member", true),
  ),
  SpotMaxPricePercentageOverLowestPrice: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ),
  MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ),
  OnDemandMaxPricePercentageOverLowestPrice: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ),
  BareMetal: Schema.optionalKey(BareMetal),
  BurstablePerformance: Schema.optionalKey(BurstablePerformance),
  RequireHibernateSupport: Schema.optionalKey(Schema.Boolean),
  NetworkInterfaceCount: Schema.optionalKey(NetworkInterfaceCountRequest),
  LocalStorage: Schema.optionalKey(LocalStorage),
  LocalStorageTypes: Schema.optionalKey(
    awsXmlList(Schema.Array(LocalStorageType), "member", true),
  ),
  TotalLocalStorageGB: Schema.optionalKey(TotalLocalStorageGBRequest),
  BaselineEbsBandwidthMbps: Schema.optionalKey(BaselineEbsBandwidthMbpsRequest),
  AcceleratorTypes: Schema.optionalKey(
    awsXmlList(Schema.Array(AcceleratorType), "member", true),
  ),
  AcceleratorCount: Schema.optionalKey(AcceleratorCountRequest),
  AcceleratorManufacturers: Schema.optionalKey(
    awsXmlList(Schema.Array(AcceleratorManufacturer), "member", true),
  ),
  AcceleratorNames: Schema.optionalKey(
    awsXmlList(Schema.Array(AcceleratorName), "member", true),
  ),
  AcceleratorTotalMemoryMiB: Schema.optionalKey(
    AcceleratorTotalMemoryMiBRequest,
  ),
  NetworkBandwidthGbps: Schema.optionalKey(NetworkBandwidthGbpsRequest),
  AllowedInstanceTypes: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(30).annotate({
              expected: "a string with at most 30 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp("^[a-zA-Z0-9\\.\\*\\-]+$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[a-zA-Z0-9\\.\\*\\-]+$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(400).annotate({
            expected: "a value with a length of at most 400",
          }),
        ),
      "member",
      true,
    ),
  ),
  BaselinePerformanceFactors: Schema.optionalKey(
    BaselinePerformanceFactorsRequest,
  ),
}).annotate({ identifier: "InstanceRequirements" });

export type LaunchTemplateOverrides = {
  readonly InstanceType?: string;
  readonly WeightedCapacity?: string;
  readonly LaunchTemplateSpecification?: LaunchTemplateSpecification;
  readonly InstanceRequirements?: InstanceRequirements;
  readonly ImageId?: string;
};

export const LaunchTemplateOverrides = awsXmlStruct(
  Schema.Struct({
    InstanceType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    WeightedCapacity: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    LaunchTemplateSpecification: Schema.optionalKey(
      LaunchTemplateSpecification,
    ),
    InstanceRequirements: Schema.optionalKey(InstanceRequirements),
    ImageId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^ami-[a-z0-9]{1,17}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^ami-[a-z0-9]{1,17}$",
          }),
        ),
    ),
  }).annotate({ identifier: "LaunchTemplateOverrides" }),
);

export type LaunchTemplate = {
  readonly LaunchTemplateSpecification?: LaunchTemplateSpecification;
  readonly Overrides?: globalThis.ReadonlyArray<LaunchTemplateOverrides>;
};

export const LaunchTemplate = awsXmlStruct(
  Schema.Struct({
    LaunchTemplateSpecification: Schema.optionalKey(
      LaunchTemplateSpecification,
    ),
    Overrides: Schema.optionalKey(
      awsXmlList(Schema.Array(LaunchTemplateOverrides), "member", true),
    ),
  }).annotate({ identifier: "LaunchTemplate" }),
);

export type TargetCapacityType =
  | "on-demand-capacity-reservation"
  | "capacity-block"
  | "interruptible-capacity-reservation"
  | "on-demand";

export const TargetCapacityType = Schema.Literals([
  "on-demand-capacity-reservation",
  "capacity-block",
  "interruptible-capacity-reservation",
  "on-demand",
]).annotate({ identifier: "TargetCapacityType" });

export type DistributionSegment = {
  readonly TargetCapacityTypes?: globalThis.ReadonlyArray<TargetCapacityType>;
};

export const DistributionSegment = awsXmlStruct(
  Schema.Struct({
    TargetCapacityTypes: Schema.optionalKey(
      awsXmlList(Schema.Array(TargetCapacityType), "member", true),
    ),
  }).annotate({ identifier: "DistributionSegment" }),
);

export type InstancesDistribution = {
  readonly OnDemandAllocationStrategy?: string;
  readonly OnDemandBaseCapacity?: number;
  readonly OnDemandPercentageAboveBaseCapacity?: number;
  readonly SpotAllocationStrategy?: string;
  readonly SpotInstancePools?: number;
  readonly SpotMaxPrice?: string;
  readonly DistributionSegments?: globalThis.ReadonlyArray<DistributionSegment>;
};

export const InstancesDistribution = awsXmlStruct(
  Schema.Struct({
    OnDemandAllocationStrategy: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
    OnDemandBaseCapacity: Schema.optionalKey(Schema.Finite),
    OnDemandPercentageAboveBaseCapacity: Schema.optionalKey(Schema.Finite),
    SpotAllocationStrategy: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
    SpotInstancePools: Schema.optionalKey(Schema.Finite),
    SpotMaxPrice: Schema.optionalKey(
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
    DistributionSegments: Schema.optionalKey(
      awsXmlList(Schema.Array(DistributionSegment), "member", true),
    ),
  }).annotate({ identifier: "InstancesDistribution" }),
);

export type MixedInstancesPolicy = {
  readonly LaunchTemplate?: LaunchTemplate;
  readonly InstancesDistribution?: InstancesDistribution;
};

export const MixedInstancesPolicy = awsXmlStruct(
  Schema.Struct({
    LaunchTemplate: Schema.optionalKey(LaunchTemplate),
    InstancesDistribution: Schema.optionalKey(InstancesDistribution),
  }).annotate({ identifier: "MixedInstancesPolicy" }),
);

export type LifecycleHookSpecification = {
  readonly LifecycleHookName: string;
  readonly LifecycleTransition: string;
  readonly NotificationMetadata?: string;
  readonly HeartbeatTimeout?: number;
  readonly DefaultResult?: string;
  readonly NotificationTargetARN?: string;
  readonly RoleARN?: string;
};

export const LifecycleHookSpecification = Schema.Struct({
  LifecycleHookName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
      }),
    ),
  LifecycleTransition: Schema.String,
  NotificationMetadata: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4000).annotate({
          expected: "a string with at most 4000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u007e]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007e]+$",
        }),
      ),
  ),
  HeartbeatTimeout: Schema.optionalKey(Schema.Finite),
  DefaultResult: Schema.optionalKey(Schema.String),
  NotificationTargetARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  RoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "LifecycleHookSpecification" });

export type DeletionProtection =
  | "none"
  | "prevent-force-deletion"
  | "prevent-all-deletion";

export const DeletionProtection = Schema.Literals([
  "none",
  "prevent-force-deletion",
  "prevent-all-deletion",
]).annotate({ identifier: "DeletionProtection" });

export type Tag = {
  readonly ResourceId?: string;
  readonly ResourceType?: string;
  readonly Key: string;
  readonly Value?: string;
  readonly PropagateAtLaunch?: boolean;
};

export const Tag = Schema.Struct({
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
  ResourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  PropagateAtLaunch: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Tag" });

export type InstanceMaintenancePolicy = {
  readonly MinHealthyPercentage?: number;
  readonly MaxHealthyPercentage?: number;
};

export const InstanceMaintenancePolicy = awsXmlStruct(
  Schema.Struct({
    MinHealthyPercentage: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    MaxHealthyPercentage: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
  }).annotate({ identifier: "InstanceMaintenancePolicy" }),
);

export type CapacityDistributionStrategy =
  | "balanced-only"
  | "balanced-best-effort"
  | "reservations-then-balanced";

export const CapacityDistributionStrategy = Schema.Literals([
  "balanced-only",
  "balanced-best-effort",
  "reservations-then-balanced",
]).annotate({ identifier: "CapacityDistributionStrategy" });

export type AvailabilityZoneDistribution = {
  readonly CapacityDistributionStrategy?: CapacityDistributionStrategy;
};

export const AvailabilityZoneDistribution = awsXmlStruct(
  Schema.Struct({
    CapacityDistributionStrategy: Schema.optionalKey(
      CapacityDistributionStrategy,
    ),
  }).annotate({ identifier: "AvailabilityZoneDistribution" }),
);

export type ImpairedZoneHealthCheckBehavior =
  | "ReplaceUnhealthy"
  | "IgnoreUnhealthy";

export const ImpairedZoneHealthCheckBehavior = Schema.Literals([
  "ReplaceUnhealthy",
  "IgnoreUnhealthy",
]).annotate({ identifier: "ImpairedZoneHealthCheckBehavior" });

export type AvailabilityZoneImpairmentPolicy = {
  readonly ZonalShiftEnabled?: boolean;
  readonly ImpairedZoneHealthCheckBehavior?: ImpairedZoneHealthCheckBehavior;
};

export const AvailabilityZoneImpairmentPolicy = awsXmlStruct(
  Schema.Struct({
    ZonalShiftEnabled: Schema.optionalKey(Schema.Boolean),
    ImpairedZoneHealthCheckBehavior: Schema.optionalKey(
      ImpairedZoneHealthCheckBehavior,
    ),
  }).annotate({ identifier: "AvailabilityZoneImpairmentPolicy" }),
);

export type CapacityReservationPreference =
  | "capacity-reservations-only"
  | "capacity-reservations-first"
  | "none"
  | "default";

export const CapacityReservationPreference = Schema.Literals([
  "capacity-reservations-only",
  "capacity-reservations-first",
  "none",
  "default",
]).annotate({ identifier: "CapacityReservationPreference" });

export type CapacityReservationTarget = {
  readonly CapacityReservationIds?: globalThis.ReadonlyArray<string>;
  readonly CapacityReservationResourceGroupArns?: globalThis.ReadonlyArray<string>;
};

export const CapacityReservationTarget = awsXmlStruct(
  Schema.Struct({
    CapacityReservationIds: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(255).annotate({
                expected: "a string with at most 255 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
              ).annotate({
                expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
    CapacityReservationResourceGroupArns: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(1600).annotate({
                expected: "a string with at most 1600 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "CapacityReservationTarget" }),
);

export type CapacityReservationSpecification = {
  readonly CapacityReservationPreference?: CapacityReservationPreference;
  readonly CapacityReservationTarget?: CapacityReservationTarget;
};

export const CapacityReservationSpecification = awsXmlStruct(
  Schema.Struct({
    CapacityReservationPreference: Schema.optionalKey(
      CapacityReservationPreference,
    ),
    CapacityReservationTarget: Schema.optionalKey(CapacityReservationTarget),
  }).annotate({ identifier: "CapacityReservationSpecification" }),
);

export type RetentionAction = "retain" | "terminate";

export const RetentionAction = Schema.Literals([
  "retain",
  "terminate",
]).annotate({ identifier: "RetentionAction" });

export type RetentionTriggers = {
  readonly TerminateHookAbandon?: RetentionAction;
};

export const RetentionTriggers = awsXmlStruct(
  Schema.Struct({
    TerminateHookAbandon: Schema.optionalKey(RetentionAction),
  }).annotate({ identifier: "RetentionTriggers" }),
);

export type InstanceLifecyclePolicy = {
  readonly RetentionTriggers?: RetentionTriggers;
};

export const InstanceLifecyclePolicy = awsXmlStruct(
  Schema.Struct({
    RetentionTriggers: Schema.optionalKey(RetentionTriggers),
  }).annotate({ identifier: "InstanceLifecyclePolicy" }),
);

export type Operator = { readonly Principal: string };

export const Operator = Schema.Struct({
  Principal: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
}).annotate({ identifier: "Operator" });

export type Ebs = {
  readonly SnapshotId?: string;
  readonly VolumeSize?: number;
  readonly VolumeType?: string;
  readonly DeleteOnTermination?: boolean;
  readonly Iops?: number;
  readonly Encrypted?: boolean;
  readonly Throughput?: number;
};

export const Ebs = awsXmlStruct(
  Schema.Struct({
    SnapshotId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    VolumeSize: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(16384).annotate({
          expected: "a value less than or equal to 16384",
        }),
      ),
    ),
    VolumeType: Schema.optionalKey(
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
    DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
    Iops: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(100).annotate({
          expected: "a value greater than or equal to 100",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(20000).annotate({
          expected: "a value less than or equal to 20000",
        }),
      ),
    ),
    Encrypted: Schema.optionalKey(Schema.Boolean),
    Throughput: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(125).annotate({
          expected: "a value greater than or equal to 125",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }).annotate({ identifier: "Ebs" }),
);

export type BlockDeviceMapping = {
  readonly VirtualName?: string;
  readonly DeviceName: string;
  readonly Ebs?: Ebs;
  readonly NoDevice?: boolean;
};

export const BlockDeviceMapping = Schema.Struct({
  VirtualName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  DeviceName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Ebs: Schema.optionalKey(Ebs),
  NoDevice: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "BlockDeviceMapping" });

export type InstanceMonitoring = { readonly Enabled?: boolean };

export const InstanceMonitoring = awsXmlStruct(
  Schema.Struct({ Enabled: Schema.optionalKey(Schema.Boolean) }).annotate({
    identifier: "InstanceMonitoring",
  }),
);

export type InstanceMetadataHttpTokensState = "optional" | "required";

export const InstanceMetadataHttpTokensState = Schema.Literals([
  "optional",
  "required",
]).annotate({ identifier: "InstanceMetadataHttpTokensState" });

export type InstanceMetadataEndpointState = "disabled" | "enabled";

export const InstanceMetadataEndpointState = Schema.Literals([
  "disabled",
  "enabled",
]).annotate({ identifier: "InstanceMetadataEndpointState" });

export type InstanceMetadataOptions = {
  readonly HttpTokens?: InstanceMetadataHttpTokensState;
  readonly HttpPutResponseHopLimit?: number;
  readonly HttpEndpoint?: InstanceMetadataEndpointState;
};

export const InstanceMetadataOptions = awsXmlStruct(
  Schema.Struct({
    HttpTokens: Schema.optionalKey(InstanceMetadataHttpTokensState),
    HttpPutResponseHopLimit: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(64).annotate({
          expected: "a value less than or equal to 64",
        }),
      ),
    ),
    HttpEndpoint: Schema.optionalKey(InstanceMetadataEndpointState),
  }).annotate({ identifier: "InstanceMetadataOptions" }),
);

export type AccountSetting = {
  readonly Name?: string;
  readonly Value?: string;
  readonly EnforcementType?: string;
  readonly EnforcementDate?: string;
  readonly DefaultValue?: string;
  readonly EnforcedValue?: string;
};

export const AccountSetting = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
          }),
        ),
    ),
    Value: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
          }),
        ),
    ),
    EnforcementType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
          }),
        ),
    ),
    EnforcementDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    DefaultValue: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
          }),
        ),
    ),
    EnforcedValue: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
          }),
        ),
    ),
  }).annotate({ identifier: "AccountSetting" }),
);

export type AdjustmentType = { readonly AdjustmentType?: string };

export const AdjustmentType = awsXmlStruct(
  Schema.Struct({
    AdjustmentType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }).annotate({ identifier: "AdjustmentType" }),
);

export type Filter = {
  readonly Name?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const Filter = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
    Values: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
        ),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type LifecycleState =
  | "Pending"
  | "Pending:Wait"
  | "Pending:Proceed"
  | "Quarantined"
  | "InService"
  | "Terminating"
  | "Terminating:Wait"
  | "Terminating:Proceed"
  | "Terminating:Retained"
  | "Terminated"
  | "Detaching"
  | "Detached"
  | "EnteringStandby"
  | "Standby"
  | "ReplacingRootVolume"
  | "ReplacingRootVolume:Wait"
  | "ReplacingRootVolume:Proceed"
  | "RootVolumeReplaced"
  | "Warmed:Pending"
  | "Warmed:Pending:Wait"
  | "Warmed:Pending:Proceed"
  | "Warmed:Pending:Retained"
  | "Warmed:Terminating"
  | "Warmed:Terminating:Wait"
  | "Warmed:Terminating:Proceed"
  | "Warmed:Terminating:Retained"
  | "Warmed:Terminated"
  | "Warmed:Stopped"
  | "Warmed:Running"
  | "Warmed:Hibernated";

export const LifecycleState = Schema.Literals([
  "Pending",
  "Pending:Wait",
  "Pending:Proceed",
  "Quarantined",
  "InService",
  "Terminating",
  "Terminating:Wait",
  "Terminating:Proceed",
  "Terminating:Retained",
  "Terminated",
  "Detaching",
  "Detached",
  "EnteringStandby",
  "Standby",
  "ReplacingRootVolume",
  "ReplacingRootVolume:Wait",
  "ReplacingRootVolume:Proceed",
  "RootVolumeReplaced",
  "Warmed:Pending",
  "Warmed:Pending:Wait",
  "Warmed:Pending:Proceed",
  "Warmed:Pending:Retained",
  "Warmed:Terminating",
  "Warmed:Terminating:Wait",
  "Warmed:Terminating:Proceed",
  "Warmed:Terminating:Retained",
  "Warmed:Terminated",
  "Warmed:Stopped",
  "Warmed:Running",
  "Warmed:Hibernated",
]).annotate({ identifier: "LifecycleState" });

export type Instance = {
  readonly InstanceId: string;
  readonly InstanceType?: string;
  readonly AvailabilityZone: string;
  readonly AvailabilityZoneId?: string;
  readonly LifecycleState: LifecycleState;
  readonly HealthStatus: string;
  readonly LaunchConfigurationName?: string;
  readonly LaunchTemplate?: LaunchTemplateSpecification;
  readonly ImageId?: string;
  readonly ProtectedFromScaleIn: boolean;
  readonly WeightedCapacity?: string;
};

export const Instance = Schema.Struct({
  InstanceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(19).annotate({
        expected: "a string with at most 19 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  InstanceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  AvailabilityZone: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  AvailabilityZoneId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  LifecycleState: LifecycleState,
  HealthStatus: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  LaunchConfigurationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
  ImageId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  ProtectedFromScaleIn: Schema.Boolean,
  WeightedCapacity: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "Instance" });

export type SuspendedProcess = {
  readonly ProcessName?: string;
  readonly SuspensionReason?: string;
};

export const SuspendedProcess = awsXmlStruct(
  Schema.Struct({
    ProcessName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    SuspensionReason: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }).annotate({ identifier: "SuspendedProcess" }),
);

export type EnabledMetric = {
  readonly Metric?: string;
  readonly Granularity?: string;
};

export const EnabledMetric = awsXmlStruct(
  Schema.Struct({
    Metric: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    Granularity: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }).annotate({ identifier: "EnabledMetric" }),
);

export type TagDescription = {
  readonly ResourceId?: string;
  readonly ResourceType?: string;
  readonly Key?: string;
  readonly Value?: string;
  readonly PropagateAtLaunch?: boolean;
};

export const TagDescription = awsXmlStruct(
  Schema.Struct({
    ResourceId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
    ResourceType: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    Value: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    PropagateAtLaunch: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "TagDescription" }),
);

export type WarmPoolState = "Stopped" | "Running" | "Hibernated";

export const WarmPoolState = Schema.Literals([
  "Stopped",
  "Running",
  "Hibernated",
]).annotate({ identifier: "WarmPoolState" });

export type WarmPoolStatus = "PendingDelete";

export const WarmPoolStatus = Schema.Literal("PendingDelete").annotate({
  identifier: "WarmPoolStatus",
});

export type InstanceReusePolicy = { readonly ReuseOnScaleIn?: boolean };

export const InstanceReusePolicy = awsXmlStruct(
  Schema.Struct({
    ReuseOnScaleIn: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "InstanceReusePolicy" }),
);

export type WarmPoolConfiguration = {
  readonly MaxGroupPreparedCapacity?: number;
  readonly MinSize?: number;
  readonly PoolState?: WarmPoolState;
  readonly Status?: WarmPoolStatus;
  readonly InstanceReusePolicy?: InstanceReusePolicy;
};

export const WarmPoolConfiguration = awsXmlStruct(
  Schema.Struct({
    MaxGroupPreparedCapacity: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ),
    ),
    MinSize: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PoolState: Schema.optionalKey(WarmPoolState),
    Status: Schema.optionalKey(WarmPoolStatus),
    InstanceReusePolicy: Schema.optionalKey(InstanceReusePolicy),
  }).annotate({ identifier: "WarmPoolConfiguration" }),
);

export type AutoScalingGroup = {
  readonly AutoScalingGroupName: string;
  readonly AutoScalingGroupARN?: string;
  readonly LaunchConfigurationName?: string;
  readonly LaunchTemplate?: LaunchTemplateSpecification;
  readonly MixedInstancesPolicy?: MixedInstancesPolicy;
  readonly MinSize: number;
  readonly MaxSize: number;
  readonly DesiredCapacity: number;
  readonly PredictedCapacity?: number;
  readonly DefaultCooldown: number;
  readonly AvailabilityZones: globalThis.ReadonlyArray<string>;
  readonly AvailabilityZoneIds?: globalThis.ReadonlyArray<string>;
  readonly LoadBalancerNames?: globalThis.ReadonlyArray<string>;
  readonly TargetGroupARNs?: globalThis.ReadonlyArray<string>;
  readonly HealthCheckType: string;
  readonly HealthCheckGracePeriod?: number;
  readonly Instances?: globalThis.ReadonlyArray<Instance>;
  readonly CreatedTime: string;
  readonly SuspendedProcesses?: globalThis.ReadonlyArray<SuspendedProcess>;
  readonly PlacementGroup?: string;
  readonly VPCZoneIdentifier?: string;
  readonly EnabledMetrics?: globalThis.ReadonlyArray<EnabledMetric>;
  readonly Status?: string;
  readonly Tags?: globalThis.ReadonlyArray<TagDescription>;
  readonly TerminationPolicies?: globalThis.ReadonlyArray<string>;
  readonly NewInstancesProtectedFromScaleIn?: boolean;
  readonly ServiceLinkedRoleARN?: string;
  readonly MaxInstanceLifetime?: number;
  readonly CapacityRebalance?: boolean;
  readonly WarmPoolConfiguration?: WarmPoolConfiguration;
  readonly WarmPoolSize?: number;
  readonly Context?: string;
  readonly DesiredCapacityType?: string;
  readonly DefaultInstanceWarmup?: number;
  readonly TrafficSources?: globalThis.ReadonlyArray<TrafficSourceIdentifier>;
  readonly InstanceMaintenancePolicy?: InstanceMaintenancePolicy;
  readonly DeletionProtection?: DeletionProtection;
  readonly AvailabilityZoneDistribution?: AvailabilityZoneDistribution;
  readonly AvailabilityZoneImpairmentPolicy?: AvailabilityZoneImpairmentPolicy;
  readonly CapacityReservationSpecification?: CapacityReservationSpecification;
  readonly InstanceLifecyclePolicy?: InstanceLifecyclePolicy;
  readonly Operator?: Operator;
};

export const AutoScalingGroup = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  AutoScalingGroupARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  LaunchConfigurationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
  MixedInstancesPolicy: Schema.optionalKey(MixedInstancesPolicy),
  MinSize: Schema.Finite,
  MaxSize: Schema.Finite,
  DesiredCapacity: Schema.Finite,
  PredictedCapacity: Schema.optionalKey(Schema.Finite),
  DefaultCooldown: Schema.Finite,
  AvailabilityZones: awsXmlList(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    "member",
    true,
  ),
  AvailabilityZoneIds: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  LoadBalancerNames: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  TargetGroupARNs: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(511).annotate({
              expected: "a string with at most 511 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  HealthCheckType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  HealthCheckGracePeriod: Schema.optionalKey(Schema.Finite),
  Instances: Schema.optionalKey(
    awsXmlList(Schema.Array(Instance), "member", true),
  ),
  CreatedTime: Schema.String.annotate({ format: "date-time" }),
  SuspendedProcesses: Schema.optionalKey(
    awsXmlList(Schema.Array(SuspendedProcess), "member", true),
  ),
  PlacementGroup: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  VPCZoneIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  EnabledMetrics: Schema.optionalKey(
    awsXmlList(Schema.Array(EnabledMetric), "member", true),
  ),
  Status: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    awsXmlList(Schema.Array(TagDescription), "member", true),
  ),
  TerminationPolicies: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  NewInstancesProtectedFromScaleIn: Schema.optionalKey(Schema.Boolean),
  ServiceLinkedRoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  MaxInstanceLifetime: Schema.optionalKey(Schema.Finite),
  CapacityRebalance: Schema.optionalKey(Schema.Boolean),
  WarmPoolConfiguration: Schema.optionalKey(WarmPoolConfiguration),
  WarmPoolSize: Schema.optionalKey(Schema.Finite),
  Context: Schema.optionalKey(Schema.String),
  DesiredCapacityType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  DefaultInstanceWarmup: Schema.optionalKey(Schema.Finite),
  TrafficSources: Schema.optionalKey(
    awsXmlList(Schema.Array(TrafficSourceIdentifier), "member", true),
  ),
  InstanceMaintenancePolicy: Schema.optionalKey(InstanceMaintenancePolicy),
  DeletionProtection: Schema.optionalKey(DeletionProtection),
  AvailabilityZoneDistribution: Schema.optionalKey(
    AvailabilityZoneDistribution,
  ),
  AvailabilityZoneImpairmentPolicy: Schema.optionalKey(
    AvailabilityZoneImpairmentPolicy,
  ),
  CapacityReservationSpecification: Schema.optionalKey(
    CapacityReservationSpecification,
  ),
  InstanceLifecyclePolicy: Schema.optionalKey(InstanceLifecyclePolicy),
  Operator: Schema.optionalKey(Operator),
}).annotate({ identifier: "AutoScalingGroup" });

export type AutoScalingInstanceDetails = {
  readonly InstanceId: string;
  readonly InstanceType?: string;
  readonly AutoScalingGroupName: string;
  readonly AvailabilityZone: string;
  readonly AvailabilityZoneId?: string;
  readonly LifecycleState: string;
  readonly HealthStatus: string;
  readonly LaunchConfigurationName?: string;
  readonly LaunchTemplate?: LaunchTemplateSpecification;
  readonly ImageId?: string;
  readonly ProtectedFromScaleIn: boolean;
  readonly WeightedCapacity?: string;
};

export const AutoScalingInstanceDetails = Schema.Struct({
  InstanceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(19).annotate({
        expected: "a string with at most 19 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  InstanceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  AvailabilityZone: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  AvailabilityZoneId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  LifecycleState: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  HealthStatus: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  LaunchConfigurationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
  ImageId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  ProtectedFromScaleIn: Schema.Boolean,
  WeightedCapacity: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "AutoScalingInstanceDetails" });

export type InstanceRefreshStatus =
  | "Pending"
  | "InProgress"
  | "Successful"
  | "Failed"
  | "Cancelling"
  | "Cancelled"
  | "RollbackInProgress"
  | "RollbackFailed"
  | "RollbackSuccessful"
  | "Baking";

export const InstanceRefreshStatus = Schema.Literals([
  "Pending",
  "InProgress",
  "Successful",
  "Failed",
  "Cancelling",
  "Cancelled",
  "RollbackInProgress",
  "RollbackFailed",
  "RollbackSuccessful",
  "Baking",
]).annotate({ identifier: "InstanceRefreshStatus" });

export type InstanceRefreshLivePoolProgress = {
  readonly PercentageComplete?: number;
  readonly InstancesToUpdate?: number;
};

export const InstanceRefreshLivePoolProgress = awsXmlStruct(
  Schema.Struct({
    PercentageComplete: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    InstancesToUpdate: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "InstanceRefreshLivePoolProgress" }),
);

export type InstanceRefreshWarmPoolProgress = {
  readonly PercentageComplete?: number;
  readonly InstancesToUpdate?: number;
};

export const InstanceRefreshWarmPoolProgress = awsXmlStruct(
  Schema.Struct({
    PercentageComplete: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    InstancesToUpdate: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "InstanceRefreshWarmPoolProgress" }),
);

export type InstanceRefreshProgressDetails = {
  readonly LivePoolProgress?: InstanceRefreshLivePoolProgress;
  readonly WarmPoolProgress?: InstanceRefreshWarmPoolProgress;
};

export const InstanceRefreshProgressDetails = awsXmlStruct(
  Schema.Struct({
    LivePoolProgress: Schema.optionalKey(InstanceRefreshLivePoolProgress),
    WarmPoolProgress: Schema.optionalKey(InstanceRefreshWarmPoolProgress),
  }).annotate({ identifier: "InstanceRefreshProgressDetails" }),
);

export type ScaleInProtectedInstances = "Refresh" | "Ignore" | "Wait";

export const ScaleInProtectedInstances = Schema.Literals([
  "Refresh",
  "Ignore",
  "Wait",
]).annotate({ identifier: "ScaleInProtectedInstances" });

export type StandbyInstances = "Terminate" | "Ignore" | "Wait";

export const StandbyInstances = Schema.Literals([
  "Terminate",
  "Ignore",
  "Wait",
]).annotate({ identifier: "StandbyInstances" });

export type AlarmSpecification = {
  readonly Alarms?: globalThis.ReadonlyArray<string>;
};

export const AlarmSpecification = awsXmlStruct(
  Schema.Struct({
    Alarms: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(255).annotate({
                expected: "a string with at most 255 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "AlarmSpecification" }),
);

export type RefreshPreferences = {
  readonly MinHealthyPercentage?: number;
  readonly InstanceWarmup?: number;
  readonly CheckpointPercentages?: globalThis.ReadonlyArray<number>;
  readonly CheckpointDelay?: number;
  readonly SkipMatching?: boolean;
  readonly AutoRollback?: boolean;
  readonly ScaleInProtectedInstances?: ScaleInProtectedInstances;
  readonly StandbyInstances?: StandbyInstances;
  readonly AlarmSpecification?: AlarmSpecification;
  readonly MaxHealthyPercentage?: number;
  readonly BakeTime?: number;
};

export const RefreshPreferences = awsXmlStruct(
  Schema.Struct({
    MinHealthyPercentage: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    InstanceWarmup: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CheckpointPercentages: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.Finite.check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ).check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        "member",
        true,
      ),
    ),
    CheckpointDelay: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(172800).annotate({
          expected: "a value less than or equal to 172800",
        }),
      ),
    ),
    SkipMatching: Schema.optionalKey(Schema.Boolean),
    AutoRollback: Schema.optionalKey(Schema.Boolean),
    ScaleInProtectedInstances: Schema.optionalKey(ScaleInProtectedInstances),
    StandbyInstances: Schema.optionalKey(StandbyInstances),
    AlarmSpecification: Schema.optionalKey(AlarmSpecification),
    MaxHealthyPercentage: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(100).annotate({
          expected: "a value greater than or equal to 100",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
    BakeTime: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(172800).annotate({
          expected: "a value less than or equal to 172800",
        }),
      ),
    ),
  }).annotate({ identifier: "RefreshPreferences" }),
);

export type DesiredConfiguration = {
  readonly LaunchTemplate?: LaunchTemplateSpecification;
  readonly MixedInstancesPolicy?: MixedInstancesPolicy;
};

export const DesiredConfiguration = awsXmlStruct(
  Schema.Struct({
    LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
    MixedInstancesPolicy: Schema.optionalKey(MixedInstancesPolicy),
  }).annotate({ identifier: "DesiredConfiguration" }),
);

export type RollbackDetails = {
  readonly RollbackReason?: string;
  readonly RollbackStartTime?: string;
  readonly PercentageCompleteOnRollback?: number;
  readonly InstancesToUpdateOnRollback?: number;
  readonly ProgressDetailsOnRollback?: InstanceRefreshProgressDetails;
};

export const RollbackDetails = awsXmlStruct(
  Schema.Struct({
    RollbackReason: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1023).annotate({
            expected: "a string with at most 1023 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    RollbackStartTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    PercentageCompleteOnRollback: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    InstancesToUpdateOnRollback: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ProgressDetailsOnRollback: Schema.optionalKey(
      InstanceRefreshProgressDetails,
    ),
  }).annotate({ identifier: "RollbackDetails" }),
);

export type RefreshStrategy = "Rolling" | "ReplaceRootVolume";

export const RefreshStrategy = Schema.Literals([
  "Rolling",
  "ReplaceRootVolume",
]).annotate({ identifier: "RefreshStrategy" });

export type InstanceRefresh = {
  readonly InstanceRefreshId?: string;
  readonly AutoScalingGroupName?: string;
  readonly Status?: InstanceRefreshStatus;
  readonly StatusReason?: string;
  readonly StartTime?: string;
  readonly EndTime?: string;
  readonly PercentageComplete?: number;
  readonly InstancesToUpdate?: number;
  readonly ProgressDetails?: InstanceRefreshProgressDetails;
  readonly Preferences?: RefreshPreferences;
  readonly DesiredConfiguration?: DesiredConfiguration;
  readonly RollbackDetails?: RollbackDetails;
  readonly Strategy?: RefreshStrategy;
};

export const InstanceRefresh = awsXmlStruct(
  Schema.Struct({
    InstanceRefreshId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    AutoScalingGroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    Status: Schema.optionalKey(InstanceRefreshStatus),
    StatusReason: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1023).annotate({
            expected: "a string with at most 1023 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    StartTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    EndTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    PercentageComplete: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    InstancesToUpdate: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ProgressDetails: Schema.optionalKey(InstanceRefreshProgressDetails),
    Preferences: Schema.optionalKey(RefreshPreferences),
    DesiredConfiguration: Schema.optionalKey(DesiredConfiguration),
    RollbackDetails: Schema.optionalKey(RollbackDetails),
    Strategy: Schema.optionalKey(RefreshStrategy),
  }).annotate({ identifier: "InstanceRefresh" }),
);

export type LaunchConfiguration = {
  readonly LaunchConfigurationName: string;
  readonly LaunchConfigurationARN?: string;
  readonly ImageId: string;
  readonly KeyName?: string;
  readonly SecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly ClassicLinkVPCId?: string;
  readonly ClassicLinkVPCSecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly UserData?: string;
  readonly InstanceType: string;
  readonly KernelId?: string;
  readonly RamdiskId?: string;
  readonly BlockDeviceMappings?: globalThis.ReadonlyArray<BlockDeviceMapping>;
  readonly InstanceMonitoring?: InstanceMonitoring;
  readonly SpotPrice?: string;
  readonly IamInstanceProfile?: string;
  readonly CreatedTime: string;
  readonly EbsOptimized?: boolean;
  readonly AssociatePublicIpAddress?: boolean;
  readonly PlacementTenancy?: string;
  readonly MetadataOptions?: InstanceMetadataOptions;
};

export const LaunchConfiguration = Schema.Struct({
  LaunchConfigurationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  LaunchConfigurationARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  ImageId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  KeyName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  SecurityGroups: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
      ),
      "member",
      true,
    ),
  ),
  ClassicLinkVPCId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  ClassicLinkVPCSecurityGroups: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  UserData: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21847).annotate({
          expected: "a string with at most 21847 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  InstanceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  KernelId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  RamdiskId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  BlockDeviceMappings: Schema.optionalKey(
    awsXmlList(Schema.Array(BlockDeviceMapping), "member", true),
  ),
  InstanceMonitoring: Schema.optionalKey(InstanceMonitoring),
  SpotPrice: Schema.optionalKey(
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
  IamInstanceProfile: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  CreatedTime: Schema.String.annotate({ format: "date-time" }),
  EbsOptimized: Schema.optionalKey(Schema.Boolean),
  AssociatePublicIpAddress: Schema.optionalKey(Schema.Boolean),
  PlacementTenancy: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  MetadataOptions: Schema.optionalKey(InstanceMetadataOptions),
}).annotate({ identifier: "LaunchConfiguration" });

export type LifecycleHook = {
  readonly LifecycleHookName?: string;
  readonly AutoScalingGroupName?: string;
  readonly LifecycleTransition?: string;
  readonly NotificationTargetARN?: string;
  readonly RoleARN?: string;
  readonly NotificationMetadata?: string;
  readonly HeartbeatTimeout?: number;
  readonly GlobalTimeout?: number;
  readonly DefaultResult?: string;
};

export const LifecycleHook = awsXmlStruct(
  Schema.Struct({
    LifecycleHookName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
          }),
        ),
    ),
    AutoScalingGroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    LifecycleTransition: Schema.optionalKey(Schema.String),
    NotificationTargetARN: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    RoleARN: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    NotificationMetadata: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(4000).annotate({
            expected: "a string with at most 4000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007e]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007e]+$",
          }),
        ),
    ),
    HeartbeatTimeout: Schema.optionalKey(Schema.Finite),
    GlobalTimeout: Schema.optionalKey(Schema.Finite),
    DefaultResult: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "LifecycleHook" }),
);

export type LoadBalancerTargetGroupState = {
  readonly LoadBalancerTargetGroupARN?: string;
  readonly State?: string;
};

export const LoadBalancerTargetGroupState = awsXmlStruct(
  Schema.Struct({
    LoadBalancerTargetGroupARN: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(511).annotate({
            expected: "a string with at most 511 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    State: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }).annotate({ identifier: "LoadBalancerTargetGroupState" }),
);

export type LoadBalancerState = {
  readonly LoadBalancerName?: string;
  readonly State?: string;
};

export const LoadBalancerState = awsXmlStruct(
  Schema.Struct({
    LoadBalancerName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    State: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }).annotate({ identifier: "LoadBalancerState" }),
);

export type MetricCollectionType = { readonly Metric?: string };

export const MetricCollectionType = awsXmlStruct(
  Schema.Struct({
    Metric: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }).annotate({ identifier: "MetricCollectionType" }),
);

export type MetricGranularityType = { readonly Granularity?: string };

export const MetricGranularityType = awsXmlStruct(
  Schema.Struct({
    Granularity: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }).annotate({ identifier: "MetricGranularityType" }),
);

export type NotificationConfiguration = {
  readonly AutoScalingGroupName?: string;
  readonly TopicARN?: string;
  readonly NotificationType?: string;
};

export const NotificationConfiguration = awsXmlStruct(
  Schema.Struct({
    AutoScalingGroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    TopicARN: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    NotificationType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }).annotate({ identifier: "NotificationConfiguration" }),
);

export type StepAdjustment = {
  readonly MetricIntervalLowerBound?: number;
  readonly MetricIntervalUpperBound?: number;
  readonly ScalingAdjustment: number;
};

export const StepAdjustment = Schema.Struct({
  MetricIntervalLowerBound: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  MetricIntervalUpperBound: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ScalingAdjustment: Schema.Finite,
}).annotate({ identifier: "StepAdjustment" });

export type Alarm = { readonly AlarmName?: string; readonly AlarmARN?: string };

export const Alarm = awsXmlStruct(
  Schema.Struct({
    AlarmName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    AlarmARN: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }).annotate({ identifier: "Alarm" }),
);

export type MetricType =
  | "ASGAverageCPUUtilization"
  | "ASGAverageNetworkIn"
  | "ASGAverageNetworkOut"
  | "ALBRequestCountPerTarget";

export const MetricType = Schema.Literals([
  "ASGAverageCPUUtilization",
  "ASGAverageNetworkIn",
  "ASGAverageNetworkOut",
  "ALBRequestCountPerTarget",
]).annotate({ identifier: "MetricType" });

export type PredefinedMetricSpecification = {
  readonly PredefinedMetricType: MetricType;
  readonly ResourceLabel?: string;
};

export const PredefinedMetricSpecification = Schema.Struct({
  PredefinedMetricType: MetricType,
  ResourceLabel: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1023).annotate({
          expected: "a string with at most 1023 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "PredefinedMetricSpecification" });

export type MetricDimension = { readonly Name: string; readonly Value: string };

export const MetricDimension = Schema.Struct({
  Name: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "MetricDimension" });

export type MetricStatistic =
  | "Average"
  | "Minimum"
  | "Maximum"
  | "SampleCount"
  | "Sum";

export const MetricStatistic = Schema.Literals([
  "Average",
  "Minimum",
  "Maximum",
  "SampleCount",
  "Sum",
]).annotate({ identifier: "MetricStatistic" });

export type Metric = {
  readonly Namespace: string;
  readonly MetricName: string;
  readonly Dimensions?: globalThis.ReadonlyArray<MetricDimension>;
};

export const Metric = Schema.Struct({
  Namespace: Schema.String,
  MetricName: Schema.String,
  Dimensions: Schema.optionalKey(
    awsXmlList(Schema.Array(MetricDimension), "member", true),
  ),
}).annotate({ identifier: "Metric" });

export type TargetTrackingMetricStat = {
  readonly Metric: Metric;
  readonly Stat: string;
  readonly Unit?: string;
  readonly Period?: number;
};

export const TargetTrackingMetricStat = Schema.Struct({
  Metric: Metric,
  Stat: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Unit: Schema.optionalKey(Schema.String),
  Period: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
}).annotate({ identifier: "TargetTrackingMetricStat" });

export type TargetTrackingMetricDataQuery = {
  readonly Id: string;
  readonly Expression?: string;
  readonly MetricStat?: TargetTrackingMetricStat;
  readonly Label?: string;
  readonly Period?: number;
  readonly ReturnData?: boolean;
};

export const TargetTrackingMetricDataQuery = Schema.Struct({
  Id: Schema.String.check(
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
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Expression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2047).annotate({
          expected: "a string with at most 2047 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  MetricStat: Schema.optionalKey(TargetTrackingMetricStat),
  Label: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2047).annotate({
          expected: "a string with at most 2047 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  Period: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
  ReturnData: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "TargetTrackingMetricDataQuery" });

export type CustomizedMetricSpecification = {
  readonly MetricName?: string;
  readonly Namespace?: string;
  readonly Dimensions?: globalThis.ReadonlyArray<MetricDimension>;
  readonly Statistic?: MetricStatistic;
  readonly Unit?: string;
  readonly Period?: number;
  readonly Metrics?: globalThis.ReadonlyArray<TargetTrackingMetricDataQuery>;
};

export const CustomizedMetricSpecification = awsXmlStruct(
  Schema.Struct({
    MetricName: Schema.optionalKey(Schema.String),
    Namespace: Schema.optionalKey(Schema.String),
    Dimensions: Schema.optionalKey(
      awsXmlList(Schema.Array(MetricDimension), "member", true),
    ),
    Statistic: Schema.optionalKey(MetricStatistic),
    Unit: Schema.optionalKey(Schema.String),
    Period: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Metrics: Schema.optionalKey(
      awsXmlList(Schema.Array(TargetTrackingMetricDataQuery), "member", true),
    ),
  }).annotate({ identifier: "CustomizedMetricSpecification" }),
);

export type TargetTrackingConfiguration = {
  readonly PredefinedMetricSpecification?: PredefinedMetricSpecification;
  readonly CustomizedMetricSpecification?: CustomizedMetricSpecification;
  readonly TargetValue: number;
  readonly DisableScaleIn?: boolean;
};

export const TargetTrackingConfiguration = Schema.Struct({
  PredefinedMetricSpecification: Schema.optionalKey(
    PredefinedMetricSpecification,
  ),
  CustomizedMetricSpecification: Schema.optionalKey(
    CustomizedMetricSpecification,
  ),
  TargetValue: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  DisableScaleIn: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "TargetTrackingConfiguration" });

export type PredefinedMetricPairType =
  | "ASGCPUUtilization"
  | "ASGNetworkIn"
  | "ASGNetworkOut"
  | "ALBRequestCount";

export const PredefinedMetricPairType = Schema.Literals([
  "ASGCPUUtilization",
  "ASGNetworkIn",
  "ASGNetworkOut",
  "ALBRequestCount",
]).annotate({ identifier: "PredefinedMetricPairType" });

export type PredictiveScalingPredefinedMetricPair = {
  readonly PredefinedMetricType: PredefinedMetricPairType;
  readonly ResourceLabel?: string;
};

export const PredictiveScalingPredefinedMetricPair = Schema.Struct({
  PredefinedMetricType: PredefinedMetricPairType,
  ResourceLabel: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1023).annotate({
          expected: "a string with at most 1023 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "PredictiveScalingPredefinedMetricPair" });

export type PredefinedScalingMetricType =
  | "ASGAverageCPUUtilization"
  | "ASGAverageNetworkIn"
  | "ASGAverageNetworkOut"
  | "ALBRequestCountPerTarget";

export const PredefinedScalingMetricType = Schema.Literals([
  "ASGAverageCPUUtilization",
  "ASGAverageNetworkIn",
  "ASGAverageNetworkOut",
  "ALBRequestCountPerTarget",
]).annotate({ identifier: "PredefinedScalingMetricType" });

export type PredictiveScalingPredefinedScalingMetric = {
  readonly PredefinedMetricType: PredefinedScalingMetricType;
  readonly ResourceLabel?: string;
};

export const PredictiveScalingPredefinedScalingMetric = Schema.Struct({
  PredefinedMetricType: PredefinedScalingMetricType,
  ResourceLabel: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1023).annotate({
          expected: "a string with at most 1023 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "PredictiveScalingPredefinedScalingMetric" });

export type PredefinedLoadMetricType =
  | "ASGTotalCPUUtilization"
  | "ASGTotalNetworkIn"
  | "ASGTotalNetworkOut"
  | "ALBTargetGroupRequestCount";

export const PredefinedLoadMetricType = Schema.Literals([
  "ASGTotalCPUUtilization",
  "ASGTotalNetworkIn",
  "ASGTotalNetworkOut",
  "ALBTargetGroupRequestCount",
]).annotate({ identifier: "PredefinedLoadMetricType" });

export type PredictiveScalingPredefinedLoadMetric = {
  readonly PredefinedMetricType: PredefinedLoadMetricType;
  readonly ResourceLabel?: string;
};

export const PredictiveScalingPredefinedLoadMetric = Schema.Struct({
  PredefinedMetricType: PredefinedLoadMetricType,
  ResourceLabel: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1023).annotate({
          expected: "a string with at most 1023 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "PredictiveScalingPredefinedLoadMetric" });

export type MetricStat = {
  readonly Metric: Metric;
  readonly Stat: string;
  readonly Unit?: string;
};

export const MetricStat = Schema.Struct({
  Metric: Metric,
  Stat: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Unit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MetricStat" });

export type MetricDataQuery = {
  readonly Id: string;
  readonly Expression?: string;
  readonly MetricStat?: MetricStat;
  readonly Label?: string;
  readonly ReturnData?: boolean;
};

export const MetricDataQuery = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Expression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1023).annotate({
          expected: "a string with at most 1023 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  MetricStat: Schema.optionalKey(MetricStat),
  Label: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2047).annotate({
          expected: "a string with at most 2047 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  ReturnData: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "MetricDataQuery" });

export type PredictiveScalingCustomizedScalingMetric = {
  readonly MetricDataQueries: globalThis.ReadonlyArray<MetricDataQuery>;
};

export const PredictiveScalingCustomizedScalingMetric = Schema.Struct({
  MetricDataQueries: awsXmlList(Schema.Array(MetricDataQuery), "member", true),
}).annotate({ identifier: "PredictiveScalingCustomizedScalingMetric" });

export type PredictiveScalingCustomizedLoadMetric = {
  readonly MetricDataQueries: globalThis.ReadonlyArray<MetricDataQuery>;
};

export const PredictiveScalingCustomizedLoadMetric = Schema.Struct({
  MetricDataQueries: awsXmlList(Schema.Array(MetricDataQuery), "member", true),
}).annotate({ identifier: "PredictiveScalingCustomizedLoadMetric" });

export type PredictiveScalingCustomizedCapacityMetric = {
  readonly MetricDataQueries: globalThis.ReadonlyArray<MetricDataQuery>;
};

export const PredictiveScalingCustomizedCapacityMetric = Schema.Struct({
  MetricDataQueries: awsXmlList(Schema.Array(MetricDataQuery), "member", true),
}).annotate({ identifier: "PredictiveScalingCustomizedCapacityMetric" });

export type PredictiveScalingMetricSpecification = {
  readonly TargetValue: number;
  readonly PredefinedMetricPairSpecification?: PredictiveScalingPredefinedMetricPair;
  readonly PredefinedScalingMetricSpecification?: PredictiveScalingPredefinedScalingMetric;
  readonly PredefinedLoadMetricSpecification?: PredictiveScalingPredefinedLoadMetric;
  readonly CustomizedScalingMetricSpecification?: PredictiveScalingCustomizedScalingMetric;
  readonly CustomizedLoadMetricSpecification?: PredictiveScalingCustomizedLoadMetric;
  readonly CustomizedCapacityMetricSpecification?: PredictiveScalingCustomizedCapacityMetric;
};

export const PredictiveScalingMetricSpecification = Schema.Struct({
  TargetValue: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  PredefinedMetricPairSpecification: Schema.optionalKey(
    PredictiveScalingPredefinedMetricPair,
  ),
  PredefinedScalingMetricSpecification: Schema.optionalKey(
    PredictiveScalingPredefinedScalingMetric,
  ),
  PredefinedLoadMetricSpecification: Schema.optionalKey(
    PredictiveScalingPredefinedLoadMetric,
  ),
  CustomizedScalingMetricSpecification: Schema.optionalKey(
    PredictiveScalingCustomizedScalingMetric,
  ),
  CustomizedLoadMetricSpecification: Schema.optionalKey(
    PredictiveScalingCustomizedLoadMetric,
  ),
  CustomizedCapacityMetricSpecification: Schema.optionalKey(
    PredictiveScalingCustomizedCapacityMetric,
  ),
}).annotate({ identifier: "PredictiveScalingMetricSpecification" });

export type PredictiveScalingMode = "ForecastAndScale" | "ForecastOnly";

export const PredictiveScalingMode = Schema.Literals([
  "ForecastAndScale",
  "ForecastOnly",
]).annotate({ identifier: "PredictiveScalingMode" });

export type PredictiveScalingMaxCapacityBreachBehavior =
  | "HonorMaxCapacity"
  | "IncreaseMaxCapacity";

export const PredictiveScalingMaxCapacityBreachBehavior = Schema.Literals([
  "HonorMaxCapacity",
  "IncreaseMaxCapacity",
]).annotate({ identifier: "PredictiveScalingMaxCapacityBreachBehavior" });

export type PredictiveScalingConfiguration = {
  readonly MetricSpecifications: globalThis.ReadonlyArray<PredictiveScalingMetricSpecification>;
  readonly Mode?: PredictiveScalingMode;
  readonly SchedulingBufferTime?: number;
  readonly MaxCapacityBreachBehavior?: PredictiveScalingMaxCapacityBreachBehavior;
  readonly MaxCapacityBuffer?: number;
};

export const PredictiveScalingConfiguration = Schema.Struct({
  MetricSpecifications: awsXmlList(
    Schema.Array(PredictiveScalingMetricSpecification),
    "member",
    true,
  ),
  Mode: Schema.optionalKey(PredictiveScalingMode),
  SchedulingBufferTime: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ),
  MaxCapacityBreachBehavior: Schema.optionalKey(
    PredictiveScalingMaxCapacityBreachBehavior,
  ),
  MaxCapacityBuffer: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  ),
}).annotate({ identifier: "PredictiveScalingConfiguration" });

export type ScalingPolicy = {
  readonly AutoScalingGroupName?: string;
  readonly PolicyName?: string;
  readonly PolicyARN?: string;
  readonly PolicyType?: string;
  readonly AdjustmentType?: string;
  readonly MinAdjustmentStep?: number;
  readonly MinAdjustmentMagnitude?: number;
  readonly ScalingAdjustment?: number;
  readonly Cooldown?: number;
  readonly StepAdjustments?: globalThis.ReadonlyArray<StepAdjustment>;
  readonly MetricAggregationType?: string;
  readonly EstimatedInstanceWarmup?: number;
  readonly Alarms?: globalThis.ReadonlyArray<Alarm>;
  readonly TargetTrackingConfiguration?: TargetTrackingConfiguration;
  readonly Enabled?: boolean;
  readonly PredictiveScalingConfiguration?: PredictiveScalingConfiguration;
};

export const ScalingPolicy = awsXmlStruct(
  Schema.Struct({
    AutoScalingGroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    PolicyName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    PolicyARN: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    PolicyType: Schema.optionalKey(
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
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    AdjustmentType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    MinAdjustmentStep: Schema.optionalKey(Schema.Finite),
    MinAdjustmentMagnitude: Schema.optionalKey(Schema.Finite),
    ScalingAdjustment: Schema.optionalKey(Schema.Finite),
    Cooldown: Schema.optionalKey(Schema.Finite),
    StepAdjustments: Schema.optionalKey(
      awsXmlList(Schema.Array(StepAdjustment), "member", true),
    ),
    MetricAggregationType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    EstimatedInstanceWarmup: Schema.optionalKey(Schema.Finite),
    Alarms: Schema.optionalKey(awsXmlList(Schema.Array(Alarm), "member", true)),
    TargetTrackingConfiguration: Schema.optionalKey(
      TargetTrackingConfiguration,
    ),
    Enabled: Schema.optionalKey(Schema.Boolean),
    PredictiveScalingConfiguration: Schema.optionalKey(
      PredictiveScalingConfiguration,
    ),
  }).annotate({ identifier: "ScalingPolicy" }),
);

export type ScalingActivityStatusCode =
  | "PendingSpotBidPlacement"
  | "WaitingForSpotInstanceRequestId"
  | "WaitingForSpotInstanceId"
  | "WaitingForInstanceId"
  | "PreInService"
  | "InProgress"
  | "WaitingForELBConnectionDraining"
  | "MidLifecycleAction"
  | "WaitingForInstanceWarmup"
  | "Successful"
  | "Failed"
  | "Cancelled"
  | "WaitingForConnectionDraining"
  | "WaitingForInPlaceUpdateToStart"
  | "WaitingForInPlaceUpdateToFinalize"
  | "InPlaceUpdateInProgress";

export const ScalingActivityStatusCode = Schema.Literals([
  "PendingSpotBidPlacement",
  "WaitingForSpotInstanceRequestId",
  "WaitingForSpotInstanceId",
  "WaitingForInstanceId",
  "PreInService",
  "InProgress",
  "WaitingForELBConnectionDraining",
  "MidLifecycleAction",
  "WaitingForInstanceWarmup",
  "Successful",
  "Failed",
  "Cancelled",
  "WaitingForConnectionDraining",
  "WaitingForInPlaceUpdateToStart",
  "WaitingForInPlaceUpdateToFinalize",
  "InPlaceUpdateInProgress",
]).annotate({ identifier: "ScalingActivityStatusCode" });

export type Activity = {
  readonly ActivityId: string;
  readonly AutoScalingGroupName: string;
  readonly Description?: string;
  readonly Cause: string;
  readonly StartTime: string;
  readonly EndTime?: string;
  readonly StatusCode: ScalingActivityStatusCode;
  readonly StatusMessage?: string;
  readonly Progress?: number;
  readonly Details?: string;
  readonly AutoScalingGroupState?: string;
  readonly AutoScalingGroupARN?: string;
};

export const Activity = Schema.Struct({
  ActivityId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
    }),
  ),
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
  Cause: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1023).annotate({
        expected: "a string with at most 1023 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  StartTime: Schema.String.annotate({ format: "date-time" }),
  EndTime: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  StatusCode: ScalingActivityStatusCode,
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  Progress: Schema.optionalKey(Schema.Finite),
  Details: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
  AutoScalingGroupState: Schema.optionalKey(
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
  AutoScalingGroupARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "Activity" });

export type ProcessType = { readonly ProcessName: string };

export const ProcessType = Schema.Struct({
  ProcessName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
}).annotate({ identifier: "ProcessType" });

export type ScheduledUpdateGroupAction = {
  readonly AutoScalingGroupName?: string;
  readonly ScheduledActionName?: string;
  readonly ScheduledActionARN?: string;
  readonly Time?: string;
  readonly StartTime?: string;
  readonly EndTime?: string;
  readonly Recurrence?: string;
  readonly MinSize?: number;
  readonly MaxSize?: number;
  readonly DesiredCapacity?: number;
  readonly TimeZone?: string;
};

export const ScheduledUpdateGroupAction = awsXmlStruct(
  Schema.Struct({
    AutoScalingGroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    ScheduledActionName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    ScheduledActionARN: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    Time: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
    StartTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    EndTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Recurrence: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    MinSize: Schema.optionalKey(Schema.Finite),
    MaxSize: Schema.optionalKey(Schema.Finite),
    DesiredCapacity: Schema.optionalKey(Schema.Finite),
    TimeZone: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }).annotate({ identifier: "ScheduledUpdateGroupAction" }),
);

export type TrafficSourceState = {
  readonly TrafficSource?: string;
  readonly State?: string;
  readonly Identifier?: string;
  readonly Type?: string;
};

export const TrafficSourceState = awsXmlStruct(
  Schema.Struct({
    TrafficSource: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(511).annotate({
            expected: "a string with at most 511 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    State: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    Identifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(511).annotate({
            expected: "a string with at most 511 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    Type: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(511).annotate({
            expected: "a string with at most 511 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }).annotate({ identifier: "TrafficSourceState" }),
);

export type LoadForecast = {
  readonly Timestamps: globalThis.ReadonlyArray<string>;
  readonly Values: globalThis.ReadonlyArray<number>;
  readonly MetricSpecification: PredictiveScalingMetricSpecification;
};

export const LoadForecast = Schema.Struct({
  Timestamps: awsXmlList(
    Schema.Array(Schema.String.annotate({ format: "date-time" })),
    "member",
    true,
  ),
  Values: awsXmlList(
    Schema.Array(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    "member",
    true,
  ),
  MetricSpecification: PredictiveScalingMetricSpecification,
}).annotate({ identifier: "LoadForecast" });

export type CapacityForecast = {
  readonly Timestamps: globalThis.ReadonlyArray<string>;
  readonly Values: globalThis.ReadonlyArray<number>;
};

export const CapacityForecast = Schema.Struct({
  Timestamps: awsXmlList(
    Schema.Array(Schema.String.annotate({ format: "date-time" })),
    "member",
    true,
  ),
  Values: awsXmlList(
    Schema.Array(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    "member",
    true,
  ),
}).annotate({ identifier: "CapacityForecast" });

export type RetryStrategy = "retry-with-group-configuration" | "none";

export const RetryStrategy = Schema.Literals([
  "retry-with-group-configuration",
  "none",
]).annotate({ identifier: "RetryStrategy" });

export type InstanceCollection = {
  readonly InstanceType?: string;
  readonly MarketType?: string;
  readonly SubnetId?: string;
  readonly AvailabilityZone?: string;
  readonly AvailabilityZoneId?: string;
  readonly InstanceIds?: globalThis.ReadonlyArray<string>;
};

export const InstanceCollection = awsXmlStruct(
  Schema.Struct({
    InstanceType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    MarketType: Schema.optionalKey(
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
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    SubnetId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    AvailabilityZone: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    AvailabilityZoneId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    InstanceIds: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(19).annotate({
                expected: "a string with at most 19 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "InstanceCollection" }),
);

export type LaunchInstancesError = {
  readonly InstanceType?: string;
  readonly MarketType?: string;
  readonly SubnetId?: string;
  readonly AvailabilityZone?: string;
  readonly AvailabilityZoneId?: string;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
};

export const LaunchInstancesError = awsXmlStruct(
  Schema.Struct({
    InstanceType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    MarketType: Schema.optionalKey(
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
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    SubnetId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    AvailabilityZone: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    AvailabilityZoneId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    ErrorCode: Schema.optionalKey(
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
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    ErrorMessage: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
  }).annotate({ identifier: "LaunchInstancesError" }),
);

export type AttachInstancesQuery = {
  readonly InstanceIds?: globalThis.ReadonlyArray<string>;
  readonly AutoScalingGroupName: string;
};

export const AttachInstancesQuery = Schema.Struct({
  InstanceIds: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(19).annotate({
              expected: "a string with at most 19 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
});

export type ResourceContentionFault = { readonly message?: string };

export const ResourceContentionFault = awsXmlStruct(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type ServiceLinkedRoleFailure = { readonly message?: string };

export const ServiceLinkedRoleFailure = awsXmlStruct(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type AttachLoadBalancerTargetGroupsType = {
  readonly AutoScalingGroupName: string;
  readonly TargetGroupARNs: globalThis.ReadonlyArray<string>;
};

export const AttachLoadBalancerTargetGroupsType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  TargetGroupARNs: awsXmlList(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(511).annotate({
            expected: "a string with at most 511 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    "member",
    true,
  ),
});

export type AttachLoadBalancerTargetGroupsResultType = {
  readonly [x: string]: Schema.Json;
};

export const AttachLoadBalancerTargetGroupsResultType = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InstanceRefreshInProgressFault = { readonly message?: string };

export const InstanceRefreshInProgressFault = awsXmlStruct(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type AttachLoadBalancersType = {
  readonly AutoScalingGroupName: string;
  readonly LoadBalancerNames: globalThis.ReadonlyArray<string>;
};

export const AttachLoadBalancersType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  LoadBalancerNames: awsXmlList(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    "member",
    true,
  ),
});

export type AttachLoadBalancersResultType = {
  readonly [x: string]: Schema.Json;
};

export const AttachLoadBalancersResultType = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type AttachTrafficSourcesType = {
  readonly AutoScalingGroupName: string;
  readonly TrafficSources: globalThis.ReadonlyArray<TrafficSourceIdentifier>;
  readonly SkipZonalShiftValidation?: boolean;
};

export const AttachTrafficSourcesType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  TrafficSources: awsXmlList(
    Schema.Array(TrafficSourceIdentifier),
    "member",
    true,
  ),
  SkipZonalShiftValidation: Schema.optionalKey(Schema.Boolean),
});

export type AttachTrafficSourcesResultType = {
  readonly [x: string]: Schema.Json;
};

export const AttachTrafficSourcesResultType = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type BatchDeleteScheduledActionType = {
  readonly AutoScalingGroupName: string;
  readonly ScheduledActionNames: globalThis.ReadonlyArray<string>;
};

export const BatchDeleteScheduledActionType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ScheduledActionNames: awsXmlList(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    "member",
    true,
  ),
});

export type BatchDeleteScheduledActionAnswer = {
  readonly FailedScheduledActions?: globalThis.ReadonlyArray<FailedScheduledUpdateGroupActionRequest>;
};

export const BatchDeleteScheduledActionAnswer = awsXmlStruct(
  Schema.Struct({
    FailedScheduledActions: Schema.optionalKey(
      awsXmlList(
        Schema.Array(FailedScheduledUpdateGroupActionRequest),
        "member",
        true,
      ),
    ),
  }),
);

export type BatchPutScheduledUpdateGroupActionType = {
  readonly AutoScalingGroupName: string;
  readonly ScheduledUpdateGroupActions: globalThis.ReadonlyArray<ScheduledUpdateGroupActionRequest>;
};

export const BatchPutScheduledUpdateGroupActionType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ScheduledUpdateGroupActions: awsXmlList(
    Schema.Array(ScheduledUpdateGroupActionRequest),
    "member",
    true,
  ),
});

export type BatchPutScheduledUpdateGroupActionAnswer = {
  readonly FailedScheduledUpdateGroupActions?: globalThis.ReadonlyArray<FailedScheduledUpdateGroupActionRequest>;
};

export const BatchPutScheduledUpdateGroupActionAnswer = awsXmlStruct(
  Schema.Struct({
    FailedScheduledUpdateGroupActions: Schema.optionalKey(
      awsXmlList(
        Schema.Array(FailedScheduledUpdateGroupActionRequest),
        "member",
        true,
      ),
    ),
  }),
);

export type AlreadyExistsFault = { readonly message?: string };

export const AlreadyExistsFault = awsXmlStruct(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type LimitExceededFault = { readonly message?: string };

export const LimitExceededFault = awsXmlStruct(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type CancelInstanceRefreshType = {
  readonly AutoScalingGroupName: string;
  readonly WaitForTransitioningInstances?: boolean;
};

export const CancelInstanceRefreshType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  WaitForTransitioningInstances: Schema.optionalKey(Schema.Boolean),
});

export type CancelInstanceRefreshAnswer = {
  readonly InstanceRefreshId?: string;
};

export const CancelInstanceRefreshAnswer = awsXmlStruct(
  Schema.Struct({
    InstanceRefreshId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type ActiveInstanceRefreshNotFoundFault = { readonly message?: string };

export const ActiveInstanceRefreshNotFoundFault = awsXmlStruct(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type CompleteLifecycleActionType = {
  readonly LifecycleHookName: string;
  readonly AutoScalingGroupName: string;
  readonly LifecycleActionToken?: string;
  readonly LifecycleActionResult: string;
  readonly InstanceId?: string;
};

export const CompleteLifecycleActionType = Schema.Struct({
  LifecycleHookName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
      }),
    ),
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  LifecycleActionToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  LifecycleActionResult: Schema.String,
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(19).annotate({
          expected: "a string with at most 19 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
});

export type CompleteLifecycleActionAnswer = {
  readonly [x: string]: Schema.Json;
};

export const CompleteLifecycleActionAnswer = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type CreateAutoScalingGroupType = {
  readonly AutoScalingGroupName: string;
  readonly LaunchConfigurationName?: string;
  readonly LaunchTemplate?: LaunchTemplateSpecification;
  readonly MixedInstancesPolicy?: MixedInstancesPolicy;
  readonly InstanceId?: string;
  readonly MinSize: number;
  readonly MaxSize: number;
  readonly DesiredCapacity?: number;
  readonly DefaultCooldown?: number;
  readonly AvailabilityZones?: globalThis.ReadonlyArray<string>;
  readonly AvailabilityZoneIds?: globalThis.ReadonlyArray<string>;
  readonly LoadBalancerNames?: globalThis.ReadonlyArray<string>;
  readonly TargetGroupARNs?: globalThis.ReadonlyArray<string>;
  readonly HealthCheckType?: string;
  readonly HealthCheckGracePeriod?: number;
  readonly PlacementGroup?: string;
  readonly VPCZoneIdentifier?: string;
  readonly TerminationPolicies?: globalThis.ReadonlyArray<string>;
  readonly NewInstancesProtectedFromScaleIn?: boolean;
  readonly CapacityRebalance?: boolean;
  readonly LifecycleHookSpecificationList?: globalThis.ReadonlyArray<LifecycleHookSpecification>;
  readonly DeletionProtection?: DeletionProtection;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly ServiceLinkedRoleARN?: string;
  readonly MaxInstanceLifetime?: number;
  readonly Context?: string;
  readonly DesiredCapacityType?: string;
  readonly DefaultInstanceWarmup?: number;
  readonly TrafficSources?: globalThis.ReadonlyArray<TrafficSourceIdentifier>;
  readonly InstanceMaintenancePolicy?: InstanceMaintenancePolicy;
  readonly AvailabilityZoneDistribution?: AvailabilityZoneDistribution;
  readonly AvailabilityZoneImpairmentPolicy?: AvailabilityZoneImpairmentPolicy;
  readonly SkipZonalShiftValidation?: boolean;
  readonly CapacityReservationSpecification?: CapacityReservationSpecification;
  readonly InstanceLifecyclePolicy?: InstanceLifecyclePolicy;
  readonly Operator?: Operator;
};

export const CreateAutoScalingGroupType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  LaunchConfigurationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
  MixedInstancesPolicy: Schema.optionalKey(MixedInstancesPolicy),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(19).annotate({
          expected: "a string with at most 19 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  MinSize: Schema.Finite,
  MaxSize: Schema.Finite,
  DesiredCapacity: Schema.optionalKey(Schema.Finite),
  DefaultCooldown: Schema.optionalKey(Schema.Finite),
  AvailabilityZones: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  AvailabilityZoneIds: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  LoadBalancerNames: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  TargetGroupARNs: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(511).annotate({
              expected: "a string with at most 511 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  HealthCheckType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  HealthCheckGracePeriod: Schema.optionalKey(Schema.Finite),
  PlacementGroup: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  VPCZoneIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  TerminationPolicies: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  NewInstancesProtectedFromScaleIn: Schema.optionalKey(Schema.Boolean),
  CapacityRebalance: Schema.optionalKey(Schema.Boolean),
  LifecycleHookSpecificationList: Schema.optionalKey(
    awsXmlList(Schema.Array(LifecycleHookSpecification), "member", true),
  ),
  DeletionProtection: Schema.optionalKey(DeletionProtection),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "member", true)),
  ServiceLinkedRoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  MaxInstanceLifetime: Schema.optionalKey(Schema.Finite),
  Context: Schema.optionalKey(Schema.String),
  DesiredCapacityType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  DefaultInstanceWarmup: Schema.optionalKey(Schema.Finite),
  TrafficSources: Schema.optionalKey(
    awsXmlList(Schema.Array(TrafficSourceIdentifier), "member", true),
  ),
  InstanceMaintenancePolicy: Schema.optionalKey(InstanceMaintenancePolicy),
  AvailabilityZoneDistribution: Schema.optionalKey(
    AvailabilityZoneDistribution,
  ),
  AvailabilityZoneImpairmentPolicy: Schema.optionalKey(
    AvailabilityZoneImpairmentPolicy,
  ),
  SkipZonalShiftValidation: Schema.optionalKey(Schema.Boolean),
  CapacityReservationSpecification: Schema.optionalKey(
    CapacityReservationSpecification,
  ),
  InstanceLifecyclePolicy: Schema.optionalKey(InstanceLifecyclePolicy),
  Operator: Schema.optionalKey(Operator),
});

export type CreateLaunchConfigurationType = {
  readonly LaunchConfigurationName: string;
  readonly ImageId?: string;
  readonly KeyName?: string;
  readonly SecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly ClassicLinkVPCId?: string;
  readonly ClassicLinkVPCSecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly UserData?: string;
  readonly InstanceId?: string;
  readonly InstanceType?: string;
  readonly KernelId?: string;
  readonly RamdiskId?: string;
  readonly BlockDeviceMappings?: globalThis.ReadonlyArray<BlockDeviceMapping>;
  readonly InstanceMonitoring?: InstanceMonitoring;
  readonly SpotPrice?: string;
  readonly IamInstanceProfile?: string;
  readonly EbsOptimized?: boolean;
  readonly AssociatePublicIpAddress?: boolean;
  readonly PlacementTenancy?: string;
  readonly MetadataOptions?: InstanceMetadataOptions;
};

export const CreateLaunchConfigurationType = Schema.Struct({
  LaunchConfigurationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ImageId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  KeyName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  SecurityGroups: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
      ),
      "member",
      true,
    ),
  ),
  ClassicLinkVPCId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  ClassicLinkVPCSecurityGroups: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  UserData: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(21847).annotate({
          expected: "a string with at most 21847 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(19).annotate({
          expected: "a string with at most 19 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  InstanceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  KernelId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  RamdiskId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  BlockDeviceMappings: Schema.optionalKey(
    awsXmlList(Schema.Array(BlockDeviceMapping), "member", true),
  ),
  InstanceMonitoring: Schema.optionalKey(InstanceMonitoring),
  SpotPrice: Schema.optionalKey(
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
  IamInstanceProfile: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  EbsOptimized: Schema.optionalKey(Schema.Boolean),
  AssociatePublicIpAddress: Schema.optionalKey(Schema.Boolean),
  PlacementTenancy: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  MetadataOptions: Schema.optionalKey(InstanceMetadataOptions),
});

export type CreateOrUpdateTagsType = {
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const CreateOrUpdateTagsType = Schema.Struct({
  Tags: awsXmlList(Schema.Array(Tag), "member", true),
});

export type ResourceInUseFault = { readonly message?: string };

export const ResourceInUseFault = awsXmlStruct(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type DeleteAutoScalingGroupType = {
  readonly AutoScalingGroupName: string;
  readonly ForceDelete?: boolean;
};

export const DeleteAutoScalingGroupType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ForceDelete: Schema.optionalKey(Schema.Boolean),
});

export type ScalingActivityInProgressFault = { readonly message?: string };

export const ScalingActivityInProgressFault = awsXmlStruct(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type LaunchConfigurationNameType = {
  readonly LaunchConfigurationName: string;
};

export const LaunchConfigurationNameType = Schema.Struct({
  LaunchConfigurationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
});

export type DeleteLifecycleHookType = {
  readonly LifecycleHookName: string;
  readonly AutoScalingGroupName: string;
};

export const DeleteLifecycleHookType = Schema.Struct({
  LifecycleHookName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
      }),
    ),
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
});

export type DeleteLifecycleHookAnswer = { readonly [x: string]: Schema.Json };

export const DeleteLifecycleHookAnswer = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DeleteNotificationConfigurationType = {
  readonly AutoScalingGroupName: string;
  readonly TopicARN: string;
};

export const DeleteNotificationConfigurationType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  TopicARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
});

export type DeletePolicyType = {
  readonly AutoScalingGroupName?: string;
  readonly PolicyName: string;
};

export const DeletePolicyType = Schema.Struct({
  AutoScalingGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  PolicyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
});

export type DeleteScheduledActionType = {
  readonly AutoScalingGroupName: string;
  readonly ScheduledActionName: string;
};

export const DeleteScheduledActionType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ScheduledActionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
});

export type DeleteTagsType = { readonly Tags: globalThis.ReadonlyArray<Tag> };

export const DeleteTagsType = Schema.Struct({
  Tags: awsXmlList(Schema.Array(Tag), "member", true),
});

export type DeleteWarmPoolType = {
  readonly AutoScalingGroupName: string;
  readonly ForceDelete?: boolean;
};

export const DeleteWarmPoolType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ForceDelete: Schema.optionalKey(Schema.Boolean),
});

export type DeleteWarmPoolAnswer = { readonly [x: string]: Schema.Json };

export const DeleteWarmPoolAnswer = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type Unit = { readonly [x: string]: never };

export const Unit = Schema.Record(Schema.String, Schema.Never);

export type DescribeAccountLimitsAnswer = {
  readonly MaxNumberOfAutoScalingGroups?: number;
  readonly MaxNumberOfLaunchConfigurations?: number;
  readonly NumberOfAutoScalingGroups?: number;
  readonly NumberOfLaunchConfigurations?: number;
};

export const DescribeAccountLimitsAnswer = awsXmlStruct(
  Schema.Struct({
    MaxNumberOfAutoScalingGroups: Schema.optionalKey(Schema.Finite),
    MaxNumberOfLaunchConfigurations: Schema.optionalKey(Schema.Finite),
    NumberOfAutoScalingGroups: Schema.optionalKey(Schema.Finite),
    NumberOfLaunchConfigurations: Schema.optionalKey(Schema.Finite),
  }),
);

export type DescribeAccountSettingsType = {
  readonly Name?: string;
  readonly NextToken?: string;
  readonly MaxRecords?: number;
};

export const DescribeAccountSettingsType = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
          }),
        ),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
  }),
);

export type DescribeAccountSettingsAnswer = {
  readonly Settings?: globalThis.ReadonlyArray<AccountSetting>;
  readonly NextToken?: string;
};

export const DescribeAccountSettingsAnswer = awsXmlStruct(
  Schema.Struct({
    Settings: Schema.optionalKey(
      awsXmlList(Schema.Array(AccountSetting), "member", true),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
  }),
);

export type InvalidNextToken = { readonly message?: string };

export const InvalidNextToken = awsXmlStruct(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type DescribeAdjustmentTypesAnswer = {
  readonly AdjustmentTypes?: globalThis.ReadonlyArray<AdjustmentType>;
};

export const DescribeAdjustmentTypesAnswer = awsXmlStruct(
  Schema.Struct({
    AdjustmentTypes: Schema.optionalKey(
      awsXmlList(Schema.Array(AdjustmentType), "member", true),
    ),
  }),
);

export type AutoScalingGroupNamesType = {
  readonly AutoScalingGroupNames?: globalThis.ReadonlyArray<string>;
  readonly IncludeInstances?: boolean;
  readonly NextToken?: string;
  readonly MaxRecords?: number;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const AutoScalingGroupNamesType = awsXmlStruct(
  Schema.Struct({
    AutoScalingGroupNames: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(255).annotate({
                expected: "a string with at most 255 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
    IncludeInstances: Schema.optionalKey(Schema.Boolean),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "member", true),
    ),
  }),
);

export type AutoScalingGroupsType = {
  readonly AutoScalingGroups: globalThis.ReadonlyArray<AutoScalingGroup>;
  readonly NextToken?: string;
};

export const AutoScalingGroupsType = Schema.Struct({
  AutoScalingGroups: awsXmlList(Schema.Array(AutoScalingGroup), "member", true),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
});

export type DescribeAutoScalingInstancesType = {
  readonly InstanceIds?: globalThis.ReadonlyArray<string>;
  readonly MaxRecords?: number;
  readonly NextToken?: string;
};

export const DescribeAutoScalingInstancesType = awsXmlStruct(
  Schema.Struct({
    InstanceIds: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(19).annotate({
                expected: "a string with at most 19 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
  }),
);

export type AutoScalingInstancesType = {
  readonly AutoScalingInstances?: globalThis.ReadonlyArray<AutoScalingInstanceDetails>;
  readonly NextToken?: string;
};

export const AutoScalingInstancesType = awsXmlStruct(
  Schema.Struct({
    AutoScalingInstances: Schema.optionalKey(
      awsXmlList(Schema.Array(AutoScalingInstanceDetails), "member", true),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
  }),
);

export type DescribeAutoScalingNotificationTypesAnswer = {
  readonly AutoScalingNotificationTypes?: globalThis.ReadonlyArray<string>;
};

export const DescribeAutoScalingNotificationTypesAnswer = awsXmlStruct(
  Schema.Struct({
    AutoScalingNotificationTypes: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(255).annotate({
                expected: "a string with at most 255 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
  }),
);

export type DescribeInstanceRefreshesType = {
  readonly AutoScalingGroupName: string;
  readonly InstanceRefreshIds?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
  readonly MaxRecords?: number;
};

export const DescribeInstanceRefreshesType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  InstanceRefreshIds: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
  MaxRecords: Schema.optionalKey(Schema.Finite),
});

export type DescribeInstanceRefreshesAnswer = {
  readonly InstanceRefreshes?: globalThis.ReadonlyArray<InstanceRefresh>;
  readonly NextToken?: string;
};

export const DescribeInstanceRefreshesAnswer = awsXmlStruct(
  Schema.Struct({
    InstanceRefreshes: Schema.optionalKey(
      awsXmlList(Schema.Array(InstanceRefresh), "member", true),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
  }),
);

export type LaunchConfigurationNamesType = {
  readonly LaunchConfigurationNames?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
  readonly MaxRecords?: number;
};

export const LaunchConfigurationNamesType = awsXmlStruct(
  Schema.Struct({
    LaunchConfigurationNames: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(255).annotate({
                expected: "a string with at most 255 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
  }),
);

export type LaunchConfigurationsType = {
  readonly LaunchConfigurations: globalThis.ReadonlyArray<LaunchConfiguration>;
  readonly NextToken?: string;
};

export const LaunchConfigurationsType = Schema.Struct({
  LaunchConfigurations: awsXmlList(
    Schema.Array(LaunchConfiguration),
    "member",
    true,
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
});

export type DescribeLifecycleHookTypesAnswer = {
  readonly LifecycleHookTypes?: globalThis.ReadonlyArray<string>;
};

export const DescribeLifecycleHookTypesAnswer = awsXmlStruct(
  Schema.Struct({
    LifecycleHookTypes: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(255).annotate({
                expected: "a string with at most 255 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
  }),
);

export type DescribeLifecycleHooksType = {
  readonly AutoScalingGroupName: string;
  readonly LifecycleHookNames?: globalThis.ReadonlyArray<string>;
};

export const DescribeLifecycleHooksType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  LifecycleHookNames: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      "member",
      true,
    ),
  ),
});

export type DescribeLifecycleHooksAnswer = {
  readonly LifecycleHooks?: globalThis.ReadonlyArray<LifecycleHook>;
};

export const DescribeLifecycleHooksAnswer = awsXmlStruct(
  Schema.Struct({
    LifecycleHooks: Schema.optionalKey(
      awsXmlList(Schema.Array(LifecycleHook), "member", true),
    ),
  }),
);

export type DescribeLoadBalancerTargetGroupsRequest = {
  readonly AutoScalingGroupName: string;
  readonly NextToken?: string;
  readonly MaxRecords?: number;
};

export const DescribeLoadBalancerTargetGroupsRequest = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
  MaxRecords: Schema.optionalKey(Schema.Finite),
});

export type DescribeLoadBalancerTargetGroupsResponse = {
  readonly LoadBalancerTargetGroups?: globalThis.ReadonlyArray<LoadBalancerTargetGroupState>;
  readonly NextToken?: string;
};

export const DescribeLoadBalancerTargetGroupsResponse = awsXmlStruct(
  Schema.Struct({
    LoadBalancerTargetGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(LoadBalancerTargetGroupState), "member", true),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
  }),
);

export type DescribeLoadBalancersRequest = {
  readonly AutoScalingGroupName: string;
  readonly NextToken?: string;
  readonly MaxRecords?: number;
};

export const DescribeLoadBalancersRequest = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
  MaxRecords: Schema.optionalKey(Schema.Finite),
});

export type DescribeLoadBalancersResponse = {
  readonly LoadBalancers?: globalThis.ReadonlyArray<LoadBalancerState>;
  readonly NextToken?: string;
};

export const DescribeLoadBalancersResponse = awsXmlStruct(
  Schema.Struct({
    LoadBalancers: Schema.optionalKey(
      awsXmlList(Schema.Array(LoadBalancerState), "member", true),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
  }),
);

export type DescribeMetricCollectionTypesAnswer = {
  readonly Metrics?: globalThis.ReadonlyArray<MetricCollectionType>;
  readonly Granularities?: globalThis.ReadonlyArray<MetricGranularityType>;
};

export const DescribeMetricCollectionTypesAnswer = awsXmlStruct(
  Schema.Struct({
    Metrics: Schema.optionalKey(
      awsXmlList(Schema.Array(MetricCollectionType), "member", true),
    ),
    Granularities: Schema.optionalKey(
      awsXmlList(Schema.Array(MetricGranularityType), "member", true),
    ),
  }),
);

export type DescribeNotificationConfigurationsType = {
  readonly AutoScalingGroupNames?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
  readonly MaxRecords?: number;
};

export const DescribeNotificationConfigurationsType = awsXmlStruct(
  Schema.Struct({
    AutoScalingGroupNames: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(255).annotate({
                expected: "a string with at most 255 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
  }),
);

export type DescribeNotificationConfigurationsAnswer = {
  readonly NotificationConfigurations: globalThis.ReadonlyArray<NotificationConfiguration>;
  readonly NextToken?: string;
};

export const DescribeNotificationConfigurationsAnswer = Schema.Struct({
  NotificationConfigurations: awsXmlList(
    Schema.Array(NotificationConfiguration),
    "member",
    true,
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
});

export type DescribePoliciesType = {
  readonly AutoScalingGroupName?: string;
  readonly PolicyNames?: globalThis.ReadonlyArray<string>;
  readonly PolicyTypes?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
  readonly MaxRecords?: number;
};

export const DescribePoliciesType = awsXmlStruct(
  Schema.Struct({
    AutoScalingGroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    PolicyNames: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(1600).annotate({
                expected: "a string with at most 1600 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
    PolicyTypes: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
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
                new globalThis.RegExp(
                  "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
  }),
);

export type PoliciesType = {
  readonly ScalingPolicies?: globalThis.ReadonlyArray<ScalingPolicy>;
  readonly NextToken?: string;
};

export const PoliciesType = awsXmlStruct(
  Schema.Struct({
    ScalingPolicies: Schema.optionalKey(
      awsXmlList(Schema.Array(ScalingPolicy), "member", true),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
  }),
);

export type DescribeScalingActivitiesType = {
  readonly ActivityIds?: globalThis.ReadonlyArray<string>;
  readonly AutoScalingGroupName?: string;
  readonly IncludeDeletedGroups?: boolean;
  readonly MaxRecords?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const DescribeScalingActivitiesType = awsXmlStruct(
  Schema.Struct({
    ActivityIds: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
        ),
        "member",
        true,
      ),
    ),
    AutoScalingGroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    IncludeDeletedGroups: Schema.optionalKey(Schema.Boolean),
    MaxRecords: Schema.optionalKey(Schema.Finite),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "member", true),
    ),
  }),
);

export type ActivitiesType = {
  readonly Activities: globalThis.ReadonlyArray<Activity>;
  readonly NextToken?: string;
};

export const ActivitiesType = Schema.Struct({
  Activities: awsXmlList(Schema.Array(Activity), "member", true),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
});

export type ProcessesType = {
  readonly Processes?: globalThis.ReadonlyArray<ProcessType>;
};

export const ProcessesType = awsXmlStruct(
  Schema.Struct({
    Processes: Schema.optionalKey(
      awsXmlList(Schema.Array(ProcessType), "member", true),
    ),
  }),
);

export type DescribeScheduledActionsType = {
  readonly AutoScalingGroupName?: string;
  readonly ScheduledActionNames?: globalThis.ReadonlyArray<string>;
  readonly StartTime?: string;
  readonly EndTime?: string;
  readonly NextToken?: string;
  readonly MaxRecords?: number;
};

export const DescribeScheduledActionsType = awsXmlStruct(
  Schema.Struct({
    AutoScalingGroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    ScheduledActionNames: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(255).annotate({
                expected: "a string with at most 255 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
    StartTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    EndTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
  }),
);

export type ScheduledActionsType = {
  readonly ScheduledUpdateGroupActions?: globalThis.ReadonlyArray<ScheduledUpdateGroupAction>;
  readonly NextToken?: string;
};

export const ScheduledActionsType = awsXmlStruct(
  Schema.Struct({
    ScheduledUpdateGroupActions: Schema.optionalKey(
      awsXmlList(Schema.Array(ScheduledUpdateGroupAction), "member", true),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
  }),
);

export type DescribeTagsType = {
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly NextToken?: string;
  readonly MaxRecords?: number;
};

export const DescribeTagsType = awsXmlStruct(
  Schema.Struct({
    Filters: Schema.optionalKey(
      awsXmlList(Schema.Array(Filter), "member", true),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
    MaxRecords: Schema.optionalKey(Schema.Finite),
  }),
);

export type TagsType = {
  readonly Tags?: globalThis.ReadonlyArray<TagDescription>;
  readonly NextToken?: string;
};

export const TagsType = awsXmlStruct(
  Schema.Struct({
    Tags: Schema.optionalKey(
      awsXmlList(Schema.Array(TagDescription), "member", true),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
  }),
);

export type DescribeTerminationPolicyTypesAnswer = {
  readonly TerminationPolicyTypes?: globalThis.ReadonlyArray<string>;
};

export const DescribeTerminationPolicyTypesAnswer = awsXmlStruct(
  Schema.Struct({
    TerminationPolicyTypes: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(1600).annotate({
                expected: "a string with at most 1600 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
  }),
);

export type DescribeTrafficSourcesRequest = {
  readonly AutoScalingGroupName: string;
  readonly TrafficSourceType?: string;
  readonly NextToken?: string;
  readonly MaxRecords?: number;
};

export const DescribeTrafficSourcesRequest = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  TrafficSourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
  MaxRecords: Schema.optionalKey(Schema.Finite),
});

export type DescribeTrafficSourcesResponse = {
  readonly TrafficSources?: globalThis.ReadonlyArray<TrafficSourceState>;
  readonly NextToken?: string;
};

export const DescribeTrafficSourcesResponse = awsXmlStruct(
  Schema.Struct({
    TrafficSources: Schema.optionalKey(
      awsXmlList(Schema.Array(TrafficSourceState), "member", true),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
  }),
);

export type DescribeWarmPoolType = {
  readonly AutoScalingGroupName: string;
  readonly MaxRecords?: number;
  readonly NextToken?: string;
};

export const DescribeWarmPoolType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  MaxRecords: Schema.optionalKey(Schema.Finite),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
});

export type DescribeWarmPoolAnswer = {
  readonly WarmPoolConfiguration?: WarmPoolConfiguration;
  readonly Instances?: globalThis.ReadonlyArray<Instance>;
  readonly NextToken?: string;
};

export const DescribeWarmPoolAnswer = awsXmlStruct(
  Schema.Struct({
    WarmPoolConfiguration: Schema.optionalKey(WarmPoolConfiguration),
    Instances: Schema.optionalKey(
      awsXmlList(Schema.Array(Instance), "member", true),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
    ),
  }),
);

export type DetachInstancesQuery = {
  readonly InstanceIds?: globalThis.ReadonlyArray<string>;
  readonly AutoScalingGroupName: string;
  readonly ShouldDecrementDesiredCapacity: boolean;
};

export const DetachInstancesQuery = Schema.Struct({
  InstanceIds: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(19).annotate({
              expected: "a string with at most 19 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ShouldDecrementDesiredCapacity: Schema.Boolean,
});

export type DetachInstancesAnswer = {
  readonly Activities?: globalThis.ReadonlyArray<Activity>;
};

export const DetachInstancesAnswer = awsXmlStruct(
  Schema.Struct({
    Activities: Schema.optionalKey(
      awsXmlList(Schema.Array(Activity), "member", true),
    ),
  }),
);

export type DetachLoadBalancerTargetGroupsType = {
  readonly AutoScalingGroupName: string;
  readonly TargetGroupARNs: globalThis.ReadonlyArray<string>;
};

export const DetachLoadBalancerTargetGroupsType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  TargetGroupARNs: awsXmlList(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(511).annotate({
            expected: "a string with at most 511 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    "member",
    true,
  ),
});

export type DetachLoadBalancerTargetGroupsResultType = {
  readonly [x: string]: Schema.Json;
};

export const DetachLoadBalancerTargetGroupsResultType = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DetachLoadBalancersType = {
  readonly AutoScalingGroupName: string;
  readonly LoadBalancerNames: globalThis.ReadonlyArray<string>;
};

export const DetachLoadBalancersType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  LoadBalancerNames: awsXmlList(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    "member",
    true,
  ),
});

export type DetachLoadBalancersResultType = {
  readonly [x: string]: Schema.Json;
};

export const DetachLoadBalancersResultType = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DetachTrafficSourcesType = {
  readonly AutoScalingGroupName: string;
  readonly TrafficSources: globalThis.ReadonlyArray<TrafficSourceIdentifier>;
};

export const DetachTrafficSourcesType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  TrafficSources: awsXmlList(
    Schema.Array(TrafficSourceIdentifier),
    "member",
    true,
  ),
});

export type DetachTrafficSourcesResultType = {
  readonly [x: string]: Schema.Json;
};

export const DetachTrafficSourcesResultType = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DisableMetricsCollectionQuery = {
  readonly AutoScalingGroupName: string;
  readonly Metrics?: globalThis.ReadonlyArray<string>;
};

export const DisableMetricsCollectionQuery = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Metrics: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
});

export type EnableMetricsCollectionQuery = {
  readonly AutoScalingGroupName: string;
  readonly Metrics?: globalThis.ReadonlyArray<string>;
  readonly Granularity: string;
};

export const EnableMetricsCollectionQuery = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Metrics: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  Granularity: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
});

export type EnterStandbyQuery = {
  readonly InstanceIds?: globalThis.ReadonlyArray<string>;
  readonly AutoScalingGroupName: string;
  readonly ShouldDecrementDesiredCapacity: boolean;
};

export const EnterStandbyQuery = Schema.Struct({
  InstanceIds: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(19).annotate({
              expected: "a string with at most 19 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ShouldDecrementDesiredCapacity: Schema.Boolean,
});

export type EnterStandbyAnswer = {
  readonly Activities?: globalThis.ReadonlyArray<Activity>;
};

export const EnterStandbyAnswer = awsXmlStruct(
  Schema.Struct({
    Activities: Schema.optionalKey(
      awsXmlList(Schema.Array(Activity), "member", true),
    ),
  }),
);

export type ExecutePolicyType = {
  readonly AutoScalingGroupName?: string;
  readonly PolicyName: string;
  readonly HonorCooldown?: boolean;
  readonly MetricValue?: number;
  readonly BreachThreshold?: number;
};

export const ExecutePolicyType = Schema.Struct({
  AutoScalingGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  PolicyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  HonorCooldown: Schema.optionalKey(Schema.Boolean),
  MetricValue: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  BreachThreshold: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type ExitStandbyQuery = {
  readonly InstanceIds?: globalThis.ReadonlyArray<string>;
  readonly AutoScalingGroupName: string;
};

export const ExitStandbyQuery = Schema.Struct({
  InstanceIds: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(19).annotate({
              expected: "a string with at most 19 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
});

export type ExitStandbyAnswer = {
  readonly Activities?: globalThis.ReadonlyArray<Activity>;
};

export const ExitStandbyAnswer = awsXmlStruct(
  Schema.Struct({
    Activities: Schema.optionalKey(
      awsXmlList(Schema.Array(Activity), "member", true),
    ),
  }),
);

export type GetPredictiveScalingForecastType = {
  readonly AutoScalingGroupName: string;
  readonly PolicyName: string;
  readonly StartTime: string;
  readonly EndTime: string;
};

export const GetPredictiveScalingForecastType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  PolicyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  StartTime: Schema.String.annotate({ format: "date-time" }),
  EndTime: Schema.String.annotate({ format: "date-time" }),
});

export type GetPredictiveScalingForecastAnswer = {
  readonly LoadForecast: globalThis.ReadonlyArray<LoadForecast>;
  readonly CapacityForecast: CapacityForecast;
  readonly UpdateTime: string;
};

export const GetPredictiveScalingForecastAnswer = Schema.Struct({
  LoadForecast: awsXmlList(Schema.Array(LoadForecast), "member", true),
  CapacityForecast: CapacityForecast,
  UpdateTime: Schema.String.annotate({ format: "date-time" }),
});

export type LaunchInstancesRequest = {
  readonly AutoScalingGroupName: string;
  readonly RequestedCapacity: number;
  readonly ClientToken: string;
  readonly AvailabilityZones?: globalThis.ReadonlyArray<string>;
  readonly AvailabilityZoneIds?: globalThis.ReadonlyArray<string>;
  readonly SubnetIds?: globalThis.ReadonlyArray<string>;
  readonly RetryStrategy?: RetryStrategy;
};

export const LaunchInstancesRequest = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  RequestedCapacity: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ),
  ClientToken: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
      }),
    ),
  AvailabilityZones: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      "member",
      true,
    ),
  ),
  AvailabilityZoneIds: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      "member",
      true,
    ),
  ),
  SubnetIds: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      "member",
      true,
    ),
  ),
  RetryStrategy: Schema.optionalKey(RetryStrategy),
});

export type LaunchInstancesResult = {
  readonly AutoScalingGroupName?: string;
  readonly ClientToken?: string;
  readonly Instances?: globalThis.ReadonlyArray<InstanceCollection>;
  readonly Errors?: globalThis.ReadonlyArray<LaunchInstancesError>;
};

export const LaunchInstancesResult = awsXmlStruct(
  Schema.Struct({
    AutoScalingGroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    ClientToken: Schema.optionalKey(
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
            new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
          }),
        ),
    ),
    Instances: Schema.optionalKey(
      awsXmlList(Schema.Array(InstanceCollection), "member", true),
    ),
    Errors: Schema.optionalKey(
      awsXmlList(Schema.Array(LaunchInstancesError), "member", true),
    ),
  }),
);

export type IdempotentCallInProgressFault = { readonly Message?: string };

export const IdempotentCallInProgressFault = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type IdempotentParameterMismatchError = { readonly Message?: string };

export const IdempotentParameterMismatchError = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type PutAccountSettingType = {
  readonly Name: string;
  readonly Value: string;
};

export const PutAccountSettingType = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
      }),
    ),
});

export type PutAccountSettingAnswer = { readonly [x: string]: Schema.Json };

export const PutAccountSettingAnswer = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type PutLifecycleHookType = {
  readonly LifecycleHookName: string;
  readonly AutoScalingGroupName: string;
  readonly LifecycleTransition?: string;
  readonly RoleARN?: string;
  readonly NotificationTargetARN?: string;
  readonly NotificationMetadata?: string;
  readonly HeartbeatTimeout?: number;
  readonly DefaultResult?: string;
};

export const PutLifecycleHookType = Schema.Struct({
  LifecycleHookName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
      }),
    ),
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  LifecycleTransition: Schema.optionalKey(Schema.String),
  RoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  NotificationTargetARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  NotificationMetadata: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4000).annotate({
          expected: "a string with at most 4000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u007e]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007e]+$",
        }),
      ),
  ),
  HeartbeatTimeout: Schema.optionalKey(Schema.Finite),
  DefaultResult: Schema.optionalKey(Schema.String),
});

export type PutLifecycleHookAnswer = { readonly [x: string]: Schema.Json };

export const PutLifecycleHookAnswer = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type PutNotificationConfigurationType = {
  readonly AutoScalingGroupName: string;
  readonly TopicARN: string;
  readonly NotificationTypes: globalThis.ReadonlyArray<string>;
};

export const PutNotificationConfigurationType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  TopicARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  NotificationTypes: awsXmlList(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    "member",
    true,
  ),
});

export type PutScalingPolicyType = {
  readonly AutoScalingGroupName: string;
  readonly PolicyName: string;
  readonly PolicyType?: string;
  readonly AdjustmentType?: string;
  readonly MinAdjustmentStep?: number;
  readonly MinAdjustmentMagnitude?: number;
  readonly ScalingAdjustment?: number;
  readonly Cooldown?: number;
  readonly MetricAggregationType?: string;
  readonly StepAdjustments?: globalThis.ReadonlyArray<StepAdjustment>;
  readonly EstimatedInstanceWarmup?: number;
  readonly TargetTrackingConfiguration?: TargetTrackingConfiguration;
  readonly Enabled?: boolean;
  readonly PredictiveScalingConfiguration?: PredictiveScalingConfiguration;
};

export const PutScalingPolicyType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  PolicyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  PolicyType: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  AdjustmentType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  MinAdjustmentStep: Schema.optionalKey(Schema.Finite),
  MinAdjustmentMagnitude: Schema.optionalKey(Schema.Finite),
  ScalingAdjustment: Schema.optionalKey(Schema.Finite),
  Cooldown: Schema.optionalKey(Schema.Finite),
  MetricAggregationType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  StepAdjustments: Schema.optionalKey(
    awsXmlList(Schema.Array(StepAdjustment), "member", true),
  ),
  EstimatedInstanceWarmup: Schema.optionalKey(Schema.Finite),
  TargetTrackingConfiguration: Schema.optionalKey(TargetTrackingConfiguration),
  Enabled: Schema.optionalKey(Schema.Boolean),
  PredictiveScalingConfiguration: Schema.optionalKey(
    PredictiveScalingConfiguration,
  ),
});

export type PolicyARNType = {
  readonly PolicyARN?: string;
  readonly Alarms?: globalThis.ReadonlyArray<Alarm>;
};

export const PolicyARNType = awsXmlStruct(
  Schema.Struct({
    PolicyARN: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    Alarms: Schema.optionalKey(awsXmlList(Schema.Array(Alarm), "member", true)),
  }),
);

export type PutScheduledUpdateGroupActionType = {
  readonly AutoScalingGroupName: string;
  readonly ScheduledActionName: string;
  readonly Time?: string;
  readonly StartTime?: string;
  readonly EndTime?: string;
  readonly Recurrence?: string;
  readonly MinSize?: number;
  readonly MaxSize?: number;
  readonly DesiredCapacity?: number;
  readonly TimeZone?: string;
};

export const PutScheduledUpdateGroupActionType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ScheduledActionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Time: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  StartTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  EndTime: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  Recurrence: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  MinSize: Schema.optionalKey(Schema.Finite),
  MaxSize: Schema.optionalKey(Schema.Finite),
  DesiredCapacity: Schema.optionalKey(Schema.Finite),
  TimeZone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
});

export type PutWarmPoolType = {
  readonly AutoScalingGroupName: string;
  readonly MaxGroupPreparedCapacity?: number;
  readonly MinSize?: number;
  readonly PoolState?: WarmPoolState;
  readonly InstanceReusePolicy?: InstanceReusePolicy;
};

export const PutWarmPoolType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  MaxGroupPreparedCapacity: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
    ),
  ),
  MinSize: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ),
  PoolState: Schema.optionalKey(WarmPoolState),
  InstanceReusePolicy: Schema.optionalKey(InstanceReusePolicy),
});

export type PutWarmPoolAnswer = { readonly [x: string]: Schema.Json };

export const PutWarmPoolAnswer = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type RecordLifecycleActionHeartbeatType = {
  readonly LifecycleHookName: string;
  readonly AutoScalingGroupName: string;
  readonly LifecycleActionToken?: string;
  readonly InstanceId?: string;
};

export const RecordLifecycleActionHeartbeatType = Schema.Struct({
  LifecycleHookName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9\\-_\\/]+$",
      }),
    ),
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  LifecycleActionToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(19).annotate({
          expected: "a string with at most 19 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
});

export type RecordLifecycleActionHeartbeatAnswer = {
  readonly [x: string]: Schema.Json;
};

export const RecordLifecycleActionHeartbeatAnswer = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type ScalingProcessQuery = {
  readonly AutoScalingGroupName: string;
  readonly ScalingProcesses?: globalThis.ReadonlyArray<string>;
};

export const ScalingProcessQuery = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ScalingProcesses: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
});

export type RollbackInstanceRefreshType = {
  readonly AutoScalingGroupName: string;
};

export const RollbackInstanceRefreshType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
});

export type RollbackInstanceRefreshAnswer = {
  readonly InstanceRefreshId?: string;
};

export const RollbackInstanceRefreshAnswer = awsXmlStruct(
  Schema.Struct({
    InstanceRefreshId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type IrreversibleInstanceRefreshFault = { readonly message?: string };

export const IrreversibleInstanceRefreshFault = awsXmlStruct(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type SetDesiredCapacityType = {
  readonly AutoScalingGroupName: string;
  readonly DesiredCapacity: number;
  readonly HonorCooldown?: boolean;
};

export const SetDesiredCapacityType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  DesiredCapacity: Schema.Finite,
  HonorCooldown: Schema.optionalKey(Schema.Boolean),
});

export type SetInstanceHealthQuery = {
  readonly InstanceId: string;
  readonly HealthStatus: string;
  readonly ShouldRespectGracePeriod?: boolean;
};

export const SetInstanceHealthQuery = Schema.Struct({
  InstanceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(19).annotate({
        expected: "a string with at most 19 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  HealthStatus: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ShouldRespectGracePeriod: Schema.optionalKey(Schema.Boolean),
});

export type SetInstanceProtectionQuery = {
  readonly InstanceIds: globalThis.ReadonlyArray<string>;
  readonly AutoScalingGroupName: string;
  readonly ProtectedFromScaleIn: boolean;
};

export const SetInstanceProtectionQuery = Schema.Struct({
  InstanceIds: awsXmlList(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(19).annotate({
            expected: "a string with at most 19 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
    "member",
    true,
  ),
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ProtectedFromScaleIn: Schema.Boolean,
});

export type SetInstanceProtectionAnswer = { readonly [x: string]: Schema.Json };

export const SetInstanceProtectionAnswer = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type StartInstanceRefreshType = {
  readonly AutoScalingGroupName: string;
  readonly Strategy?: RefreshStrategy;
  readonly DesiredConfiguration?: DesiredConfiguration;
  readonly Preferences?: RefreshPreferences;
};

export const StartInstanceRefreshType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Strategy: Schema.optionalKey(RefreshStrategy),
  DesiredConfiguration: Schema.optionalKey(DesiredConfiguration),
  Preferences: Schema.optionalKey(RefreshPreferences),
});

export type StartInstanceRefreshAnswer = {
  readonly InstanceRefreshId?: string;
};

export const StartInstanceRefreshAnswer = awsXmlStruct(
  Schema.Struct({
    InstanceRefreshId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    ),
  }),
);

export type TerminateInstanceInAutoScalingGroupType = {
  readonly InstanceId?: string;
  readonly InstanceIds?: globalThis.ReadonlyArray<string>;
  readonly AutoScalingGroupName?: string;
  readonly ShouldDecrementDesiredCapacity: boolean;
};

export const TerminateInstanceInAutoScalingGroupType = Schema.Struct({
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(19).annotate({
          expected: "a string with at most 19 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  InstanceIds: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(19).annotate({
              expected: "a string with at most 19 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      "member",
      true,
    ),
  ),
  AutoScalingGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  ShouldDecrementDesiredCapacity: Schema.Boolean,
});

export type ActivityType = {
  readonly Activity?: Activity;
  readonly Activities?: globalThis.ReadonlyArray<Activity>;
};

export const ActivityType = awsXmlStruct(
  Schema.Struct({
    Activity: Schema.optionalKey(Activity),
    Activities: Schema.optionalKey(
      awsXmlList(Schema.Array(Activity), "member", true),
    ),
  }),
);

export type UpdateAutoScalingGroupType = {
  readonly AutoScalingGroupName: string;
  readonly LaunchConfigurationName?: string;
  readonly LaunchTemplate?: LaunchTemplateSpecification;
  readonly MixedInstancesPolicy?: MixedInstancesPolicy;
  readonly MinSize?: number;
  readonly MaxSize?: number;
  readonly DesiredCapacity?: number;
  readonly DefaultCooldown?: number;
  readonly AvailabilityZones?: globalThis.ReadonlyArray<string>;
  readonly AvailabilityZoneIds?: globalThis.ReadonlyArray<string>;
  readonly HealthCheckType?: string;
  readonly HealthCheckGracePeriod?: number;
  readonly PlacementGroup?: string;
  readonly VPCZoneIdentifier?: string;
  readonly TerminationPolicies?: globalThis.ReadonlyArray<string>;
  readonly NewInstancesProtectedFromScaleIn?: boolean;
  readonly ServiceLinkedRoleARN?: string;
  readonly MaxInstanceLifetime?: number;
  readonly CapacityRebalance?: boolean;
  readonly Context?: string;
  readonly DesiredCapacityType?: string;
  readonly DefaultInstanceWarmup?: number;
  readonly InstanceMaintenancePolicy?: InstanceMaintenancePolicy;
  readonly AvailabilityZoneDistribution?: AvailabilityZoneDistribution;
  readonly AvailabilityZoneImpairmentPolicy?: AvailabilityZoneImpairmentPolicy;
  readonly SkipZonalShiftValidation?: boolean;
  readonly CapacityReservationSpecification?: CapacityReservationSpecification;
  readonly InstanceLifecyclePolicy?: InstanceLifecyclePolicy;
  readonly DeletionProtection?: DeletionProtection;
};

export const UpdateAutoScalingGroupType = Schema.Struct({
  AutoScalingGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  LaunchConfigurationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
  MixedInstancesPolicy: Schema.optionalKey(MixedInstancesPolicy),
  MinSize: Schema.optionalKey(Schema.Finite),
  MaxSize: Schema.optionalKey(Schema.Finite),
  DesiredCapacity: Schema.optionalKey(Schema.Finite),
  DefaultCooldown: Schema.optionalKey(Schema.Finite),
  AvailabilityZones: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  AvailabilityZoneIds: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  HealthCheckType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  HealthCheckGracePeriod: Schema.optionalKey(Schema.Finite),
  PlacementGroup: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  VPCZoneIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  TerminationPolicies: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            }),
          ),
      ),
      "member",
      true,
    ),
  ),
  NewInstancesProtectedFromScaleIn: Schema.optionalKey(Schema.Boolean),
  ServiceLinkedRoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  MaxInstanceLifetime: Schema.optionalKey(Schema.Finite),
  CapacityRebalance: Schema.optionalKey(Schema.Boolean),
  Context: Schema.optionalKey(Schema.String),
  DesiredCapacityType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  DefaultInstanceWarmup: Schema.optionalKey(Schema.Finite),
  InstanceMaintenancePolicy: Schema.optionalKey(InstanceMaintenancePolicy),
  AvailabilityZoneDistribution: Schema.optionalKey(
    AvailabilityZoneDistribution,
  ),
  AvailabilityZoneImpairmentPolicy: Schema.optionalKey(
    AvailabilityZoneImpairmentPolicy,
  ),
  SkipZonalShiftValidation: Schema.optionalKey(Schema.Boolean),
  CapacityReservationSpecification: Schema.optionalKey(
    CapacityReservationSpecification,
  ),
  InstanceLifecyclePolicy: Schema.optionalKey(InstanceLifecyclePolicy),
  DeletionProtection: Schema.optionalKey(DeletionProtection),
});

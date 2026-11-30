// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

type ParameterValues = ReadonlyArray<string>;

const ParameterValues = Schema.Array(Schema.String).annotate({
  identifier: "ParameterValues",
});

interface Target {
  readonly Values: ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "autoscaling";
        readonly resource: "autoscalinggroup";
      }>
    | string
  >;
  readonly Key: string;
}

const Target = Schema.Struct({
  Values: Schema.Array(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("autoscaling"),
            resource: Schema.Literal("autoscalinggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["AutoScalingGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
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
  Key: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]{1,128}$|resource-groups:Name",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]{1,128}$|resource-groups:Name",
    }),
  ),
}).annotate({ identifier: "Target" });

type S3KeyPrefix = string;

const S3KeyPrefix = Schema.String.check(
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "S3KeyPrefix",
  }),
);

type S3Region = string;

const S3Region = Schema.String.check(
  Schema.isMinCodePoints(3).annotate({
    expected: "a string with at least 3 code points",
  }),
).check(
  Schema.isMaxCodePoints(20).annotate({
    expected: "a string with at most 20 code points",
    identifier: "S3Region",
  }),
);

type S3BucketName = string;

const S3BucketName = Schema.String.check(
  Schema.isMinCodePoints(3).annotate({
    expected: "a string with at least 3 code points",
  }),
).check(
  Schema.isMaxCodePoints(63).annotate({
    expected: "a string with at most 63 code points",
    identifier: "S3BucketName",
  }),
);

interface Tag {
  readonly Value: string;
  readonly Key: string;
}

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The value of the tag." })
    .check(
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
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  Key: Schema.String.annotate({ description: "The name of the tag." })
    .check(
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
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
}).annotate({
  description: "Metadata that you assign to your AWS resources.",
  identifier: "Tag",
});

interface Target_1 {
  readonly Values: ReadonlyArray<string>;
  readonly Key: string;
}

const Target_1 = Schema.Struct({
  Values: Schema.Array(Schema.String)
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
  Key: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]{1,128}$|resource-groups:Name",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]{1,128}$|resource-groups:Name",
    }),
  ),
}).annotate({ identifier: "Target_1" });

interface S3OutputLocation {
  readonly OutputS3KeyPrefix?: S3KeyPrefix;
  readonly OutputS3Region?: S3Region;
  readonly OutputS3BucketName?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "s3";
        readonly resource: "bucket";
      }>
    | S3BucketName;
}

const S3OutputLocation = Schema.Struct({
  OutputS3KeyPrefix: Schema.optionalKey(S3KeyPrefix),
  OutputS3Region: Schema.optionalKey(S3Region),
  OutputS3BucketName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("s3"),
            resource: Schema.Literal("bucket"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      S3BucketName,
    ]),
  ),
}).annotate({ identifier: "S3OutputLocation" });

interface S3OutputLocation_1 {
  readonly OutputS3KeyPrefix?: S3KeyPrefix;
  readonly OutputS3Region?: S3Region;
  readonly OutputS3BucketName?: S3BucketName;
}

const S3OutputLocation_1 = Schema.Struct({
  OutputS3KeyPrefix: Schema.optionalKey(S3KeyPrefix),
  OutputS3Region: Schema.optionalKey(S3Region),
  OutputS3BucketName: Schema.optionalKey(S3BucketName),
}).annotate({ identifier: "S3OutputLocation_1" });

interface InstanceAssociationOutputLocation {
  readonly S3Location?: S3OutputLocation;
}

const InstanceAssociationOutputLocation = Schema.Struct({
  S3Location: Schema.optionalKey(S3OutputLocation),
}).annotate({ identifier: "InstanceAssociationOutputLocation" });

interface InstanceAssociationOutputLocation_1 {
  readonly S3Location?: S3OutputLocation_1;
}

const InstanceAssociationOutputLocation_1 = Schema.Struct({
  S3Location: Schema.optionalKey(S3OutputLocation_1),
}).annotate({ identifier: "InstanceAssociationOutputLocation_1" });

export interface AWSAssociationProps {
  readonly AssociationName?: string;
  readonly CalendarNames?: ReadonlyArray<string>;
  readonly ScheduleExpression?: string;
  readonly MaxErrors?: string;
  readonly Parameters?: {
    readonly [x: string]: ParameterValues;
  };
  readonly InstanceId?: string;
  readonly AssociationDispatchAssumeRole?: string;
  readonly WaitForSuccessTimeoutSeconds?: number;
  readonly MaxConcurrency?: string;
  readonly ComplianceSeverity?:
    | "CRITICAL"
    | "HIGH"
    | "MEDIUM"
    | "LOW"
    | "UNSPECIFIED";
  readonly Targets?: ReadonlyArray<Target>;
  readonly SyncCompliance?: "AUTO" | "MANUAL";
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly ScheduleOffset?: number;
  readonly Name:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ssm";
        readonly resource: "document";
      }>
    | string;
  readonly ApplyOnlyAtCronInterval?: boolean;
  readonly DocumentVersion?: string;
  readonly AutomationTargetParameterName?: string;
  readonly Tags?: ReadonlyArray<Tag>;
}

export const AWSAssociationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "ssm",
    resource: "association",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AssociationId"],
  },
);

export const AWSAssociationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AssociationName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the association.",
      }).check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
    ),
    CalendarNames: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        examples: [["calendar1", "calendar2"], ["calendar3"]],
      }),
    ),
    ScheduleExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A Cron or Rate expression that specifies when the association is applied to the target.",
        examples: [
          "cron(0 0 */1 * * ? *)",
          "cron(0 16 ? * TUE *)",
          "rate(30 minutes)",
          "rate(7 days)",
        ],
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
    ),
    MaxErrors: Schema.optionalKey(
      Schema.String.annotate({ examples: ["1%", "10%", "50%", "1"] }).check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]{0,6}|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]{0,6}|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
    ),
    Parameters: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp(".{1,255}", "u")).annotate({
            expected: "a string matching the RegExp .{1,255}",
          }),
        ),
        ParameterValues,
      ).annotate({
        description: "Parameter values that the SSM document uses at runtime.",
      }),
    ),
    InstanceId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the instance that the SSM document is associated with.",
        examples: ["i-0e60836d21cf313c4", "mi-0532c22e49636ee13"],
      }).check(
        Schema.isPattern(
          new globalThis.RegExp("(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp (^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)",
        }),
      ),
    ),
    AssociationDispatchAssumeRole: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A role used by association to take actions on your behalf.",
        examples: [
          "arn:aws:iam::123456789012:role/myAssociationDispatchAssumeRole",
        ],
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+",
          }),
        ),
    ),
    WaitForSuccessTimeoutSeconds: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(15).annotate({
          expected: "a value greater than or equal to 15",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(172800).annotate({
          expected: "a value less than or equal to 172800",
        }),
      ),
    ),
    MaxConcurrency: Schema.optionalKey(
      Schema.String.annotate({ examples: ["1%", "10%", "50%", "1"] }).check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]{0,6}|[1-9][0-9]%|[1-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]{0,6}|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
    ),
    ComplianceSeverity: Schema.optionalKey(
      Schema.Literals(["CRITICAL", "HIGH", "MEDIUM", "LOW", "UNSPECIFIED"]),
    ),
    Targets: Schema.optionalKey(
      Schema.Array(Target)
        .annotate({
          description: "The targets that the SSM document sends commands to.",
        })
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
    ),
    SyncCompliance: Schema.optionalKey(Schema.Literals(["AUTO", "MANUAL"])),
    OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
    ScheduleOffset: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    Name: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ssm"),
            resource: Schema.Literal("document"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Name"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The name of the SSM document.",
        examples: ["AWS-GatherSoftwareInventory", "MyCustomSSMDocument"],
      }).check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,200}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,200}$",
        }),
      ),
    ]),
    ApplyOnlyAtCronInterval: Schema.optionalKey(Schema.Boolean),
    DocumentVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The version of the SSM document to associate with the target.",
      }).check(
        Schema.isPattern(
          new globalThis.RegExp("([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)",
        }),
      ),
    ),
    AutomationTargetParameterName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .annotate({
          description: "A key-value pair to associate with a resource.",
        })
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
    ),
  }),
  AWSAssociationResourceSchema,
);

export interface AWSAssociationOutputs {
  readonly AssociationId?: string;
}

export const AWSAssociationOutputsSchema = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier of the association.",
      examples: [
        "88df7b09-95e8-48c4-a3cb-08c2c20d5110",
        "203dd0ec-0055-4bf0-a872-707f72ef06aa",
      ],
    }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp [0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}",
      }),
    ),
  ),
});

export interface AWSAssociationRequest {
  readonly AssociationName?: string;
  readonly CalendarNames?: ReadonlyArray<string>;
  readonly ScheduleExpression?: string;
  readonly MaxErrors?: string;
  readonly Parameters?: {
    readonly [x: string]: ParameterValues;
  };
  readonly InstanceId?: string;
  readonly AssociationDispatchAssumeRole?: string;
  readonly WaitForSuccessTimeoutSeconds?: number;
  readonly MaxConcurrency?: string;
  readonly ComplianceSeverity?:
    | "CRITICAL"
    | "HIGH"
    | "MEDIUM"
    | "LOW"
    | "UNSPECIFIED";
  readonly Targets?: ReadonlyArray<Target_1>;
  readonly SyncCompliance?: "AUTO" | "MANUAL";
  readonly OutputLocation?: InstanceAssociationOutputLocation_1;
  readonly ScheduleOffset?: number;
  readonly Name: string;
  readonly ApplyOnlyAtCronInterval?: boolean;
  readonly DocumentVersion?: string;
  readonly AutomationTargetParameterName?: string;
  readonly Tags?: ReadonlyArray<Tag>;
}

export const AWSAssociationRequestSchema = Schema.Struct({
  AssociationName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the association.",
    }).check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  CalendarNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      examples: [["calendar1", "calendar2"], ["calendar3"]],
    }),
  ),
  ScheduleExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A Cron or Rate expression that specifies when the association is applied to the target.",
      examples: [
        "cron(0 0 */1 * * ? *)",
        "cron(0 16 ? * TUE *)",
        "rate(30 minutes)",
        "rate(7 days)",
      ],
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.annotate({ examples: ["1%", "10%", "50%", "1"] }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([1-9][0-9]{0,6}|[0]|[1-9][0-9]%|[0-9]%|100%)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([1-9][0-9]{0,6}|[0]|[1-9][0-9]%|[0-9]%|100%)$",
      }),
    ),
  ),
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp(".{1,255}", "u")).annotate({
          expected: "a string matching the RegExp .{1,255}",
        }),
      ),
      ParameterValues,
    ).annotate({
      description: "Parameter values that the SSM document uses at runtime.",
    }),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the instance that the SSM document is associated with.",
      examples: ["i-0e60836d21cf313c4", "mi-0532c22e49636ee13"],
    }).check(
      Schema.isPattern(
        new globalThis.RegExp("(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp (^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)",
      }),
    ),
  ),
  AssociationDispatchAssumeRole: Schema.optionalKey(
    Schema.String.annotate({
      description: "A role used by association to take actions on your behalf.",
      examples: [
        "arn:aws:iam::123456789012:role/myAssociationDispatchAssumeRole",
      ],
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+",
        }),
      ),
  ),
  WaitForSuccessTimeoutSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(15).annotate({
        expected: "a value greater than or equal to 15",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(172800).annotate({
        expected: "a value less than or equal to 172800",
      }),
    ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.annotate({ examples: ["1%", "10%", "50%", "1"] }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([1-9][0-9]{0,6}|[1-9][0-9]%|[1-9]%|100%)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([1-9][0-9]{0,6}|[1-9][0-9]%|[1-9]%|100%)$",
      }),
    ),
  ),
  ComplianceSeverity: Schema.optionalKey(
    Schema.Literals(["CRITICAL", "HIGH", "MEDIUM", "LOW", "UNSPECIFIED"]),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target_1)
      .annotate({
        description: "The targets that the SSM document sends commands to.",
      })
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  SyncCompliance: Schema.optionalKey(Schema.Literals(["AUTO", "MANUAL"])),
  OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation_1),
  ScheduleOffset: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(6).annotate({
        expected: "a value less than or equal to 6",
      }),
    ),
  ),
  Name: Schema.String.annotate({
    description: "The name of the SSM document.",
    examples: ["AWS-GatherSoftwareInventory", "MyCustomSSMDocument"],
  }).check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,200}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,200}$",
    }),
  ),
  ApplyOnlyAtCronInterval: Schema.optionalKey(Schema.Boolean),
  DocumentVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of the SSM document to associate with the target.",
    }).check(
      Schema.isPattern(
        new globalThis.RegExp("([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)",
      }),
    ),
  ),
  AutomationTargetParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "A key-value pair to associate with a resource.",
      })
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
});

/**
 * The AWSAssociationRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSAssociationRelationshipIssues = [
  {
    propertyPath: ["Targets", "*", "Values", "*"],
    sourceType: "AWS::EC2::Instance",
    sourceProperties: [["Id"], ["InstanceId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

export const AWSAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("association"),
});

/**
 * The AWSAssociationResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSAssociationResource<
  Props = AWSAssociationProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ssm";
  readonly resource: "association";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "ssm",
        resource: "association",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get AssociationId(): Required<AWSAssociationOutputs>["AssociationId"] {
    const value: Required<AWSAssociationOutputs>["AssociationId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AssociationId",
        Schema.requiredKey(AWSAssociationOutputsSchema.fields.AssociationId),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSAssociationDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAssociationResource<Props> {
  const resource: AWSAssociationResource<Props> =
    new AWSAssociationResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSAssociation resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSAssociation = Effect.fn("AWSAssociation")(function* (input: {
  logicalId: string;
  props: AWSAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSAssociationPropsSchema)(
    input.props,
  );

  yield* declaration.registerEntity(AWSAssociationResourceTypeSchema, {
    propsSchema: AWSAssociationPropsSchema,
    requestSchema: AWSAssociationRequestSchema,
    outputsSchema: AWSAssociationOutputsSchema,
    props,
  });

  const resource: AWSAssociationResource = createAWSAssociationDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});

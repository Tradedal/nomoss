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

interface AlarmIdentifier {
  readonly Name:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudwatch";
        readonly resource: "alarm";
      }>
    | string;
  readonly Region: string;
}

const AlarmIdentifier = Schema.Struct({
  Name: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cloudwatch"),
          resource: Schema.Literal("alarm"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["AlarmName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The name of the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether this health check is healthy.",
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
  ]),
  Region: Schema.String.annotate({
    description:
      "For the CloudWatch alarm that you want Route 53 health checkers to use to determine whether this health check is healthy, the region that the alarm was created in.",
  }),
}).annotate({
  description:
    "A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.",
  identifier: "AlarmIdentifier",
});

interface HealthCheckTag {
  readonly Key: string;
  readonly Value: string;
}

const HealthCheckTag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "HealthCheckTag",
});

interface AlarmIdentifier_1 {
  readonly Name: string;
  readonly Region: string;
}

const AlarmIdentifier_1 = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name of the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether this health check is healthy.",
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
  Region: Schema.String.annotate({
    description:
      "For the CloudWatch alarm that you want Route 53 health checkers to use to determine whether this health check is healthy, the region that the alarm was created in.",
  }),
}).annotate({
  description:
    "A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.",
  identifier: "AlarmIdentifier_1",
});

export interface AWSHealthCheckProps {
  readonly HealthCheckConfig: {
    readonly AlarmIdentifier?: AlarmIdentifier;
    readonly ChildHealthChecks?: ReadonlyArray<
      | ResourceEntity<{
          readonly provider: "aws";
          readonly service: "route53";
          readonly resource: "healthcheck";
        }>
      | string
    >;
    readonly EnableSNI?: boolean;
    readonly FailureThreshold?: number;
    readonly FullyQualifiedDomainName?: string;
    readonly HealthThreshold?: number;
    readonly InsufficientDataHealthStatus?:
      | "Healthy"
      | "LastKnownStatus"
      | "Unhealthy";
    readonly Inverted?: boolean;
    readonly IPAddress?: string;
    readonly MeasureLatency?: boolean;
    readonly Port?: number;
    readonly Regions?: ReadonlyArray<string>;
    readonly RequestInterval?: number;
    readonly ResourcePath?: string;
    readonly SearchString?: string;
    readonly RoutingControlArn?:
      | ResourceEntity<{
          readonly provider: "aws";
          readonly service: "route53recoverycontrol";
          readonly resource: "routingcontrol";
        }>
      | string;
    readonly Type:
      | "CALCULATED"
      | "CLOUDWATCH_METRIC"
      | "HTTP"
      | "HTTP_STR_MATCH"
      | "HTTPS"
      | "HTTPS_STR_MATCH"
      | "TCP"
      | "RECOVERY_CONTROL";
  };
  readonly HealthCheckTags?: ReadonlyArray<HealthCheckTag>;
}

export const AWSHealthCheckResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "route53",
    resource: "healthcheck",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["HealthCheckConfig", "Type"],
        ["HealthCheckConfig", "MeasureLatency"],
        ["HealthCheckConfig", "RequestInterval"],
      ],
    },
    primaryIdentifier: ["/properties/HealthCheckId"],
  },
);

export const AWSHealthCheckPropsSchema = annotateResourceSchema(
  Schema.Struct({
    HealthCheckConfig: Schema.Struct({
      AlarmIdentifier: Schema.optionalKey(AlarmIdentifier),
      ChildHealthChecks: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Union([
              ResourceReferenceSchema(
                Schema.Struct({
                  provider: Schema.Literal("aws"),
                  service: Schema.Literal("route53"),
                  resource: Schema.Literal("healthcheck"),
                }),
                {
                  value: null,
                  outputs: [
                    {
                      source: ["HealthCheckId"],
                      target: [],
                    },
                  ],
                },
              ).annotate({ expected: "ResourceEntity" }),
            ]),
            Schema.String,
          ]),
        ).check(
          Schema.isMaxLength(256).annotate({
            expected: "a value with a length of at most 256",
          }),
        ),
      ),
      EnableSNI: Schema.optionalKey(Schema.Boolean),
      FailureThreshold: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      FullyQualifiedDomainName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
      HealthThreshold: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(256).annotate({
            expected: "a value less than or equal to 256",
          }),
        ),
      ),
      InsufficientDataHealthStatus: Schema.optionalKey(
        Schema.Literals(["Healthy", "LastKnownStatus", "Unhealthy"]),
      ),
      Inverted: Schema.optionalKey(Schema.Boolean),
      IPAddress: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
        ).check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$",
          }),
        ),
      ),
      MeasureLatency: Schema.optionalKey(Schema.Boolean),
      Port: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      Regions: Schema.optionalKey(
        Schema.Array(Schema.String).check(
          Schema.isMaxLength(64).annotate({
            expected: "a value with a length of at most 64",
          }),
        ),
      ),
      RequestInterval: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
      ResourcePath: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
      SearchString: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
      RoutingControlArn: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("route53recoverycontrol"),
                resource: Schema.Literal("routingcontrol"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["RoutingControlArn"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          ).check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          ),
        ]),
      ),
      Type: Schema.Literals([
        "CALCULATED",
        "CLOUDWATCH_METRIC",
        "HTTP",
        "HTTP_STR_MATCH",
        "HTTPS",
        "HTTPS_STR_MATCH",
        "TCP",
        "RECOVERY_CONTROL",
      ]),
    }).annotate({
      description:
        "A complex type that contains information about the health check.",
    }),
    HealthCheckTags: Schema.optionalKey(
      Schema.Array(HealthCheckTag)
        .annotate({
          description: "An array of key-value pairs to apply to this resource.",
        })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
  }),
  AWSHealthCheckResourceSchema,
);

export interface AWSHealthCheckOutputs {
  readonly HealthCheckId?: string;
}

export const AWSHealthCheckOutputsSchema = Schema.Struct({
  HealthCheckId: Schema.optionalKey(Schema.String),
});

export interface AWSHealthCheckRequest {
  readonly HealthCheckConfig: {
    readonly AlarmIdentifier?: AlarmIdentifier_1;
    readonly ChildHealthChecks?: ReadonlyArray<string>;
    readonly EnableSNI?: boolean;
    readonly FailureThreshold?: number;
    readonly FullyQualifiedDomainName?: string;
    readonly HealthThreshold?: number;
    readonly InsufficientDataHealthStatus?:
      | "Healthy"
      | "LastKnownStatus"
      | "Unhealthy";
    readonly Inverted?: boolean;
    readonly IPAddress?: string;
    readonly MeasureLatency?: boolean;
    readonly Port?: number;
    readonly Regions?: ReadonlyArray<string>;
    readonly RequestInterval?: number;
    readonly ResourcePath?: string;
    readonly SearchString?: string;
    readonly RoutingControlArn?: string;
    readonly Type:
      | "CALCULATED"
      | "CLOUDWATCH_METRIC"
      | "HTTP"
      | "HTTP_STR_MATCH"
      | "HTTPS"
      | "HTTPS_STR_MATCH"
      | "TCP"
      | "RECOVERY_CONTROL";
  };
  readonly HealthCheckTags?: ReadonlyArray<HealthCheckTag>;
}

export const AWSHealthCheckRequestSchema = Schema.Struct({
  HealthCheckConfig: Schema.Struct({
    AlarmIdentifier: Schema.optionalKey(AlarmIdentifier_1),
    ChildHealthChecks: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMaxLength(256).annotate({
          expected: "a value with a length of at most 256",
        }),
      ),
    ),
    EnableSNI: Schema.optionalKey(Schema.Boolean),
    FailureThreshold: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    FullyQualifiedDomainName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    HealthThreshold: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(256).annotate({
          expected: "a value less than or equal to 256",
        }),
      ),
    ),
    InsufficientDataHealthStatus: Schema.optionalKey(
      Schema.Literals(["Healthy", "LastKnownStatus", "Unhealthy"]),
    ),
    Inverted: Schema.optionalKey(Schema.Boolean),
    IPAddress: Schema.optionalKey(
      Schema.String.check(
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$",
        }),
      ),
    ),
    MeasureLatency: Schema.optionalKey(Schema.Boolean),
    Port: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Regions: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMaxLength(64).annotate({
          expected: "a value with a length of at most 64",
        }),
      ),
    ),
    RequestInterval: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    ResourcePath: Schema.optionalKey(
      Schema.String.check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    SearchString: Schema.optionalKey(
      Schema.String.check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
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
    Type: Schema.Literals([
      "CALCULATED",
      "CLOUDWATCH_METRIC",
      "HTTP",
      "HTTP_STR_MATCH",
      "HTTPS",
      "HTTPS_STR_MATCH",
      "TCP",
      "RECOVERY_CONTROL",
    ]),
  }).annotate({
    description:
      "A complex type that contains information about the health check.",
  }),
  HealthCheckTags: Schema.optionalKey(
    Schema.Array(HealthCheckTag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
});

/**
 * The AWSHealthCheckRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSHealthCheckRelationshipIssues = [
  {
    propertyPath: ["HealthCheckConfig", "IPAddress"],
    sourceType: "AWS::EC2::EIP",
    sourceProperties: [["PublicIp"], ["AllocationId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

export const AWSHealthCheckResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("route53"),
  resource: Schema.Literal("healthcheck"),
});

/**
 * The AWSHealthCheckResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSHealthCheckResource<
  Props = AWSHealthCheckProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "route53";
  readonly resource: "healthcheck";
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
        service: "route53",
        resource: "healthcheck",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get HealthCheckId(): Required<AWSHealthCheckOutputs>["HealthCheckId"] {
    const value: Required<AWSHealthCheckOutputs>["HealthCheckId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "HealthCheckId",
        Schema.requiredKey(AWSHealthCheckOutputsSchema.fields.HealthCheckId),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSHealthCheckDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHealthCheckResource<Props> {
  const resource: AWSHealthCheckResource<Props> =
    new AWSHealthCheckResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSHealthCheck resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSHealthCheck = Effect.fn("AWSHealthCheck")(function* (input: {
  logicalId: string;
  props: AWSHealthCheckProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSHealthCheckPropsSchema)(
    input.props,
  );

  yield* declaration.registerEntity(AWSHealthCheckResourceTypeSchema, {
    propsSchema: AWSHealthCheckPropsSchema,
    requestSchema: AWSHealthCheckRequestSchema,
    outputsSchema: AWSHealthCheckOutputsSchema,
    props,
  });

  const resource: AWSHealthCheckResource = createAWSHealthCheckDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});

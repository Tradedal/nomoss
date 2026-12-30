// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$",
    "u",
  ),
);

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
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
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

const ResourceInputAlternatives = Schema.Literals([
  "Healthy",
  "LastKnownStatus",
  "Unhealthy",
]);

const ResourceInputItems = Schema.Array(Schema.String).check(
  Schema.isMaxLength(64),
);

const ResourceInputAlternatives_1 = Schema.Literals([
  "CALCULATED",
  "CLOUDWATCH_METRIC",
  "HTTP",
  "HTTP_STR_MATCH",
  "HTTPS",
  "HTTPS_STR_MATCH",
  "TCP",
  "RECOVERY_CONTROL",
]);

const HealthCheckTag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "HealthCheckTag",
});

const ResourceInputItems_1 = Schema.Array(HealthCheckTag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

const AlarmIdentifier_1 = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name of the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether this health check is healthy.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Region: Schema.String.annotate({
    description:
      "For the CloudWatch alarm that you want Route 53 health checkers to use to determine whether this health check is healthy, the region that the alarm was created in.",
  }),
}).annotate({
  description:
    "A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.",
  identifier: "AlarmIdentifier_1",
});

export type AWSHealthCheckProps = typeof AWSHealthCheckPropsSchema.Type;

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
        ).check(Schema.isMaxLength(256)),
      ),
      EnableSNI: Schema.optionalKey(Schema.Boolean),
      FailureThreshold: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(10),
        ),
      ),
      FullyQualifiedDomainName: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(255)),
      ),
      HealthThreshold: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(256),
        ),
      ),
      InsufficientDataHealthStatus: Schema.optionalKey(
        ResourceInputAlternatives,
      ),
      Inverted: Schema.optionalKey(Schema.Boolean),
      IPAddress: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(45), resourcePattern_1),
      ),
      MeasureLatency: Schema.optionalKey(Schema.Boolean),
      Port: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(65535),
        ),
      ),
      Regions: Schema.optionalKey(ResourceInputItems),
      RequestInterval: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(10),
          Schema.isLessThanOrEqualTo(30),
        ),
      ),
      ResourcePath: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(255)),
      ),
      SearchString: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(255)),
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
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(255),
          ),
        ]),
      ),
      Type: ResourceInputAlternatives_1,
    }).annotate({
      description:
        "A complex type that contains information about the health check.",
    }),
    HealthCheckTags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSHealthCheckResourceSchema,
);

export type AWSHealthCheckOutputs = typeof AWSHealthCheckOutputsSchema.Type;

export const AWSHealthCheckOutputsSchema = Schema.Struct({
  HealthCheckId: Schema.optionalKey(Schema.String),
});

export type AWSHealthCheckRequest = typeof AWSHealthCheckRequestSchema.Type;

export const AWSHealthCheckRequestSchema = Schema.Struct({
  HealthCheckConfig: Schema.Struct({
    AlarmIdentifier: Schema.optionalKey(AlarmIdentifier_1),
    ChildHealthChecks: Schema.optionalKey(
      Schema.Array(Schema.String).check(Schema.isMaxLength(256)),
    ),
    EnableSNI: Schema.optionalKey(Schema.Boolean),
    FailureThreshold: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(10),
      ),
    ),
    FullyQualifiedDomainName: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(255)),
    ),
    HealthThreshold: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(256),
      ),
    ),
    InsufficientDataHealthStatus: Schema.optionalKey(ResourceInputAlternatives),
    Inverted: Schema.optionalKey(Schema.Boolean),
    IPAddress: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(45), resourcePattern_1),
    ),
    MeasureLatency: Schema.optionalKey(Schema.Boolean),
    Port: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ),
    Regions: Schema.optionalKey(ResourceInputItems),
    RequestInterval: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(10),
        Schema.isLessThanOrEqualTo(30),
      ),
    ),
    ResourcePath: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(255)),
    ),
    SearchString: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(255)),
    ),
    RoutingControlArn: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ),
    Type: ResourceInputAlternatives_1,
  }).annotate({
    description:
      "A complex type that contains information about the health check.",
  }),
  HealthCheckTags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSHealthCheckRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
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

/**
 * The AWSHealthCheckResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSHealthCheckResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53"),
  resource: Schema.tag("healthcheck"),
});

/**
 * The AWSHealthCheckResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSHealthCheckResource<
  Props = AWSHealthCheckProps,
> extends ResourceDeclaration<
  typeof AWSHealthCheckResourceTypeSchema.Type,
  Props
> {
  /**
   * The HealthCheckId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HealthCheckId() {
    return this.readOutput(
      "HealthCheckId",
      Schema.requiredKey(AWSHealthCheckOutputsSchema.fields.HealthCheckId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSHealthCheckOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSHealthCheckOutputsSchema.fields, name);
  }
}

/**
 * The createAWSHealthCheckDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSHealthCheckDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSHealthCheckResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHealthCheckResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSHealthCheckResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSHealthCheckResource(fields);
}

/**
 * The AWSHealthCheck function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSHealthCheck = Effect.fn("AWSHealthCheck")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSHealthCheckProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSHealthCheckPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSHealthCheckResourceTypeSchema,
    {
      propsSchema: AWSHealthCheckPropsSchema,
      requestSchema: AWSHealthCheckRequestSchema,
      outputsSchema: AWSHealthCheckOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSHealthCheckResource = createAWSHealthCheckDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

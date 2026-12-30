// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the query header to inspect.",
  }),
}).annotate({
  description:
    "Inspect a single header. Provide the name of the header to inspect, for example, User-Agent or Referer. This setting isn't case sensitive.",
});

const FieldToMatch = Schema.Struct({
  Method: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "Inspect the HTTP method. The method indicates the type of operation that the request is asking the origin to perform. ",
    }),
  ),
  QueryString: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "Inspect the query string. This is the part of a URL that appears after a ? character, if any. ",
    }),
  ),
  SingleHeader: Schema.optionalKey(ResourceInputProperties),
  UriPath: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "Inspect the request URI path. This is the part of a web request that identifies a resource, for example, /images/daily-ad.jpg. ",
    }),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "FieldToMatch",
});

const Condition = Schema.Struct({
  ActionCondition: Schema.optionalKey(
    Schema.Struct({
      Action: Schema.Literals([
        "ALLOW",
        "BLOCK",
        "COUNT",
        "CAPTCHA",
        "CHALLENGE",
        "MONETIZE",
        "EXCLUDED_AS_COUNT",
      ]).annotate({
        description:
          "Logic to apply to the filtering conditions. You can specify that, in order to satisfy the filter, a log must match all conditions or must match at least one condition.",
      }),
    }).annotate({ description: "A single action condition." }),
  ),
  LabelNameCondition: Schema.optionalKey(
    Schema.Struct({
      LabelName: Schema.String.annotate({
        description:
          "The label name that a log record must contain in order to meet the condition. This must be a fully qualified label name. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. ",
      }),
    }).annotate({ description: "A single label name condition." }),
  ),
}).annotate({ identifier: "Condition" });

const Filter = Schema.Struct({
  Behavior: Schema.Literals(["KEEP", "DROP"]).annotate({
    description:
      "How to handle logs that satisfy the filter's conditions and requirement. ",
  }),
  Conditions: Schema.Array(Condition)
    .annotate({ description: "Match conditions for the filter." })
    .check(Schema.isMinLength(1)),
  Requirement: Schema.Literals(["MEETS_ALL", "MEETS_ANY"]).annotate({
    description:
      "Logic to apply to the filtering conditions. You can specify that, in order to satisfy the filter, a log must match all conditions or must match at least one condition.",
  }),
}).annotate({ identifier: "Filter" });

const ResourceInputProperties_1 = Schema.Struct({
  DefaultBehavior: Schema.Literals(["KEEP", "DROP"]).annotate({
    description:
      "Default handling for logs that don't match any of the specified filtering conditions.",
  }),
  Filters: Schema.Array(Filter)
    .annotate({
      description: "The filters that you want to apply to the logs.",
    })
    .check(Schema.isMinLength(1)),
}).annotate({
  description:
    "Filtering that specifies which web requests are kept in the logs and which are dropped. You can filter on the rule action and on the web request labels that were applied by matching rules during web ACL evaluation.",
});

const FieldToMatch_1 = Schema.Struct({
  Method: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "Inspect the HTTP method. The method indicates the type of operation that the request is asking the origin to perform. ",
    }),
  ),
  QueryString: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "Inspect the query string. This is the part of a URL that appears after a ? character, if any. ",
    }),
  ),
  SingleHeader: Schema.optionalKey(ResourceInputProperties),
  UriPath: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "Inspect the request URI path. This is the part of a web request that identifies a resource, for example, /images/daily-ad.jpg. ",
    }),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "FieldToMatch_1",
});

export type AWSLoggingConfigurationProps =
  typeof AWSLoggingConfigurationPropsSchema.Type;

export const AWSLoggingConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wafv2",
    resource: "loggingconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceArn"]],
    },
    primaryIdentifier: ["/properties/ResourceArn"],
  });

export const AWSLoggingConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ResourceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("wafv2"),
            resource: Schema.Literal("webacl"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the web ACL that you want to associate with LogDestinationConfigs.",
      }),
    ]),
    LogDestinationConfigs: Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("kinesisfirehose"),
              resource: Schema.Literal("deliverystream"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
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
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ).annotate({
      description:
        "The Amazon Resource Names (ARNs) of the logging destinations that you want to associate with the web ACL.",
    }),
    RedactedFields: Schema.optionalKey(
      Schema.Array(FieldToMatch).annotate({
        description:
          "The parts of the request that you want to keep out of the logs. For example, if you redact the HEADER field, the HEADER field in the firehose will be xxx.",
      }),
    ),
    LoggingFilter: Schema.optionalKey(ResourceInputProperties_1),
  }),
  AWSLoggingConfigurationResourceSchema,
);

export type AWSLoggingConfigurationOutputs =
  typeof AWSLoggingConfigurationOutputsSchema.Type;

export const AWSLoggingConfigurationOutputsSchema = Schema.Struct({
  ManagedByFirewallManager: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the logging configuration was created by AWS Firewall Manager, as part of an AWS WAF policy configuration. If true, only Firewall Manager can modify or delete the configuration.",
    }),
  ),
  ResourceArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the web ACL that you want to associate with LogDestinationConfigs.",
  }),
});

export type AWSLoggingConfigurationRequest =
  typeof AWSLoggingConfigurationRequestSchema.Type;

export const AWSLoggingConfigurationRequestSchema = Schema.Struct({
  ResourceArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the web ACL that you want to associate with LogDestinationConfigs.",
  }),
  LogDestinationConfigs: Schema.Array(Schema.String).annotate({
    description:
      "The Amazon Resource Names (ARNs) of the logging destinations that you want to associate with the web ACL.",
  }),
  RedactedFields: Schema.optionalKey(
    Schema.Array(FieldToMatch_1).annotate({
      description:
        "The parts of the request that you want to keep out of the logs. For example, if you redact the HEADER field, the HEADER field in the firehose will be xxx.",
    }),
  ),
  LoggingFilter: Schema.optionalKey(ResourceInputProperties_1),
});

/**
 * The AWSLoggingConfigurationRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSLoggingConfigurationRelationshipIssues = [
  {
    propertyPath: ["LogDestinationConfigs", "*"],
    sourceType: "AWS::Logs::LogGroup",
    sourceProperties: [["Arn"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSLoggingConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLoggingConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wafv2"),
  resource: Schema.tag("loggingconfiguration"),
});

/**
 * The AWSLoggingConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLoggingConfigurationResource<
  Props = AWSLoggingConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSLoggingConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ManagedByFirewallManager getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ManagedByFirewallManager() {
    return this.readOutput(
      "ManagedByFirewallManager",
      Schema.requiredKey(
        AWSLoggingConfigurationOutputsSchema.fields.ManagedByFirewallManager,
      ),
    );
  }
  /**
   * The ResourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceArn() {
    return this.readOutput(
      "ResourceArn",
      AWSLoggingConfigurationOutputsSchema.fields.ResourceArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLoggingConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSLoggingConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLoggingConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLoggingConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLoggingConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLoggingConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLoggingConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLoggingConfigurationResource(fields);
}

/**
 * The AWSLoggingConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLoggingConfiguration = Effect.fn("AWSLoggingConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLoggingConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSLoggingConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLoggingConfigurationResourceTypeSchema,
      {
        propsSchema: AWSLoggingConfigurationPropsSchema,
        requestSchema: AWSLoggingConfigurationRequestSchema,
        outputsSchema: AWSLoggingConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLoggingConfigurationResource =
      createAWSLoggingConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-z]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-z]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:eks:[-a-z0-9]+:[0-9]{12}:cluster\\/.+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:aps:[-a-z0-9]+:[0-9]{12}:workspace\\/.+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z][-.0-9A-Z_a-z]*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^s-[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):aps:[a-z0-9-]+:[0-9]+:scraper\\/s-[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):iam::[0-9]{12}:role\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const ScraperComponentType = Schema.Literals([
  "SERVICE_DISCOVERY",
  "COLLECTOR",
  "EXPORTER",
]).annotate({
  description: "Type of scraper component",
  identifier: "ScraperComponentType",
});

const ComponentConfig = Schema.Struct({
  Options: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
}).annotate({ identifier: "ComponentConfig" });

const ScraperComponent = Schema.Struct({
  Type: ScraperComponentType,
  Config: Schema.optionalKey(ComponentConfig),
}).annotate({ identifier: "ScraperComponent" });

const CloudWatchLogDestination = Schema.Struct({
  LogGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "ARN of the CloudWatch log group",
    }).check(Schema.isMaxCodePoints(512)),
  ),
}).annotate({
  description: "Represents a cloudwatch logs destination for scraper logging",
  identifier: "CloudWatchLogDestination",
});

const ScraperLoggingDestination = Schema.Struct({
  CloudWatchLogs: Schema.optionalKey(CloudWatchLogDestination),
}).annotate({
  description: "Destination for scraper logging",
  identifier: "ScraperLoggingDestination",
});

const ScraperLoggingConfiguration = Schema.Struct({
  ScraperComponents: Schema.Array(ScraperComponent).check(
    Schema.isMinLength(1),
    Schema.isUnique(),
  ),
  LoggingDestination: ScraperLoggingDestination,
}).annotate({
  description: "Configuration for scraper logging",
  identifier: "ScraperLoggingConfiguration",
});

const ScrapeConfiguration = Schema.Union(
  [
    Schema.Struct({
      ConfigurationBlob: Schema.String.annotate({
        description:
          "Prometheus compatible scrape configuration in base64 encoded blob format",
      }),
    }).annotate({ description: "Scraper configuration" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ScrapeConfiguration" });

const RoleConfiguration = Schema.Struct({
  SourceRoleArn: Schema.optionalKey(
    Schema.String.annotate({ description: "IAM Role in source account" }),
  ),
  TargetRoleArn: Schema.optionalKey(
    Schema.String.annotate({ description: "IAM Role in the target account" }),
  ),
}).annotate({
  description: "Role configuration",
  identifier: "RoleConfiguration",
});

const SecurityGroupId = Schema.String.annotate({
  description: "ID of a security group",
}).check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^sg-[0-9a-z]+$",
    identifier: "SecurityGroupId",
  }),
);

const SubnetId = Schema.String.annotate({
  description: "ID of a subnet",
}).check(
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^subnet-[0-9a-z]+$",
    identifier: "SubnetId",
  }),
);

const Source = Schema.Union(
  [
    Schema.Struct({
      EksConfiguration: Schema.Struct({
        ClusterArn: Schema.String.annotate({
          description: "ARN of an EKS cluster",
        }).check(resourcePattern_4),
        SecurityGroupIds: Schema.optionalKey(
          Schema.Array(SecurityGroupId).annotate({
            description: "List of security group IDs",
          }),
        ),
        SubnetIds: Schema.Array(SubnetId).annotate({
          description: "List of subnet IDs",
        }),
      }).annotate({ description: "Configuration for EKS metrics source" }),
      VpcConfiguration: Schema.optionalKey(
        Schema.Struct({
          SecurityGroupIds: Schema.Array(SecurityGroupId).annotate({
            description: "List of security group IDs",
          }),
          SubnetIds: Schema.Array(SubnetId).annotate({
            description: "List of subnet IDs",
          }),
        }).annotate({ description: "Configuration for VPC metrics source" }),
      ),
    }).annotate({ description: "Scraper metrics source" }),
    Schema.Struct({
      EksConfiguration: Schema.optionalKey(
        Schema.Struct({
          ClusterArn: Schema.String.annotate({
            description: "ARN of an EKS cluster",
          }).check(resourcePattern_4),
          SecurityGroupIds: Schema.optionalKey(
            Schema.Array(SecurityGroupId).annotate({
              description: "List of security group IDs",
            }),
          ),
          SubnetIds: Schema.Array(SubnetId).annotate({
            description: "List of subnet IDs",
          }),
        }).annotate({ description: "Configuration for EKS metrics source" }),
      ),
      VpcConfiguration: Schema.Struct({
        SecurityGroupIds: Schema.Array(SecurityGroupId).annotate({
          description: "List of security group IDs",
        }),
        SubnetIds: Schema.Array(SubnetId).annotate({
          description: "List of subnet IDs",
        }),
      }).annotate({ description: "Configuration for VPC metrics source" }),
    }).annotate({ description: "Scraper metrics source" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Source" });

const Destination = Schema.Union(
  [
    Schema.Struct({
      AmpConfiguration: Schema.Struct({
        WorkspaceArn: Schema.String.annotate({
          description: "ARN of an Amazon Managed Prometheus workspace",
        }).check(resourcePattern_5),
      }).annotate({
        description:
          "Configuration for Amazon Managed Prometheus metrics destination",
      }),
    }).annotate({ description: "Scraper metrics destination" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Destination" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

const ComponentConfig_1 = Schema.Struct({
  Options: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
}).annotate({ identifier: "ComponentConfig_1" });

const ScraperComponent_1 = Schema.Struct({
  Type: ScraperComponentType,
  Config: Schema.optionalKey(ComponentConfig_1),
}).annotate({ identifier: "ScraperComponent_1" });

const ScraperLoggingConfiguration_1 = Schema.Struct({
  ScraperComponents: Schema.Array(ScraperComponent_1).check(
    Schema.isMinLength(1),
    Schema.isUnique(),
  ),
  LoggingDestination: ScraperLoggingDestination,
}).annotate({
  description: "Configuration for scraper logging",
  identifier: "ScraperLoggingConfiguration_1",
});

export type AWSScraperProps = typeof AWSScraperPropsSchema.Type;

export const AWSScraperResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "aps",
  resource: "scraper",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Source"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSScraperPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Alias: Schema.optionalKey(
      Schema.String.annotate({ description: "Scraper alias." }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(100),
        resourcePattern_6,
      ),
    ),
    ScraperLoggingConfiguration: Schema.optionalKey(
      ScraperLoggingConfiguration,
    ),
    ScrapeConfiguration: ScrapeConfiguration,
    RoleConfiguration: Schema.optionalKey(RoleConfiguration),
    Source: Source,
    Destination: Destination,
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSScraperResourceSchema,
);

export type AWSScraperOutputs = typeof AWSScraperOutputsSchema.Type;

export const AWSScraperOutputsSchema = Schema.Struct({
  ScraperId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Required to identify a specific scraper.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_7,
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Scraper ARN." }).check(
      resourcePattern_8,
    ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "IAM role ARN for the scraper.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_9,
    ),
  ),
});

export type AWSScraperRequest = typeof AWSScraperRequestSchema.Type;

export const AWSScraperRequestSchema = Schema.Struct({
  Alias: Schema.optionalKey(
    Schema.String.annotate({ description: "Scraper alias." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_6,
    ),
  ),
  ScraperLoggingConfiguration: Schema.optionalKey(
    ScraperLoggingConfiguration_1,
  ),
  ScrapeConfiguration: ScrapeConfiguration,
  RoleConfiguration: Schema.optionalKey(RoleConfiguration),
  Source: Source,
  Destination: Destination,
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSScraperResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSScraperResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("aps"),
  resource: Schema.tag("scraper"),
});

/**
 * The AWSScraperResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSScraperResource<
  Props = AWSScraperProps,
> extends ResourceDeclaration<typeof AWSScraperResourceTypeSchema.Type, Props> {
  /**
   * The ScraperId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ScraperId() {
    return this.readOutput(
      "ScraperId",
      Schema.requiredKey(AWSScraperOutputsSchema.fields.ScraperId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSScraperOutputsSchema.fields.Arn),
    );
  }
  /**
   * The RoleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RoleArn() {
    return this.readOutput(
      "RoleArn",
      Schema.requiredKey(AWSScraperOutputsSchema.fields.RoleArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSScraperOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSScraperOutputsSchema.fields, name);
  }
}

/**
 * The createAWSScraperDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSScraperDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSScraperResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSScraperResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSScraperResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSScraperResource(fields);
}

/**
 * The AWSScraper function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSScraper = Effect.fn("AWSScraper")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSScraperProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSScraperPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSScraperResourceTypeSchema,
    {
      propsSchema: AWSScraperPropsSchema,
      requestSchema: AWSScraperRequestSchema,
      outputsSchema: AWSScraperOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSScraperResource = createAWSScraperDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):[0-9]{12}:[A-Za-z0-9/][A-Za-z0-9:_/+.-]{0,1023}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\S{1,255}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):iam::[0-9]{12}:role\\/(([^\\/][\\x21-\\x7E]+\\/){1,511})?[A-Za-z0-9_+=,.@-]{1,64}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_+=,.@\\-]{1,64}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(s3:\\/\\/)?[a-z0-9][a-z0-9.-]{1,61}[a-z0-9](\\/.*)?$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{1,59}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^((arn:aws(-[^:]+)?:kms:[a-zA-Z0-9-]*:[0-9]{12}:((key\\/[a-zA-Z0-9-]{36})|(alias\\/[a-zA-Z0-9-_/]+)))|([a-zA-Z0-9-]{36})|(alias\\/[a-zA-Z0-9-_/]+))$",
    "u",
  ),
);

const AssociatedSystem = Schema.Struct({
  SystemArn: Schema.String.annotate({ description: "The system ARN." }).check(
    resourcePattern_1,
  ),
  UserJourneyIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_2))
      .annotate({
        description: "User journey IDs associated with this system.",
      })
      .check(Schema.isMaxLength(50)),
  ),
}).annotate({ identifier: "AssociatedSystem" });

const CrossAccountRoleConfiguration = Schema.Struct({
  CrossAccountRoleArn: Schema.String.annotate({
    description: "ARN of the cross-account IAM role.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
  ExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "External ID for cross-account access.",
    }),
  ),
}).annotate({ identifier: "CrossAccountRoleConfiguration" });

const PermissionModel = Schema.Struct({
  InvokerRoleName: Schema.String.annotate({
    description: "Name of the invoker IAM role.",
  }).check(resourcePattern_4),
  CrossAccountRoleArns: Schema.optionalKey(
    Schema.Array(CrossAccountRoleConfiguration)
      .annotate({ description: "Cross-account role ARNs." })
      .check(Schema.isMaxLength(10)),
  ),
}).annotate({ identifier: "PermissionModel" });

const S3ReportOutputConfiguration = Schema.Struct({
  BucketPath: Schema.String.annotate({
    description: "S3 bucket path where reports will be written.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(512),
    resourcePattern_5,
  ),
  BucketOwner: Schema.String.annotate({
    description: "Account ID of the bucket owner.",
  }).check(resourcePattern_6),
}).annotate({
  description: "S3 configuration for report output.",
  identifier: "S3ReportOutputConfiguration",
});

const ReportOutputConfiguration = Schema.Union(
  [
    Schema.Struct({ S3: S3ReportOutputConfiguration }).annotate({
      description: "Configuration for a report output destination.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ReportOutputConfiguration" });

const ServiceReportConfiguration = Schema.Struct({
  ReportOutput: Schema.Array(ReportOutputConfiguration)
    .annotate({ description: "Output destinations for generated reports." })
    .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
}).annotate({
  description: "Configuration for automatic report generation on a Service.",
  identifier: "ServiceReportConfiguration",
});

const ResourceTag = Schema.Struct({
  Key: Schema.String.annotate({ description: "Tag key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Values: Schema.Array(Schema.String)
    .annotate({ description: "Tag values." })
    .check(Schema.isMinLength(0), Schema.isMaxLength(10)),
}).annotate({ identifier: "ResourceTag" });

const EksSource = Schema.Struct({
  ClusterArn: Schema.String.annotate({
    description: "ARN of the EKS cluster.",
  }).check(resourcePattern_1),
  Namespaces: Schema.Array(Schema.String)
    .annotate({ description: "EKS namespaces." })
    .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
}).annotate({ identifier: "EksSource" });

const ResourceConfiguration = Schema.Union(
  [
    Schema.Struct({
      ResourceTags: Schema.Array(ResourceTag)
        .annotate({ description: "Resource tags to discover resources." })
        .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
      CfnStackArn: Schema.optionalKey(
        Schema.String.annotate({
          description: "ARN of a CloudFormation stack.",
        }).check(resourcePattern_1),
      ),
      TfStateFileUrl: Schema.optionalKey(
        Schema.String.annotate({
          description: "URL of a Terraform state file.",
        }),
      ),
      Eks: Schema.optionalKey(EksSource),
      DesignFileS3Url: Schema.optionalKey(
        Schema.String.annotate({ description: "S3 URL of a design file." }),
      ),
    }).annotate({
      description:
        "Resource configuration for an input source. Provide exactly one field.",
    }),
    Schema.Struct({
      ResourceTags: Schema.optionalKey(
        Schema.Array(ResourceTag)
          .annotate({ description: "Resource tags to discover resources." })
          .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
      ),
      CfnStackArn: Schema.String.annotate({
        description: "ARN of a CloudFormation stack.",
      }).check(resourcePattern_1),
      TfStateFileUrl: Schema.optionalKey(
        Schema.String.annotate({
          description: "URL of a Terraform state file.",
        }),
      ),
      Eks: Schema.optionalKey(EksSource),
      DesignFileS3Url: Schema.optionalKey(
        Schema.String.annotate({ description: "S3 URL of a design file." }),
      ),
    }).annotate({
      description:
        "Resource configuration for an input source. Provide exactly one field.",
    }),
    Schema.Struct({
      ResourceTags: Schema.optionalKey(
        Schema.Array(ResourceTag)
          .annotate({ description: "Resource tags to discover resources." })
          .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
      ),
      CfnStackArn: Schema.optionalKey(
        Schema.String.annotate({
          description: "ARN of a CloudFormation stack.",
        }).check(resourcePattern_1),
      ),
      TfStateFileUrl: Schema.String.annotate({
        description: "URL of a Terraform state file.",
      }),
      Eks: Schema.optionalKey(EksSource),
      DesignFileS3Url: Schema.optionalKey(
        Schema.String.annotate({ description: "S3 URL of a design file." }),
      ),
    }).annotate({
      description:
        "Resource configuration for an input source. Provide exactly one field.",
    }),
    Schema.Struct({
      ResourceTags: Schema.optionalKey(
        Schema.Array(ResourceTag)
          .annotate({ description: "Resource tags to discover resources." })
          .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
      ),
      CfnStackArn: Schema.optionalKey(
        Schema.String.annotate({
          description: "ARN of a CloudFormation stack.",
        }).check(resourcePattern_1),
      ),
      TfStateFileUrl: Schema.optionalKey(
        Schema.String.annotate({
          description: "URL of a Terraform state file.",
        }),
      ),
      Eks: EksSource,
      DesignFileS3Url: Schema.optionalKey(
        Schema.String.annotate({ description: "S3 URL of a design file." }),
      ),
    }).annotate({
      description:
        "Resource configuration for an input source. Provide exactly one field.",
    }),
    Schema.Struct({
      ResourceTags: Schema.optionalKey(
        Schema.Array(ResourceTag)
          .annotate({ description: "Resource tags to discover resources." })
          .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
      ),
      CfnStackArn: Schema.optionalKey(
        Schema.String.annotate({
          description: "ARN of a CloudFormation stack.",
        }).check(resourcePattern_1),
      ),
      TfStateFileUrl: Schema.optionalKey(
        Schema.String.annotate({
          description: "URL of a Terraform state file.",
        }),
      ),
      Eks: Schema.optionalKey(EksSource),
      DesignFileS3Url: Schema.String.annotate({
        description: "S3 URL of a design file.",
      }),
    }).annotate({
      description:
        "Resource configuration for an input source. Provide exactly one field.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ResourceConfiguration" });

const InputSourceDefinition = Schema.Struct({
  ResourceConfiguration: ResourceConfiguration,
}).annotate({
  description: "An input source for the service.",
  identifier: "InputSourceDefinition",
});

const AssertionDefinition = Schema.Struct({
  Text: Schema.String.annotate({
    description: "The text of the assertion.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
}).annotate({
  description: "An assertion about the service's resilience posture.",
  identifier: "AssertionDefinition",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The tag value." }).check(
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the service.",
  }).check(resourcePattern_7),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the service.",
    }).check(Schema.isMaxCodePoints(615)),
  ),
  Regions: Schema.Array(Schema.String.check(resourcePattern_8))
    .annotate({ description: "AWS regions for the service." })
    .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
  AssociatedSystems: Schema.optionalKey(
    Schema.Array(AssociatedSystem)
      .annotate({ description: "Systems associated with this service." })
      .check(Schema.isMaxLength(1000)),
  ),
  PolicyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the resilience policy to associate.",
    }).check(resourcePattern_1),
  ),
  PermissionModel: Schema.optionalKey(PermissionModel),
  DependencyDiscovery: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED", "INITIALIZING"]).annotate({
      description: "Dependency discovery state.",
    }),
  ),
  ReportConfiguration: Schema.optionalKey(ServiceReportConfiguration),
  InputSources: Schema.optionalKey(
    Schema.Array(InputSourceDefinition)
      .annotate({ description: "Input sources for this service." })
      .check(Schema.isMaxLength(20)),
  ),
  Assertions: Schema.optionalKey(
    Schema.Array(AssertionDefinition)
      .annotate({ description: "Assertions associated with this service." })
      .check(Schema.isMaxLength(20)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags assigned to the service." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The KMS key ID for encrypting service data.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_9,
    ),
  ),
});

const SloSource = Schema.Struct({
  Value: Schema.optionalKey(Schema.Finite),
  PolicyName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SloSource" });

const TargetSource = Schema.Struct({
  Value: Schema.optionalKey(Schema.Int),
  PolicyName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TargetSource" });

const DisasterRecoverySource = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  PolicyName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DisasterRecoverySource" });

const EffectivePolicyValues = Schema.Struct({
  AvailabilitySlo: Schema.optionalKey(SloSource),
  MultiAzRto: Schema.optionalKey(TargetSource),
  MultiAzRpo: Schema.optionalKey(TargetSource),
  MultiAzDrApproach: Schema.optionalKey(DisasterRecoverySource),
  MultiRegionRto: Schema.optionalKey(TargetSource),
  MultiRegionRpo: Schema.optionalKey(TargetSource),
  MultiRegionDrApproach: Schema.optionalKey(DisasterRecoverySource),
}).annotate({
  description: "Effective policy values computed from the associated policy.",
  identifier: "EffectivePolicyValues",
});

export type AWSServiceProps = typeof AWSServicePropsSchema.Type;

export const AWSServiceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "resiliencehubv2",
  resource: "service",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["Regions"], ["KmsKeyId"]],
  },
  primaryIdentifier: ["/properties/ServiceArn"],
});

export const AWSServicePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSServiceResourceSchema,
);

export type AWSServiceOutputs = typeof AWSServiceOutputsSchema.Type;

export const AWSServiceOutputsSchema = Schema.Struct({
  ServiceArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the service." }).check(
      resourcePattern_1,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the service was created.",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the service was last updated.",
      format: "date-time",
    }),
  ),
  EffectivePolicyValues: Schema.optionalKey(EffectivePolicyValues),
});

export type AWSServiceRequest = typeof AWSServiceRequestSchema.Type;

export const AWSServiceRequestSchema = ResourceInputProperties;

/**
 * The AWSServiceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("resiliencehubv2"),
  resource: Schema.tag("service"),
});

/**
 * The AWSServiceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceResource<
  Props = AWSServiceProps,
> extends ResourceDeclaration<typeof AWSServiceResourceTypeSchema.Type, Props> {
  /**
   * The ServiceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceArn() {
    return this.readOutput(
      "ServiceArn",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.ServiceArn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The EffectivePolicyValues getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EffectivePolicyValues() {
    return this.readOutput(
      "EffectivePolicyValues",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.EffectivePolicyValues),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServiceOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSServiceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSServiceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServiceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceResource(fields);
}

/**
 * The AWSService function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSService = Effect.fn("AWSService")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSServiceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSServicePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSServiceResourceTypeSchema,
    {
      propsSchema: AWSServicePropsSchema,
      requestSchema: AWSServiceRequestSchema,
      outputsSchema: AWSServiceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSServiceResource = createAWSServiceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(".{1,255}", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]{1,128}$|resource-groups:Name",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^([1-9][0-9]{0,6}|[0]|[1-9][0-9]%|[0-9]%|100%)$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^([1-9][0-9]{0,6}|[1-9][0-9]%|[1-9]%|100%)$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,200}$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}",
    "u",
  ),
);

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  examples: [["calendar1", "calendar2"], ["calendar3"]],
});

const ParameterValues = Schema.Array(Schema.String).annotate({
  identifier: "ParameterValues",
});

const ResourceInputProperties = Schema.Record(
  Schema.String.check(resourcePattern_1),
  ParameterValues,
).annotate({
  description: "Parameter values that the SSM document uses at runtime.",
});

const ResourceInputAlternatives = Schema.Literals([
  "CRITICAL",
  "HIGH",
  "MEDIUM",
  "LOW",
  "UNSPECIFIED",
]);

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
  ).check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  Key: Schema.String.check(resourcePattern_2),
}).annotate({ identifier: "Target" });

const ResourceInputAlternatives_1 = Schema.Literals(["AUTO", "MANUAL"]);

const S3KeyPrefix = Schema.String.check(
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "S3KeyPrefix",
  }),
);

const S3Region = Schema.String.check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(20).annotate({
    expected: "a string with at most 20 code points",
    identifier: "S3Region",
  }),
);

const S3BucketName = Schema.String.check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(63).annotate({
    expected: "a string with at most 63 code points",
    identifier: "S3BucketName",
  }),
);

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

const InstanceAssociationOutputLocation = Schema.Struct({
  S3Location: Schema.optionalKey(S3OutputLocation),
}).annotate({ identifier: "InstanceAssociationOutputLocation" });

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The value of the tag." }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  Key: Schema.String.annotate({ description: "The name of the tag." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
}).annotate({
  description: "Metadata that you assign to your AWS resources.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({ description: "A key-value pair to associate with a resource." })
  .check(Schema.isMinLength(0), Schema.isMaxLength(1000));

const Target_1 = Schema.Struct({
  Values: Schema.Array(Schema.String).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(50),
  ),
  Key: Schema.String.check(resourcePattern_2),
}).annotate({ identifier: "Target_1" });

const S3OutputLocation_1 = Schema.Struct({
  OutputS3KeyPrefix: Schema.optionalKey(S3KeyPrefix),
  OutputS3Region: Schema.optionalKey(S3Region),
  OutputS3BucketName: Schema.optionalKey(S3BucketName),
}).annotate({ identifier: "S3OutputLocation_1" });

const InstanceAssociationOutputLocation_1 = Schema.Struct({
  S3Location: Schema.optionalKey(S3OutputLocation_1),
}).annotate({ identifier: "InstanceAssociationOutputLocation_1" });

export type AWSAssociationProps = typeof AWSAssociationPropsSchema.Type;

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
      }).check(resourcePattern_4),
    ),
    CalendarNames: Schema.optionalKey(ResourceInputItems),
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
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ),
    MaxErrors: Schema.optionalKey(
      Schema.String.annotate({ examples: ["1%", "10%", "50%", "1"] }).check(
        resourcePattern_5,
      ),
    ),
    Parameters: Schema.optionalKey(ResourceInputProperties),
    InstanceId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the instance that the SSM document is associated with.",
        examples: ["i-0e60836d21cf313c4", "mi-0532c22e49636ee13"],
      }).check(resourcePattern_6),
    ),
    AssociationDispatchAssumeRole: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A role used by association to take actions on your behalf.",
        examples: [
          "arn:aws:iam::123456789012:role/myAssociationDispatchAssumeRole",
        ],
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(512),
        resourcePattern_7,
      ),
    ),
    WaitForSuccessTimeoutSeconds: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(15),
        Schema.isLessThanOrEqualTo(172800),
      ),
    ),
    MaxConcurrency: Schema.optionalKey(
      Schema.String.annotate({ examples: ["1%", "10%", "50%", "1"] }).check(
        resourcePattern_8,
      ),
    ),
    ComplianceSeverity: Schema.optionalKey(ResourceInputAlternatives),
    Targets: Schema.optionalKey(
      Schema.Array(Target)
        .annotate({
          description: "The targets that the SSM document sends commands to.",
        })
        .check(Schema.isMinLength(0), Schema.isMaxLength(5)),
    ),
    SyncCompliance: Schema.optionalKey(ResourceInputAlternatives_1),
    OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
    ScheduleOffset: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(6),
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
      }).check(resourcePattern_9),
    ]),
    ApplyOnlyAtCronInterval: Schema.optionalKey(Schema.Boolean),
    DocumentVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The version of the SSM document to associate with the target.",
      }).check(resourcePattern_10),
    ),
    AutomationTargetParameterName: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSAssociationResourceSchema,
);

export type AWSAssociationOutputs = typeof AWSAssociationOutputsSchema.Type;

export const AWSAssociationOutputsSchema = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier of the association.",
      examples: [
        "88df7b09-95e8-48c4-a3cb-08c2c20d5110",
        "203dd0ec-0055-4bf0-a872-707f72ef06aa",
      ],
    }).check(resourcePattern_11),
  ),
});

export type AWSAssociationRequest = typeof AWSAssociationRequestSchema.Type;

export const AWSAssociationRequestSchema = Schema.Struct({
  AssociationName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the association.",
    }).check(resourcePattern_4),
  ),
  CalendarNames: Schema.optionalKey(ResourceInputItems),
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
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.annotate({ examples: ["1%", "10%", "50%", "1"] }).check(
      resourcePattern_5,
    ),
  ),
  Parameters: Schema.optionalKey(ResourceInputProperties),
  InstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the instance that the SSM document is associated with.",
      examples: ["i-0e60836d21cf313c4", "mi-0532c22e49636ee13"],
    }).check(resourcePattern_6),
  ),
  AssociationDispatchAssumeRole: Schema.optionalKey(
    Schema.String.annotate({
      description: "A role used by association to take actions on your behalf.",
      examples: [
        "arn:aws:iam::123456789012:role/myAssociationDispatchAssumeRole",
      ],
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_7,
    ),
  ),
  WaitForSuccessTimeoutSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(15),
      Schema.isLessThanOrEqualTo(172800),
    ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.annotate({ examples: ["1%", "10%", "50%", "1"] }).check(
      resourcePattern_8,
    ),
  ),
  ComplianceSeverity: Schema.optionalKey(ResourceInputAlternatives),
  Targets: Schema.optionalKey(
    Schema.Array(Target_1)
      .annotate({
        description: "The targets that the SSM document sends commands to.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
  SyncCompliance: Schema.optionalKey(ResourceInputAlternatives_1),
  OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation_1),
  ScheduleOffset: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(6),
    ),
  ),
  Name: Schema.String.annotate({
    description: "The name of the SSM document.",
    examples: ["AWS-GatherSoftwareInventory", "MyCustomSSMDocument"],
  }).check(resourcePattern_9),
  ApplyOnlyAtCronInterval: Schema.optionalKey(Schema.Boolean),
  DocumentVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of the SSM document to associate with the target.",
    }).check(resourcePattern_10),
  ),
  AutomationTargetParameterName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSAssociationRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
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
 * The AWSAssociationResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The AssociationId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSAssociationOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSAssociationDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSAssociation = Effect.fn("AWSAssociation")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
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
    retainOnDelete: input.retainOnDelete,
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

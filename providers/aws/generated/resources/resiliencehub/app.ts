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
  new globalThis.RegExp(".{1,128}", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("Arn|Native", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("CfnStack|Resource|Terraform|EKS", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{1,59}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):iam::[0-9]{12}:role\\/(([\\u0021-\\u007E]+\\u002F){1,511})?[A-Za-z0-9+=,.@_/-]{1,64}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "((\\u002F[\\u0021-\\u007E]+\\u002F){1,511})?[A-Za-z0-9+=,.@_/-]{1,64}",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):[0-9]{12}:[A-Za-z0-9/][A-Za-z0-9:_/+.-]{0,1023}$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):[0-9]{12}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\s:,-\\.'\\/{}\\[\\]:\"]+$", "u"),
);

const TagValue = Schema.String.check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "TagValue",
  }),
);

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    TagValue,
    ResourceOutputSchema(TagValue).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "TagMap" });

const PhysicalResourceId = Schema.Struct({
  AwsAccountId: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  AwsRegion: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  Identifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  Type: Schema.String.check(resourcePattern_4),
}).annotate({ identifier: "PhysicalResourceId" });

const ResourceMapping = Schema.Struct({
  LogicalStackName: Schema.optionalKey(Schema.String),
  MappingType: Schema.String.check(resourcePattern_5),
  ResourceName: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
  TerraformSourceName: Schema.optionalKey(Schema.String),
  EksSourceName: Schema.optionalKey(Schema.String),
  PhysicalResourceId: PhysicalResourceId,
}).annotate({
  description:
    "Resource mapping is used to map logical resources from template to physical resource",
  identifier: "ResourceMapping",
});

const ResourceInputItems = Schema.Array(ResourceMapping).annotate({
  description: "An array of ResourceMapping objects.",
});

const ResourceInputAlternatives = Schema.Literals([
  "Disabled",
  "Daily",
]).annotate({ description: "Assessment execution schedule." });

const IamRoleArn = Schema.String.check(
  resourcePattern_7.annotate({
    expected:
      "a string matching the RegExp arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):iam::[0-9]{12}:role\\/(([\\u0021-\\u007E]+\\u002F){1,511})?[A-Za-z0-9+=,.@_/-]{1,64}$",
    identifier: "IamRoleArn",
  }),
);

const PermissionModel = Schema.Struct({
  Type: Schema.Literals(["LegacyIAMUser", "RoleBased"]).annotate({
    description:
      "Defines how AWS Resilience Hub scans your resources. It can scan for the resources by using a pre-existing role in your AWS account, or by using the credentials of the current IAM user.",
  }),
  InvokerRoleName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Existing AWS IAM role name in the primary AWS account that will be assumed by AWS Resilience Hub Service Principle to obtain a read-only access to your application resources while running an assessment.",
    }).check(resourcePattern_8),
  ),
  CrossAccountRoleArns: Schema.optionalKey(
    Schema.Array(IamRoleArn).annotate({
      description:
        "Defines a list of role Amazon Resource Names (ARNs) to be used in other accounts. These ARNs are used for querying purposes while importing resources and assessing your application.",
    }),
  ),
}).annotate({
  description:
    "Defines the roles and credentials that AWS Resilience Hub would use while creating the application, importing its resources, and running an assessment.",
  identifier: "PermissionModel",
});

const EventSubscription = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Unique name to identify an event subscription.",
  }).check(Schema.isMaxCodePoints(256)),
  EventType: Schema.Literals([
    "ScheduledAssessmentFailure",
    "DriftDetected",
  ]).annotate({
    description:
      "The type of event you would like to subscribe and get notification for.",
  }),
  SnsTopicArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Amazon Resource Name (ARN) of the Amazon Simple Notification Service topic.",
    }).check(resourcePattern_9),
  ),
}).annotate({
  description:
    "Indicates an event you would like to subscribe and get notification for.",
  identifier: "EventSubscription",
});

const ResourceInputItems_1 = Schema.Array(EventSubscription).annotate({
  description:
    "The list of events you would like to subscribe and get notification for.",
});

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  TagValue,
).annotate({ identifier: "TagMap_1" });

export type AWSAppProps = typeof AWSAppPropsSchema.Type;

export const AWSAppResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "resiliencehub",
  resource: "app",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/AppArn"],
});

export const AWSAppPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({ description: "Name of the app." }).check(
      resourcePattern_6,
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "App description." }).check(
        Schema.isMaxCodePoints(500),
      ),
    ),
    ResiliencyPolicyArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "Amazon Resource Name (ARN) of the Resiliency Policy.",
      }).check(resourcePattern_10),
    ),
    Tags: Schema.optionalKey(TagMap),
    AppTemplateBody: Schema.String.annotate({
      description: "A string containing full ResilienceHub app template body.",
    }).check(Schema.isMaxCodePoints(409600), resourcePattern_11),
    ResourceMappings: ResourceInputItems,
    AppAssessmentSchedule: Schema.optionalKey(ResourceInputAlternatives),
    PermissionModel: Schema.optionalKey(PermissionModel),
    EventSubscriptions: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSAppResourceSchema,
);

export type AWSAppOutputs = typeof AWSAppOutputsSchema.Type;

export const AWSAppOutputsSchema = Schema.Struct({
  AppArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the App.",
    }).check(resourcePattern_10),
  ),
  DriftStatus: Schema.optionalKey(
    Schema.Literals(["NotChecked", "NotDetected", "Detected"]).annotate({
      description:
        "Indicates if compliance drifts (deviations) were detected while running an assessment for your application.",
    }),
  ),
});

export type AWSAppRequest = typeof AWSAppRequestSchema.Type;

export const AWSAppRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name of the app." }).check(
    resourcePattern_6,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "App description." }).check(
      Schema.isMaxCodePoints(500),
    ),
  ),
  ResiliencyPolicyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the Resiliency Policy.",
    }).check(resourcePattern_10),
  ),
  Tags: Schema.optionalKey(TagMap_1),
  AppTemplateBody: Schema.String.annotate({
    description: "A string containing full ResilienceHub app template body.",
  }).check(Schema.isMaxCodePoints(409600), resourcePattern_11),
  ResourceMappings: ResourceInputItems,
  AppAssessmentSchedule: Schema.optionalKey(ResourceInputAlternatives),
  PermissionModel: Schema.optionalKey(PermissionModel),
  EventSubscriptions: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSAppResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAppResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("resiliencehub"),
  resource: Schema.tag("app"),
});

/**
 * The AWSAppResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAppResource<Props = AWSAppProps> extends ResourceDeclaration<
  typeof AWSAppResourceTypeSchema.Type,
  Props
> {
  /**
   * The AppArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppArn() {
    return this.readOutput(
      "AppArn",
      Schema.requiredKey(AWSAppOutputsSchema.fields.AppArn),
    );
  }
  /**
   * The DriftStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DriftStatus() {
    return this.readOutput(
      "DriftStatus",
      Schema.requiredKey(AWSAppOutputsSchema.fields.DriftStatus),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAppOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAppOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAppDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAppDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSAppResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAppResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAppResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAppResource(fields);
}

/**
 * The AWSApp function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApp = Effect.fn("AWSApp")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAppProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAppPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSAppResourceTypeSchema, {
    propsSchema: AWSAppPropsSchema,
    requestSchema: AWSAppRequestSchema,
    outputsSchema: AWSAppOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSAppResource = createAWSAppDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

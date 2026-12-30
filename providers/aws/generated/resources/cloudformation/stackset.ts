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
  new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("(s3:\\/\\/|http(s?):\\/\\/).+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:.*)[a-zA-Z0-9\\s:_\\.\\/=\\+\\-]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9\\-]{0,127}$", "u"),
);

const StackSetArn = Schema.String.annotate({
  description: "The Amazon Resource Number (ARN) of a stack set.",
  identifier: "StackSetArn",
});

const AutoDeployment = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to true, StackSets automatically deploys additional stack instances to AWS Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.",
    }),
  ),
  RetainStacksOnAccountRemoval: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to true, stack resources are retained when an account is removed from a target organization or OU. If set to false, stack resources are deleted. Specify only if Enabled is set to True.",
    }),
  ),
  DependsOn: Schema.optionalKey(
    Schema.Array(StackSetArn)
      .annotate({
        description:
          "A list of StackSet ARNs that this StackSet depends on for auto-deployment operations. When auto-deployment is triggered, operations will be sequenced to ensure all dependencies complete successfully before this StackSet's operation begins.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({ identifier: "AutoDeployment" });

const Capability = Schema.Literals([
  "CAPABILITY_IAM",
  "CAPABILITY_NAMED_IAM",
  "CAPABILITY_AUTO_EXPAND",
]).annotate({ identifier: "Capability" });

const ResourceInputItems = Schema.Array(Capability)
  .annotate({
    description:
      "In some cases, you must explicitly acknowledge that your stack set template contains certain capabilities in order for AWS CloudFormation to create the stack set and related stack instances.",
  })
  .check(Schema.isUnique());

const Region = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,128}$",
    identifier: "Region",
  }),
);

const RegionConcurrencyType = Schema.Literals([
  "SEQUENTIAL",
  "PARALLEL",
]).annotate({
  description:
    "The concurrency type of deploying StackSets operations in regions, could be in parallel or one region at a time",
  identifier: "RegionConcurrencyType",
});

const ConcurrencyMode = Schema.Literals([
  "STRICT_FAILURE_TOLERANCE",
  "SOFT_FAILURE_TOLERANCE",
]).annotate({
  description:
    "Specifies how the concurrency level behaves during the operation execution.",
  identifier: "ConcurrencyMode",
});

const OperationPreferences = Schema.Struct({
  FailureToleranceCount: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  FailureTolerancePercentage: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  MaxConcurrentCount: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  MaxConcurrentPercentage: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  RegionOrder: Schema.optionalKey(Schema.Array(Region)),
  RegionConcurrencyType: Schema.optionalKey(RegionConcurrencyType),
  ConcurrencyMode: Schema.optionalKey(ConcurrencyMode),
}).annotate({
  description:
    "The user-specified preferences for how AWS CloudFormation performs a stack set operation.",
  identifier: "OperationPreferences",
});

const Account = Schema.String.annotate({
  description:
    "AWS account that you want to create stack instances in the specified Region(s) for.",
}).check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[0-9]{12}$",
    identifier: "Account",
  }),
);

const OrganizationalUnitId = Schema.String.check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
    identifier: "OrganizationalUnitId",
  }),
);

const DeploymentTargets = Schema.Struct({
  Accounts: Schema.optionalKey(
    Schema.Array(Account)
      .annotate({
        description:
          "AWS accounts that you want to create stack instances in the specified Region(s) for.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  AccountsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "Returns the value of the AccountsUrl property.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(5120),
      resourcePattern_4,
    ),
  ),
  OrganizationalUnitIds: Schema.optionalKey(
    Schema.Array(OrganizationalUnitId)
      .annotate({
        description:
          "The organization root ID or organizational unit (OU) IDs to which StackSets deploys.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  AccountFilterType: Schema.optionalKey(
    Schema.Literals(["NONE", "UNION", "INTERSECTION", "DIFFERENCE"]).annotate({
      description:
        "The filter type you want to apply on organizational units and accounts.",
    }),
  ),
}).annotate({
  description:
    " The AWS OrganizationalUnitIds or Accounts for which to create stack instances in the specified Regions.",
  identifier: "DeploymentTargets",
});

const Parameter = Schema.Struct({
  ParameterKey: Schema.String.annotate({
    description:
      "The key associated with the parameter. If you don't specify a key and value for a particular parameter, AWS CloudFormation uses the default value that is specified in your template.",
  }),
  ParameterValue: Schema.String.annotate({
    description: "The input value associated with the parameter.",
  }),
}).annotate({ identifier: "Parameter" });

const StackInstances = Schema.Struct({
  DeploymentTargets: DeploymentTargets,
  Regions: Schema.Array(Region)
    .annotate({
      description:
        "The names of one or more Regions where you want to create stack instances using the specified AWS account(s).",
    })
    .check(Schema.isMinLength(1), Schema.isUnique()),
  ParameterOverrides: Schema.optionalKey(
    Schema.Array(Parameter)
      .annotate({
        description:
          "A list of stack set parameters whose values you want to override in the selected stack instances.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description: "Stack instances in some specific accounts and Regions.",
  identifier: "StackInstances",
});

const ResourceInputItems_1 = Schema.Array(StackInstances)
  .annotate({
    description:
      "A group of stack instances with parameters in some specific accounts and regions.",
  })
  .check(Schema.isUnique());

const ResourceInputItems_2 = Schema.Array(Parameter)
  .annotate({ description: "The input parameters for the stack set template." })
  .check(Schema.isUnique());

const ResourceInputAlternatives = Schema.Literals([
  "SERVICE_MANAGED",
  "SELF_MANAGED",
]).annotate({
  description:
    "Describes how the IAM roles required for stack set operations are created. By default, SELF-MANAGED is specified.",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string used to identify this tag. You can specify a maximum of 127 characters for a tag key.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_5,
  ),
  Value: Schema.String.annotate({
    description:
      "A string containing the value for this tag. You can specify a maximum of 256 characters for a tag value.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "Tag type enables you to specify a key-value pair that can be used to store information about an AWS CloudFormation StackSet.",
  identifier: "Tag",
});

const ResourceInputItems_3 = Schema.Array(Tag)
  .annotate({
    description:
      "The key-value pairs to associate with this stack set and the stacks created from it. AWS CloudFormation also propagates these tags to supported resources that are created in the stacks. A maximum number of 50 tags can be specified.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const ResourceInputAlternatives_1 = Schema.Literals([
  "SELF",
  "DELEGATED_ADMIN",
]).annotate({
  description:
    "Specifies the AWS account that you are acting from. By default, SELF is specified. For self-managed permissions, specify SELF; for service-managed permissions, if you are signed in to the organization's management account, specify SELF. If you are signed in to a delegated administrator account, specify DELEGATED_ADMIN.",
});

const Active = Schema.Boolean.annotate({
  description:
    "When true, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.",
  identifier: "Active",
});

const ResourceInputProperties = Schema.Struct({
  Active: Schema.optionalKey(Active),
}).annotate({
  description:
    "Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.",
});

export type AWSStackSetProps = typeof AWSStackSetPropsSchema.Type;

export const AWSStackSetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudformation",
  resource: "stackset",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PermissionModel"], ["StackSetName"]],
  },
  primaryIdentifier: ["/properties/StackSetId"],
});

export const AWSStackSetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    StackSetName: Schema.String.annotate({
      description:
        "The name to associate with the stack set. The name must be unique in the Region where you create your stack set.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_6),
    AdministrationRoleARN: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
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
            "The Amazon Resource Number (ARN) of the IAM role to use to create this stack set. Specify an IAM role only if you are using customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account.",
        }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
      ]),
    ),
    AutoDeployment: Schema.optionalKey(AutoDeployment),
    Capabilities: Schema.optionalKey(ResourceInputItems),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A description of the stack set. You can use the description to identify the stack set's purpose or other important information.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    ),
    ExecutionRoleName: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["RoleName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The name of the IAM execution role to use to create the stack set. If you do not specify an execution role, AWS CloudFormation uses the AWSCloudFormationStackSetExecutionRole role for the stack set operation.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
      ]),
    ),
    OperationPreferences: Schema.optionalKey(OperationPreferences),
    StackInstancesGroup: Schema.optionalKey(ResourceInputItems_1),
    Parameters: Schema.optionalKey(ResourceInputItems_2),
    PermissionModel: ResourceInputAlternatives,
    Tags: Schema.optionalKey(ResourceInputItems_3),
    TemplateBody: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The structure that contains the template body, with a minimum length of 1 byte and a maximum length of 51,200 bytes.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(51200)),
    ),
    TemplateURL: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that is located in an Amazon S3 bucket.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(5120)),
    ),
    CallAs: Schema.optionalKey(ResourceInputAlternatives_1),
    ManagedExecution: Schema.optionalKey(ResourceInputProperties),
  }),
  AWSStackSetResourceSchema,
);

export type AWSStackSetOutputs = typeof AWSStackSetOutputsSchema.Type;

export const AWSStackSetOutputsSchema = Schema.Struct({
  StackSetId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the stack set that you're creating.",
    }),
  ),
});

export type AWSStackSetRequest = typeof AWSStackSetRequestSchema.Type;

export const AWSStackSetRequestSchema = Schema.Struct({
  StackSetName: Schema.String.annotate({
    description:
      "The name to associate with the stack set. The name must be unique in the Region where you create your stack set.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_6),
  AdministrationRoleARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Number (ARN) of the IAM role to use to create this stack set. Specify an IAM role only if you are using customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account.",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
  AutoDeployment: Schema.optionalKey(AutoDeployment),
  Capabilities: Schema.optionalKey(ResourceInputItems),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A description of the stack set. You can use the description to identify the stack set's purpose or other important information.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ExecutionRoleName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the IAM execution role to use to create the stack set. If you do not specify an execution role, AWS CloudFormation uses the AWSCloudFormationStackSetExecutionRole role for the stack set operation.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  OperationPreferences: Schema.optionalKey(OperationPreferences),
  StackInstancesGroup: Schema.optionalKey(ResourceInputItems_1),
  Parameters: Schema.optionalKey(ResourceInputItems_2),
  PermissionModel: ResourceInputAlternatives,
  Tags: Schema.optionalKey(ResourceInputItems_3),
  TemplateBody: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The structure that contains the template body, with a minimum length of 1 byte and a maximum length of 51,200 bytes.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(51200)),
  ),
  TemplateURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that is located in an Amazon S3 bucket.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(5120)),
  ),
  CallAs: Schema.optionalKey(ResourceInputAlternatives_1),
  ManagedExecution: Schema.optionalKey(ResourceInputProperties),
});

/**
 * The AWSStackSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStackSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("stackset"),
});

/**
 * The AWSStackSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStackSetResource<
  Props = AWSStackSetProps,
> extends ResourceDeclaration<
  typeof AWSStackSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The StackSetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StackSetId() {
    return this.readOutput(
      "StackSetId",
      Schema.requiredKey(AWSStackSetOutputsSchema.fields.StackSetId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStackSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSStackSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStackSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStackSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStackSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStackSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStackSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStackSetResource(fields);
}

/**
 * The AWSStackSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStackSet = Effect.fn("AWSStackSet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStackSetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStackSetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSStackSetResourceTypeSchema,
    {
      propsSchema: AWSStackSetPropsSchema,
      requestSchema: AWSStackSetRequestSchema,
      outputsSchema: AWSStackSetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSStackSetResource = createAWSStackSetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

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
  new globalThis.RegExp("^(?!.*\\*\\?).*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z*?][-a-zA-Z0-9*?]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("arn:.+:iam::[0-9]{12}:role\\/.+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:.+:iam::((?!\\*|\\?)[0-9]{12}|(?=.*\\*)[0-9*?]{1,12}|[0-9?]{12}):role\\/.+|\\*)$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?(-iso([a-z])?)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?![aA][wW][sS])[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/hook\\/.+$",
    "u",
  ),
);

const TargetOperation = Schema.Literals([
  "RESOURCE",
  "STACK",
  "CHANGE_SET",
  "CLOUD_CONTROL",
]).annotate({
  description:
    "Which operations should this Hook run against? Resource changes, stacks or change sets.",
  identifier: "TargetOperation",
});

const TargetName = Schema.String.annotate({
  description:
    "Type name of hook target. Hook targets are the destination where hooks will be invoked against.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^(?!.*\\*\\?).*$",
    identifier: "TargetName",
  }),
);

const Action = Schema.Literals(["CREATE", "UPDATE", "DELETE"]).annotate({
  description:
    "Target actions are the type of operation hooks will be executed at.",
  identifier: "Action",
});

const InvocationPoint = Schema.Literal("PRE_PROVISION").annotate({
  description:
    "Invocation points are the point in provisioning workflow where hooks will be executed.",
  identifier: "InvocationPoint",
});

const HookTarget = Schema.Struct({
  TargetName: TargetName,
  Action: Action,
  InvocationPoint: InvocationPoint,
}).annotate({
  description:
    "Hook targets are the destination where hooks will be invoked against.",
  identifier: "HookTarget",
});

const StackName = Schema.String.annotate({
  description: "CloudFormation Stack name",
}).check(
  Schema.isMaxCodePoints(128),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z*?][-a-zA-Z0-9*?]*$",
    identifier: "StackName",
  }),
);

const StackRole = Schema.Union([
  Schema.String.check(
    resourcePattern_3,
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
      description: "IAM Stack Role ARN filter",
    }),
  ),
  Schema.String.check(
    resourcePattern_4,
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
      description: "IAM Stack Role ARN filter",
    }),
  ),
]).annotate({ identifier: "StackRole" });

const Role = Schema.String.annotate({ description: "IAM Role ARN" }).check(
  Schema.isMaxCodePoints(256),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp arn:.+:iam::[0-9]{12}:role\\/.+",
    identifier: "Role",
  }),
);

const ResourceInputProperties = Schema.Struct({
  LambdaFunction: Schema.String.annotate({
    description:
      "Amazon Resource Name (ARN), Partial ARN, name, version, or alias of the Lambda function to invoke with this hook.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(170),
    resourcePattern_5,
  ),
  HookStatus: Schema.Literals(["ENABLED", "DISABLED"]).annotate({
    description:
      "Attribute to specify which stacks this hook applies to or should get invoked for",
  }),
  TargetOperations: Schema.Array(TargetOperation)
    .annotate({
      description:
        "Which operations should this Hook run against? Resource changes, stacks or change sets.",
    })
    .check(Schema.isUnique()),
  FailureMode: Schema.Literals(["FAIL", "WARN"]).annotate({
    description:
      "Attribute to specify CloudFormation behavior on hook failure.",
  }),
  TargetFilters: Schema.optionalKey(
    Schema.Union(
      [
        Schema.Struct({
          TargetNames: Schema.optionalKey(
            Schema.Array(TargetName)
              .annotate({
                description:
                  "List of type names that the hook is going to target",
              })
              .check(
                Schema.isMinLength(1),
                Schema.isMaxLength(50),
                Schema.isUnique(),
              ),
          ),
          Actions: Schema.optionalKey(
            Schema.Array(Action)
              .annotate({
                description: "List of actions that the hook is going to target",
              })
              .check(
                Schema.isMinLength(1),
                Schema.isMaxLength(50),
                Schema.isUnique(),
              ),
          ),
          InvocationPoints: Schema.optionalKey(
            Schema.Array(InvocationPoint)
              .annotate({
                description:
                  "List of invocation points that the hook is going to target",
              })
              .check(
                Schema.isMinLength(1),
                Schema.isMaxLength(50),
                Schema.isUnique(),
              ),
          ),
        })
          .annotate({
            description:
              "Attribute to specify which targets should invoke the hook",
          })
          .check(Schema.isMinProperties(1)),
        Schema.Struct({
          Targets: Schema.Array(HookTarget)
            .annotate({ description: "List of hook targets" })
            .check(
              Schema.isMinLength(1),
              Schema.isMaxLength(50),
              Schema.isUnique(),
            ),
        }).annotate({
          description:
            "Attribute to specify which targets should invoke the hook",
        }),
      ],
      { mode: "oneOf" },
    ),
  ),
  StackFilters: Schema.optionalKey(
    Schema.Struct({
      FilteringCriteria: Schema.Literals(["ALL", "ANY"]).annotate({
        description:
          "Attribute to specify the filtering behavior. ANY will make the Hook pass if one filter matches. ALL will make the Hook pass if all filters match",
      }),
      StackNames: Schema.optionalKey(
        Schema.Struct({
          Include: Schema.optionalKey(
            Schema.Array(StackName)
              .annotate({
                description:
                  "List of stack names that the hook is going to target",
              })
              .check(
                Schema.isMinLength(1),
                Schema.isMaxLength(50),
                Schema.isUnique(),
              ),
          ),
          Exclude: Schema.optionalKey(
            Schema.Array(StackName)
              .annotate({
                description:
                  "List of stack names that the hook is going to be excluded from",
              })
              .check(
                Schema.isMinLength(1),
                Schema.isMaxLength(50),
                Schema.isUnique(),
              ),
          ),
        })
          .annotate({ description: "List of stack names as filters" })
          .check(Schema.isMinProperties(1)),
      ),
      StackRoles: Schema.optionalKey(
        Schema.Struct({
          Include: Schema.optionalKey(
            Schema.Array(StackRole)
              .annotate({
                description:
                  "List of stack roles that the hook is going to target",
              })
              .check(
                Schema.isMinLength(1),
                Schema.isMaxLength(50),
                Schema.isUnique(),
              ),
          ),
          Exclude: Schema.optionalKey(
            Schema.Array(StackRole)
              .annotate({
                description:
                  "List of stack roles that the hook is going to be excluded from",
              })
              .check(
                Schema.isMinLength(1),
                Schema.isMaxLength(50),
                Schema.isUnique(),
              ),
          ),
        })
          .annotate({
            description:
              "List of stack roles that are performing the stack operations.",
          })
          .check(Schema.isMinProperties(1)),
      ),
    }).annotate({
      description: "Filters to allow hooks to target specific stack attributes",
    }),
  ),
  Alias: Schema.String.annotate({
    description: "The typename alias for the hook.",
  }).check(resourcePattern_6),
  ExecutionRole: Role,
});

export type AWSLambdaHookProps = typeof AWSLambdaHookPropsSchema.Type;

export const AWSLambdaHookResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudformation",
  resource: "lambdahook",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Alias"]],
  },
  primaryIdentifier: ["/properties/HookArn"],
});

export const AWSLambdaHookPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLambdaHookResourceSchema,
);

export type AWSLambdaHookOutputs = typeof AWSLambdaHookOutputsSchema.Type;

export const AWSLambdaHookOutputsSchema = Schema.Struct({
  HookArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the activated hook",
    }).check(resourcePattern_7),
  ),
});

export type AWSLambdaHookRequest = typeof AWSLambdaHookRequestSchema.Type;

export const AWSLambdaHookRequestSchema = ResourceInputProperties;

/**
 * The AWSLambdaHookResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLambdaHookResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("lambdahook"),
});

/**
 * The AWSLambdaHookResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLambdaHookResource<
  Props = AWSLambdaHookProps,
> extends ResourceDeclaration<
  typeof AWSLambdaHookResourceTypeSchema.Type,
  Props
> {
  /**
   * The HookArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HookArn() {
    return this.readOutput(
      "HookArn",
      Schema.requiredKey(AWSLambdaHookOutputsSchema.fields.HookArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLambdaHookOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLambdaHookOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLambdaHookDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLambdaHookDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLambdaHookResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLambdaHookResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLambdaHookResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLambdaHookResource(fields);
}

/**
 * The AWSLambdaHook function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLambdaHook = Effect.fn("AWSLambdaHook")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLambdaHookProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLambdaHookPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLambdaHookResourceTypeSchema,
    {
      propsSchema: AWSLambdaHookPropsSchema,
      requestSchema: AWSLambdaHookRequestSchema,
      outputsSchema: AWSLambdaHookOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLambdaHookResource = createAWSLambdaHookDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

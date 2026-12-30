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
    "^(?![aA][wW][sS])[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/hook\\/.+$",
    "u",
  ),
);

const S3Location = Schema.Struct({
  Uri: Schema.String.annotate({ description: "S3 uri of Guard files." }),
  VersionId: Schema.optionalKey(
    Schema.String.annotate({ description: "S3 object version" }),
  ),
}).annotate({
  description: "S3 Source Location for the Guard files.",
  identifier: "S3Location",
});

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
  RuleLocation: S3Location,
  LogBucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "S3 Bucket where the guard validate report will be uploaded to",
    }),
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
  }).check(resourcePattern_5),
  ExecutionRole: Role,
  Options: Schema.optionalKey(
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Struct({
        InputParams: Schema.optionalKey(
          Schema.Union(
            [
              S3Location,
              Schema.Array(S3Location).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(10),
              ),
            ],
            { mode: "oneOf" },
          ).annotate({
            description:
              "Specifies the S3 location of input parameter files for your Guard rules. You can specify either a single S3 location or an array of up to 10 S3 locations.",
          }),
        ),
      }),
      Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
    ]),
  ),
});

export type AWSGuardHookProps = typeof AWSGuardHookPropsSchema.Type;

export const AWSGuardHookResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudformation",
  resource: "guardhook",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ExecutionRole"], ["Alias"]],
  },
  primaryIdentifier: ["/properties/HookArn"],
});

export const AWSGuardHookPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGuardHookResourceSchema,
);

export type AWSGuardHookOutputs = typeof AWSGuardHookOutputsSchema.Type;

export const AWSGuardHookOutputsSchema = Schema.Struct({
  HookArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the activated hook",
    }).check(resourcePattern_6),
  ),
});

export type AWSGuardHookRequest = typeof AWSGuardHookRequestSchema.Type;

export const AWSGuardHookRequestSchema = ResourceInputProperties;

/**
 * The AWSGuardHookResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGuardHookResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("guardhook"),
});

/**
 * The AWSGuardHookResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGuardHookResource<
  Props = AWSGuardHookProps,
> extends ResourceDeclaration<
  typeof AWSGuardHookResourceTypeSchema.Type,
  Props
> {
  /**
   * The HookArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HookArn() {
    return this.readOutput(
      "HookArn",
      Schema.requiredKey(AWSGuardHookOutputsSchema.fields.HookArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGuardHookOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGuardHookOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGuardHookDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGuardHookDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGuardHookResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGuardHookResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGuardHookResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGuardHookResource(fields);
}

/**
 * The AWSGuardHook function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGuardHook = Effect.fn("AWSGuardHook")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGuardHookProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGuardHookPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSGuardHookResourceTypeSchema,
    {
      propsSchema: AWSGuardHookPropsSchema,
      requestSchema: AWSGuardHookRequestSchema,
      outputsSchema: AWSGuardHookOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSGuardHookResource = createAWSGuardHookDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

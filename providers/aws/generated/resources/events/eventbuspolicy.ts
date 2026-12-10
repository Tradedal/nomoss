// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[\\.\\-_A-Za-z0-9]+", "u"),
);
const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("events:[a-zA-Z]+", "u"),
);
const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9-_]+", "u"),
);
const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("(\\d{12}|\\*)", "u"),
);
interface Condition {
  readonly Value?: string;
  readonly Type?: string;
  readonly Key?: string;
}
const Condition = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the key for the condition. Currently the only supported key is aws:PrincipalOrgID.",
    }),
  ),
  Type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the type of condition. Currently the only supported value is StringEquals.",
    }),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the value for the key. Currently, this must be the ID of the organization.",
    }),
  ),
}).annotate({
  description:
    "This parameter enables you to limit the permission to accounts that fulfill a certain condition, such as being a member of a certain AWS organization.",
  identifier: "Condition",
});
export interface AWSEventBusPolicyProps {
  readonly EventBusName?: string;
  readonly Condition?: Condition;
  readonly Action?: string;
  readonly StatementId: string;
  readonly Statement?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly Principal?: string;
}
export const AWSEventBusPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "events",
    resource: "eventbuspolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["EventBusName"], ["StatementId"]],
    },
    primaryIdentifier: ["/properties/EventBusName", "/properties/StatementId"],
  });
export const AWSEventBusPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    EventBusName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the event bus associated with the rule. If you omit this, the default event bus is used.",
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
        )
        .check(
          resourcePattern_1.annotate({
            expected: "a string matching the RegExp [\\.\\-_A-Za-z0-9]+",
          }),
        ),
    ),
    Condition: Schema.optionalKey(Condition),
    Action: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The action that you are enabling the other account to perform.",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          resourcePattern_2.annotate({
            expected: "a string matching the RegExp events:[a-zA-Z]+",
          }),
        ),
    ),
    StatementId: Schema.String.annotate({
      description:
        "An identifier string for the external account that you are granting permissions to",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        resourcePattern_3.annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9-_]+",
        }),
      ),
    Statement: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "A JSON string that describes the permission policy statement. You can include a Policy parameter in the request instead of using the StatementId, Action, Principal, or Condition parameters.",
      }),
    ),
    Principal: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The 12-digit AWS account ID that you are permitting to put events to your default event bus. Specify "*" to permit any account to put events to your default event bus.',
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(12).annotate({
            expected: "a string with at most 12 code points",
          }),
        )
        .check(
          resourcePattern_4.annotate({
            expected: "a string matching the RegExp (\\d{12}|\\*)",
          }),
        ),
    ),
  }),
  AWSEventBusPolicyResourceSchema,
);
export interface AWSEventBusPolicyOutputs {
  readonly EventBusName?: string;
  readonly StatementId: string;
}
export const AWSEventBusPolicyOutputsSchema = Schema.Struct({
  EventBusName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the event bus associated with the rule. If you omit this, the default event bus is used.",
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
      )
      .check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [\\.\\-_A-Za-z0-9]+",
        }),
      ),
  ),
  StatementId: Schema.String.annotate({
    description:
      "An identifier string for the external account that you are granting permissions to",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      resourcePattern_3.annotate({
        expected: "a string matching the RegExp [a-zA-Z0-9-_]+",
      }),
    ),
});
export interface AWSEventBusPolicyRequest {
  readonly EventBusName?: string;
  readonly Condition?: Condition;
  readonly Action?: string;
  readonly StatementId: string;
  readonly Statement?: {
    readonly [x: string]: Schema.Json;
  };
  readonly Principal?: string;
}
export const AWSEventBusPolicyRequestSchema = Schema.Struct({
  EventBusName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the event bus associated with the rule. If you omit this, the default event bus is used.",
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
      )
      .check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [\\.\\-_A-Za-z0-9]+",
        }),
      ),
  ),
  Condition: Schema.optionalKey(Condition),
  Action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The action that you are enabling the other account to perform.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        resourcePattern_2.annotate({
          expected: "a string matching the RegExp events:[a-zA-Z]+",
        }),
      ),
  ),
  StatementId: Schema.String.annotate({
    description:
      "An identifier string for the external account that you are granting permissions to",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      resourcePattern_3.annotate({
        expected: "a string matching the RegExp [a-zA-Z0-9-_]+",
      }),
    ),
  Statement: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "A JSON string that describes the permission policy statement. You can include a Policy parameter in the request instead of using the StatementId, Action, Principal, or Condition parameters.",
    }),
  ),
  Principal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The 12-digit AWS account ID that you are permitting to put events to your default event bus. Specify "*" to permit any account to put events to your default event bus.',
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        resourcePattern_4.annotate({
          expected: "a string matching the RegExp (\\d{12}|\\*)",
        }),
      ),
  ),
});
/**
 * The AWSEventBusPolicyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSEventBusPolicyRelationshipIssues = [];
export const AWSEventBusPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("events"),
  resource: Schema.Literal("eventbuspolicy"),
});
/**
 * The AWSEventBusPolicyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSEventBusPolicyResource<
  Props = AWSEventBusPolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "events";
  readonly resource: "eventbuspolicy";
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
        service: "events",
        resource: "eventbuspolicy",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get EventBusName(): Required<AWSEventBusPolicyOutputs>["EventBusName"] {
    const value: Required<AWSEventBusPolicyOutputs>["EventBusName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "EventBusName",
        Schema.requiredKey(AWSEventBusPolicyOutputsSchema.fields.EventBusName),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get StatementId(): Required<AWSEventBusPolicyOutputs>["StatementId"] {
    const value: Required<AWSEventBusPolicyOutputs>["StatementId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "StatementId",
        AWSEventBusPolicyOutputsSchema.fields.StatementId,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSEventBusPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSEventBusPolicyOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSEventBusPolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventBusPolicyResource<Props> {
  const resource: AWSEventBusPolicyResource<Props> =
    new AWSEventBusPolicyResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSEventBusPolicy resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSEventBusPolicy = Effect.fn("AWSEventBusPolicy")(
  function* (input: { logicalId: string; props: AWSEventBusPolicyProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSEventBusPolicyPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSEventBusPolicyResourceTypeSchema, {
      propsSchema: AWSEventBusPolicyPropsSchema,
      requestSchema: AWSEventBusPolicyRequestSchema,
      outputsSchema: AWSEventBusPolicyOutputsSchema,
      props,
    });
    const resource: AWSEventBusPolicyResource =
      createAWSEventBusPolicyDeclaration(key, props, declaration.outputs);
    return resource;
  },
);

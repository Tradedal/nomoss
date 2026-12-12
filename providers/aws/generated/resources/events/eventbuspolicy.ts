// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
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

export type AWSEventBusPolicyProps = typeof AWSEventBusPolicyPropsSchema.Type;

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
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_1,
      ),
    ),
    Condition: Schema.optionalKey(Condition),
    Action: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The action that you are enabling the other account to perform.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_2,
      ),
    ),
    StatementId: Schema.String.annotate({
      description:
        "An identifier string for the external account that you are granting permissions to",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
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
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(12),
        resourcePattern_4,
      ),
    ),
  }),
  AWSEventBusPolicyResourceSchema,
);

export type AWSEventBusPolicyOutputs =
  typeof AWSEventBusPolicyOutputsSchema.Type;

export const AWSEventBusPolicyOutputsSchema = Schema.Struct({
  EventBusName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the event bus associated with the rule. If you omit this, the default event bus is used.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  StatementId: Schema.String.annotate({
    description:
      "An identifier string for the external account that you are granting permissions to",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
});

export type AWSEventBusPolicyRequest =
  typeof AWSEventBusPolicyRequestSchema.Type;

export const AWSEventBusPolicyRequestSchema = Schema.Struct({
  EventBusName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the event bus associated with the rule. If you omit this, the default event bus is used.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  Condition: Schema.optionalKey(Condition),
  Action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The action that you are enabling the other account to perform.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
  StatementId: Schema.String.annotate({
    description:
      "An identifier string for the external account that you are granting permissions to",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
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
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(12),
      resourcePattern_4,
    ),
  ),
});

export const AWSEventBusPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("events"),
  resource: Schema.Literal("eventbuspolicy"),
});

/**
 * The AWSEventBusPolicyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The EventBusName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The StatementId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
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
 * The createAWSEventBusPolicyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSEventBusPolicy = Effect.fn("AWSEventBusPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSEventBusPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSEventBusPolicyPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSEventBusPolicyResourceTypeSchema, {
      propsSchema: AWSEventBusPolicyPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSEventBusPolicyRequestSchema,
      outputsSchema: AWSEventBusPolicyOutputsSchema,
      props,
    });
    const resource: AWSEventBusPolicyResource =
      createAWSEventBusPolicyDeclaration(key, props, declaration.outputs);
    return resource;
  },
);

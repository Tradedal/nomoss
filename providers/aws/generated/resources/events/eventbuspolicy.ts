// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("events"),
              resource: Schema.Literal("eventbus"),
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
          description:
            "The name of the event bus associated with the rule. If you omit this, the default event bus is used.",
        }).check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(256),
          resourcePattern_1,
        ),
      ]),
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

/**
 * The AWSEventBusPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEventBusPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("events"),
  resource: Schema.tag("eventbuspolicy"),
});

/**
 * The AWSEventBusPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEventBusPolicyResource<
  Props = AWSEventBusPolicyProps,
> extends ResourceDeclaration<
  typeof AWSEventBusPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The EventBusName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EventBusName() {
    return this.readOutput(
      "EventBusName",
      Schema.requiredKey(AWSEventBusPolicyOutputsSchema.fields.EventBusName),
    );
  }
  /**
   * The StatementId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatementId() {
    return this.readOutput(
      "StatementId",
      AWSEventBusPolicyOutputsSchema.fields.StatementId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEventBusPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEventBusPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEventBusPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEventBusPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEventBusPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventBusPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEventBusPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEventBusPolicyResource(fields);
}

/**
 * The AWSEventBusPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEventBusPolicy = Effect.fn("AWSEventBusPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEventBusPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEventBusPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEventBusPolicyResourceTypeSchema,
      {
        propsSchema: AWSEventBusPolicyPropsSchema,
        requestSchema: AWSEventBusPolicyRequestSchema,
        outputsSchema: AWSEventBusPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEventBusPolicyResource =
      createAWSEventBusPolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

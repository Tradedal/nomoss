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
    "^arn:aws:lex:[a-z]{2}-[a-z]+-\\d{1}:\\d{12}:bot-alias\\/[A-Z0-9]{10}\\/[A-Z0-9]{10}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([A-Za-z]_?)+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const InvokedBy = Schema.Struct({
  StandardMessages: Schema.Literals([
    "AUTO",
    "ALL",
    "MENTIONS",
    "NONE",
  ]).annotate({ description: "Sets standard messages as the bot trigger." }),
  TargetedMessages: Schema.Literals(["ALL", "NONE"]).annotate({
    description: "Sets targeted messages as the bot trigger.",
  }),
}).annotate({
  description: "Specifies the type of message that triggers a bot.",
  identifier: "InvokedBy",
});

const LexConfiguration = Schema.Struct({
  RespondsTo: Schema.optionalKey(
    Schema.Literal("STANDARD_MESSAGES").annotate({
      description:
        "Determines whether the Amazon Lex V2 bot responds to all standard messages. Control messages are not supported.",
    }),
  ),
  InvokedBy: Schema.optionalKey(InvokedBy),
  LexBotAliasArn: Schema.String.annotate({
    description: "The ARN of the Amazon Lex V2 bot's alias.",
  }).check(
    Schema.isMinCodePoints(15),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  LocaleId: Schema.String.annotate({
    description: "Identifies the Amazon Lex V2 bot's language and locale.",
  }),
  WelcomeIntent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the welcome intent configured in the Amazon Lex V2 bot.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_2,
    ),
  ),
}).annotate({
  description: "The configuration for an Amazon Lex V2 bot.",
  identifier: "LexConfiguration",
});

const Configuration = Schema.Struct({ Lex: LexConfiguration }).annotate({
  description: "A structure that contains configuration data.",
  identifier: "Configuration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key in a tag." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The value in a tag." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A tag object containing a key-value pair.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AppInstanceArn: Schema.String.annotate({
    description: "The ARN of the AppInstance.",
  }).check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(1600),
    resourcePattern_3,
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the AppInstanceBot.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
  ),
  Metadata: Schema.optionalKey(
    Schema.String.annotate({
      description: "The metadata of the AppInstanceBot.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_5),
  ),
  Configuration: Configuration,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags assigned to the AppInstanceBot.",
    }),
  ),
});

export type AWSAppInstanceBotProps = typeof AWSAppInstanceBotPropsSchema.Type;

export const AWSAppInstanceBotResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "chime",
    resource: "appinstancebot",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AppInstanceArn"]],
    },
    primaryIdentifier: ["/properties/AppInstanceBotArn"],
  });

export const AWSAppInstanceBotPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAppInstanceBotResourceSchema,
);

export type AWSAppInstanceBotOutputs =
  typeof AWSAppInstanceBotOutputsSchema.Type;

export const AWSAppInstanceBotOutputsSchema = Schema.Struct({
  AppInstanceBotArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the AppInstanceBot.",
    }).check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(1600),
      resourcePattern_3,
    ),
  ),
  CreatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The time at which the AppInstanceBot was created. In epoch milliseconds.",
    }).check(Schema.isFinite()),
  ),
  LastUpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The time at which the AppInstanceBot was last updated. In epoch milliseconds.",
    }).check(Schema.isFinite()),
  ),
});

export type AWSAppInstanceBotRequest =
  typeof AWSAppInstanceBotRequestSchema.Type;

export const AWSAppInstanceBotRequestSchema = ResourceInputProperties;

/**
 * The AWSAppInstanceBotResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAppInstanceBotResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("chime"),
  resource: Schema.tag("appinstancebot"),
});

/**
 * The AWSAppInstanceBotResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAppInstanceBotResource<
  Props = AWSAppInstanceBotProps,
> extends ResourceDeclaration<
  typeof AWSAppInstanceBotResourceTypeSchema.Type,
  Props
> {
  /**
   * The AppInstanceBotArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppInstanceBotArn() {
    return this.readOutput(
      "AppInstanceBotArn",
      Schema.requiredKey(
        AWSAppInstanceBotOutputsSchema.fields.AppInstanceBotArn,
      ),
    );
  }
  /**
   * The CreatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTimestamp() {
    return this.readOutput(
      "CreatedTimestamp",
      Schema.requiredKey(
        AWSAppInstanceBotOutputsSchema.fields.CreatedTimestamp,
      ),
    );
  }
  /**
   * The LastUpdatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTimestamp() {
    return this.readOutput(
      "LastUpdatedTimestamp",
      Schema.requiredKey(
        AWSAppInstanceBotOutputsSchema.fields.LastUpdatedTimestamp,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAppInstanceBotOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAppInstanceBotOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAppInstanceBotDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAppInstanceBotDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAppInstanceBotResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAppInstanceBotResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAppInstanceBotResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAppInstanceBotResource(fields);
}

/**
 * The AWSAppInstanceBot function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAppInstanceBot = Effect.fn("AWSAppInstanceBot")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAppInstanceBotProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAppInstanceBotPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAppInstanceBotResourceTypeSchema,
      {
        propsSchema: AWSAppInstanceBotPropsSchema,
        requestSchema: AWSAppInstanceBotRequestSchema,
        outputsSchema: AWSAppInstanceBotOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAppInstanceBotResource =
      createAWSAppInstanceBotDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

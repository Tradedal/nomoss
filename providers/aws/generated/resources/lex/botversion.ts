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
  new globalThis.RegExp("^[0-9a-zA-Z]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(DRAFT|[0-9]+)$", "u"),
);

const Id = Schema.String.annotate({
  description: "Unique ID of resource",
}).check(
  Schema.isMinCodePoints(10),
  Schema.isMaxCodePoints(10),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[0-9a-zA-Z]+$",
    identifier: "Id",
  }),
);

const Description = Schema.String.annotate({
  description:
    "A description of the version. Use the description to help identify the version in lists.",
}).check(
  Schema.isMaxCodePoints(200).annotate({
    expected: "a string with at most 200 code points",
    identifier: "Description",
  }),
);

const LocaleId = Schema.String.annotate({
  description:
    "The identifier of the language and locale that the bot will be used in.",
  identifier: "LocaleId",
});

const BotVersion = Schema.String.annotate({
  description: "The version of a bot.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(5),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^(DRAFT|[0-9]+)$",
    identifier: "BotVersion",
  }),
);

const BotVersionLocaleDetails = Schema.Struct({
  SourceBotVersion: BotVersion,
}).annotate({
  description: "The version of a bot used for a bot locale.",
  identifier: "BotVersionLocaleDetails",
});

const BotVersionLocaleSpecification = Schema.Struct({
  LocaleId: LocaleId,
  BotVersionLocaleDetails: BotVersionLocaleDetails,
}).annotate({ identifier: "BotVersionLocaleSpecification" });

const BotVersionLocaleSpecificationList = Schema.Array(
  BotVersionLocaleSpecification,
)
  .annotate({
    description:
      "Specifies the locales that Amazon Lex adds to this version. You can choose the Draft version or any other previously published version for each locale.",
  })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
      identifier: "BotVersionLocaleSpecificationList",
    }),
  );

export type AWSBotVersionProps = typeof AWSBotVersionPropsSchema.Type;

export const AWSBotVersionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lex",
  resource: "botversion",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["BotId"]],
  },
  primaryIdentifier: ["/properties/BotId", "/properties/BotVersion"],
});

export const AWSBotVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    BotId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lex"),
            resource: Schema.Literal("bot"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Id,
    ]),
    Description: Schema.optionalKey(Description),
    BotVersionLocaleSpecification: BotVersionLocaleSpecificationList,
  }),
  AWSBotVersionResourceSchema,
);

export type AWSBotVersionOutputs = typeof AWSBotVersionOutputsSchema.Type;

export const AWSBotVersionOutputsSchema = Schema.Struct({
  BotVersion: Schema.optionalKey(BotVersion),
  BotId: Id,
});

export type AWSBotVersionRequest = typeof AWSBotVersionRequestSchema.Type;

export const AWSBotVersionRequestSchema = Schema.Struct({
  BotId: Id,
  Description: Schema.optionalKey(Description),
  BotVersionLocaleSpecification: BotVersionLocaleSpecificationList,
});

/**
 * The AWSBotVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBotVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lex"),
  resource: Schema.tag("botversion"),
});

/**
 * The AWSBotVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBotVersionResource<
  Props = AWSBotVersionProps,
> extends ResourceDeclaration<
  typeof AWSBotVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The BotVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BotVersion() {
    return this.readOutput(
      "BotVersion",
      Schema.requiredKey(AWSBotVersionOutputsSchema.fields.BotVersion),
    );
  }
  /**
   * The BotId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BotId() {
    return this.readOutput("BotId", AWSBotVersionOutputsSchema.fields.BotId);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBotVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBotVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBotVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBotVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBotVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBotVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBotVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBotVersionResource(fields);
}

/**
 * The AWSBotVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBotVersion = Effect.fn("AWSBotVersion")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBotVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBotVersionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBotVersionResourceTypeSchema,
    {
      propsSchema: AWSBotVersionPropsSchema,
      requestSchema: AWSBotVersionRequestSchema,
      outputsSchema: AWSBotVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBotVersionResource = createAWSBotVersionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

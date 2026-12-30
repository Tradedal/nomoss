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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[a-z]+)*:pca-connector-scep:[a-z]+(-[a-z]+)+-[1-9]\\d*:\\d{12}:connector\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[a-z]+)*:pca-connector-scep:[a-z]+(-[a-z]+)+-[1-9]\\d*:\\d{12}:connector\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\\/challenge\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",
    "u",
  ),
);

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "Tags" });

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String,
).annotate({ identifier: "Tags_1" });

export type AWSChallengeProps = typeof AWSChallengePropsSchema.Type;

export const AWSChallengeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "pcaconnectorscep",
  resource: "challenge",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ConnectorArn"]],
  },
  primaryIdentifier: ["/properties/ChallengeArn"],
});

export const AWSChallengePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ConnectorArn: Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(200),
      resourcePattern_2,
    ),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSChallengeResourceSchema,
);

export type AWSChallengeOutputs = typeof AWSChallengeOutputsSchema.Type;

export const AWSChallengeOutputsSchema = Schema.Struct({
  ChallengeArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(200),
      resourcePattern_3,
    ),
  ),
});

export type AWSChallengeRequest = typeof AWSChallengeRequestSchema.Type;

export const AWSChallengeRequestSchema = Schema.Struct({
  ConnectorArn: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(200),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSChallengeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSChallengeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pcaconnectorscep"),
  resource: Schema.tag("challenge"),
});

/**
 * The AWSChallengeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSChallengeResource<
  Props = AWSChallengeProps,
> extends ResourceDeclaration<
  typeof AWSChallengeResourceTypeSchema.Type,
  Props
> {
  /**
   * The ChallengeArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ChallengeArn() {
    return this.readOutput(
      "ChallengeArn",
      Schema.requiredKey(AWSChallengeOutputsSchema.fields.ChallengeArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSChallengeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSChallengeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSChallengeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSChallengeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSChallengeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSChallengeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSChallengeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSChallengeResource(fields);
}

/**
 * The AWSChallenge function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSChallenge = Effect.fn("AWSChallenge")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSChallengeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSChallengePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSChallengeResourceTypeSchema,
    {
      propsSchema: AWSChallengePropsSchema,
      requestSchema: AWSChallengeRequestSchema,
      outputsSchema: AWSChallengeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSChallengeResource = createAWSChallengeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

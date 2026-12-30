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
  new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  OptOutListName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the new OptOutList.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSOptOutListProps = typeof AWSOptOutListPropsSchema.Type;

export const AWSOptOutListResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "smsvoice",
  resource: "optoutlist",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["OptOutListName"]],
  },
  primaryIdentifier: ["/properties/OptOutListName"],
});

export const AWSOptOutListPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOptOutListResourceSchema,
);

export type AWSOptOutListOutputs = typeof AWSOptOutListOutputsSchema.Type;

export const AWSOptOutListOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the OptOutList.",
    }),
  ),
  OptOutListName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the new OptOutList.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
});

export type AWSOptOutListRequest = typeof AWSOptOutListRequestSchema.Type;

export const AWSOptOutListRequestSchema = ResourceInputProperties;

/**
 * The AWSOptOutListResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOptOutListResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("smsvoice"),
  resource: Schema.tag("optoutlist"),
});

/**
 * The AWSOptOutListResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOptOutListResource<
  Props = AWSOptOutListProps,
> extends ResourceDeclaration<
  typeof AWSOptOutListResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSOptOutListOutputsSchema.fields.Arn),
    );
  }
  /**
   * The OptOutListName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OptOutListName() {
    return this.readOutput(
      "OptOutListName",
      Schema.requiredKey(AWSOptOutListOutputsSchema.fields.OptOutListName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOptOutListOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSOptOutListOutputsSchema.fields, name);
  }
}

/**
 * The createAWSOptOutListDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOptOutListDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOptOutListResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOptOutListResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOptOutListResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOptOutListResource(fields);
}

/**
 * The AWSOptOutList function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOptOutList = Effect.fn("AWSOptOutList")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSOptOutListProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSOptOutListPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSOptOutListResourceTypeSchema,
    {
      propsSchema: AWSOptOutListPropsSchema,
      requestSchema: AWSOptOutListRequestSchema,
      outputsSchema: AWSOptOutListOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSOptOutListResource = createAWSOptOutListDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

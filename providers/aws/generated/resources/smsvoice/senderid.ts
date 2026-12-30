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
  new globalThis.RegExp("^[A-Z]{2}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Z0-9_-]+$", "u"),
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
  IsoCountryCode: Schema.String.annotate({
    description:
      "The two-character code, in ISO 3166-1 alpha-2 format, for the country or region.",
  }).check(resourcePattern_1),
  SenderId: Schema.String.annotate({
    description: "The sender ID string to request.",
  }).check(resourcePattern_2),
  DeletionProtectionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true the sender ID can't be deleted. By default this is set to false.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSSenderIdProps = typeof AWSSenderIdPropsSchema.Type;

export const AWSSenderIdResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "smsvoice",
  resource: "senderid",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["IsoCountryCode"], ["SenderId"]],
  },
  primaryIdentifier: ["/properties/IsoCountryCode", "/properties/SenderId"],
});

export const AWSSenderIdPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSenderIdResourceSchema,
);

export type AWSSenderIdOutputs = typeof AWSSenderIdOutputsSchema.Type;

export const AWSSenderIdOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) associated with the SenderId.",
    }),
  ),
  IsoCountryCode: Schema.String.annotate({
    description:
      "The two-character code, in ISO 3166-1 alpha-2 format, for the country or region.",
  }).check(resourcePattern_1),
  SenderId: Schema.String.annotate({
    description: "The sender ID string to request.",
  }).check(resourcePattern_2),
});

export type AWSSenderIdRequest = typeof AWSSenderIdRequestSchema.Type;

export const AWSSenderIdRequestSchema = ResourceInputProperties;

/**
 * The AWSSenderIdResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSenderIdResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("smsvoice"),
  resource: Schema.tag("senderid"),
});

/**
 * The AWSSenderIdResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSenderIdResource<
  Props = AWSSenderIdProps,
> extends ResourceDeclaration<
  typeof AWSSenderIdResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSenderIdOutputsSchema.fields.Arn),
    );
  }
  /**
   * The IsoCountryCode getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsoCountryCode() {
    return this.readOutput(
      "IsoCountryCode",
      AWSSenderIdOutputsSchema.fields.IsoCountryCode,
    );
  }
  /**
   * The SenderId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SenderId() {
    return this.readOutput(
      "SenderId",
      AWSSenderIdOutputsSchema.fields.SenderId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSenderIdOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSenderIdOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSenderIdDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSenderIdDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSenderIdResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSenderIdResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSenderIdResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSenderIdResource(fields);
}

/**
 * The AWSSenderId function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSenderId = Effect.fn("AWSSenderId")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSenderIdProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSenderIdPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSenderIdResourceTypeSchema,
    {
      propsSchema: AWSSenderIdPropsSchema,
      requestSchema: AWSSenderIdRequestSchema,
      outputsSchema: AWSSenderIdOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSenderIdResource = createAWSSenderIdDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

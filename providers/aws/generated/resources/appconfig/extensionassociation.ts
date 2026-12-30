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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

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

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

export type AWSExtensionAssociationProps =
  typeof AWSExtensionAssociationPropsSchema.Type;

export const AWSExtensionAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appconfig",
    resource: "extensionassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ExtensionIdentifier"],
        ["ResourceIdentifier"],
        ["ExtensionVersionNumber"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSExtensionAssociationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ExtensionIdentifier: Schema.optionalKey(Schema.String),
    ResourceIdentifier: Schema.optionalKey(Schema.String),
    ExtensionVersionNumber: Schema.optionalKey(Schema.Int),
    Parameters: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSExtensionAssociationResourceSchema,
);

export type AWSExtensionAssociationOutputs =
  typeof AWSExtensionAssociationOutputsSchema.Type;

export const AWSExtensionAssociationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  ResourceArn: Schema.optionalKey(Schema.String),
  ExtensionArn: Schema.optionalKey(Schema.String),
});

export type AWSExtensionAssociationRequest =
  typeof AWSExtensionAssociationRequestSchema.Type;

export const AWSExtensionAssociationRequestSchema = Schema.Struct({
  ExtensionIdentifier: Schema.optionalKey(Schema.String),
  ResourceIdentifier: Schema.optionalKey(Schema.String),
  ExtensionVersionNumber: Schema.optionalKey(Schema.Int),
  Parameters: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSExtensionAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSExtensionAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appconfig"),
  resource: Schema.tag("extensionassociation"),
});

/**
 * The AWSExtensionAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSExtensionAssociationResource<
  Props = AWSExtensionAssociationProps,
> extends ResourceDeclaration<
  typeof AWSExtensionAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSExtensionAssociationOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSExtensionAssociationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ResourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceArn() {
    return this.readOutput(
      "ResourceArn",
      Schema.requiredKey(
        AWSExtensionAssociationOutputsSchema.fields.ResourceArn,
      ),
    );
  }
  /**
   * The ExtensionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ExtensionArn() {
    return this.readOutput(
      "ExtensionArn",
      Schema.requiredKey(
        AWSExtensionAssociationOutputsSchema.fields.ExtensionArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSExtensionAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSExtensionAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSExtensionAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSExtensionAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSExtensionAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSExtensionAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSExtensionAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSExtensionAssociationResource(fields);
}

/**
 * The AWSExtensionAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSExtensionAssociation = Effect.fn("AWSExtensionAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSExtensionAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSExtensionAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSExtensionAssociationResourceTypeSchema,
      {
        propsSchema: AWSExtensionAssociationPropsSchema,
        requestSchema: AWSExtensionAssociationRequestSchema,
        outputsSchema: AWSExtensionAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSExtensionAssociationResource =
      createAWSExtensionAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag's key." }),
  Value: Schema.String.annotate({ description: "The tag's value." }),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of custom data identifier.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of custom data identifier.",
    }),
  ),
  Regex: Schema.String.annotate({
    description: "Regular expression for custom data identifier.",
  }),
  MaximumMatchDistance: Schema.optionalKey(
    Schema.Number.annotate({ description: "Maximum match distance." }).check(
      Schema.isInt(),
    ),
  ),
  Keywords: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Keywords to be matched against.",
    }),
  ),
  IgnoreWords: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Words to be ignored.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "A collection of tags associated with a resource",
    }),
  ),
});

export type AWSCustomDataIdentifierProps =
  typeof AWSCustomDataIdentifierPropsSchema.Type;

export const AWSCustomDataIdentifierResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "macie",
    resource: "customdataidentifier",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["Description"],
        ["Regex"],
        ["MaximumMatchDistance"],
        ["Keywords"],
        ["IgnoreWords"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSCustomDataIdentifierPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCustomDataIdentifierResourceSchema,
);

export type AWSCustomDataIdentifierOutputs =
  typeof AWSCustomDataIdentifierOutputsSchema.Type;

export const AWSCustomDataIdentifierOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "Custom data identifier ID." }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Custom data identifier ARN." }),
  ),
});

export type AWSCustomDataIdentifierRequest =
  typeof AWSCustomDataIdentifierRequestSchema.Type;

export const AWSCustomDataIdentifierRequestSchema = ResourceInputProperties;

/**
 * The AWSCustomDataIdentifierResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCustomDataIdentifierResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("macie"),
  resource: Schema.tag("customdataidentifier"),
});

/**
 * The AWSCustomDataIdentifierResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCustomDataIdentifierResource<
  Props = AWSCustomDataIdentifierProps,
> extends ResourceDeclaration<
  typeof AWSCustomDataIdentifierResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCustomDataIdentifierOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCustomDataIdentifierOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCustomDataIdentifierOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSCustomDataIdentifierOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCustomDataIdentifierDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCustomDataIdentifierDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCustomDataIdentifierResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCustomDataIdentifierResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCustomDataIdentifierResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCustomDataIdentifierResource(fields);
}

/**
 * The AWSCustomDataIdentifier function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCustomDataIdentifier = Effect.fn("AWSCustomDataIdentifier")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCustomDataIdentifierProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSCustomDataIdentifierPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCustomDataIdentifierResourceTypeSchema,
      {
        propsSchema: AWSCustomDataIdentifierPropsSchema,
        requestSchema: AWSCustomDataIdentifierRequestSchema,
        outputsSchema: AWSCustomDataIdentifierOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCustomDataIdentifierResource =
      createAWSCustomDataIdentifierDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

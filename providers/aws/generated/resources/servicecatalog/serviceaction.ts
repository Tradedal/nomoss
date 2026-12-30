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

const DefinitionParameter = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  Value: Schema.String.check(Schema.isMaxCodePoints(4096)),
}).annotate({ identifier: "DefinitionParameter" });

const ResourceInputProperties = Schema.Struct({
  AcceptLanguage: Schema.optionalKey(Schema.Literals(["en", "jp", "zh"])),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  DefinitionType: Schema.Literal("SSM_AUTOMATION"),
  Definition: Schema.Array(DefinitionParameter),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
});

export type AWSServiceActionProps = typeof AWSServiceActionPropsSchema.Type;

export const AWSServiceActionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalog",
    resource: "serviceaction",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSServiceActionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSServiceActionResourceSchema,
);

export type AWSServiceActionOutputs = typeof AWSServiceActionOutputsSchema.Type;

export const AWSServiceActionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
});

export type AWSServiceActionRequest = typeof AWSServiceActionRequestSchema.Type;

export const AWSServiceActionRequestSchema = ResourceInputProperties;

/**
 * The AWSServiceActionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceActionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalog"),
  resource: Schema.tag("serviceaction"),
});

/**
 * The AWSServiceActionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceActionResource<
  Props = AWSServiceActionProps,
> extends ResourceDeclaration<
  typeof AWSServiceActionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSServiceActionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServiceActionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSServiceActionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSServiceActionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceActionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServiceActionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceActionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceActionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceActionResource(fields);
}

/**
 * The AWSServiceAction function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServiceAction = Effect.fn("AWSServiceAction")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSServiceActionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSServiceActionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSServiceActionResourceTypeSchema,
      {
        propsSchema: AWSServiceActionPropsSchema,
        requestSchema: AWSServiceActionRequestSchema,
        outputsSchema: AWSServiceActionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSServiceActionResource =
      createAWSServiceActionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

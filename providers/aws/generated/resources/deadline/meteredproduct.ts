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
  new globalThis.RegExp("^le-[0-9a-f]{32}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-z]{1,32}-[.0-9a-z]{1,32}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):deadline:[a-z0-9-]+:[0-9]{12}:license-endpoint\\/le-[0-9a-z]{32}\\/metered-product\\/[0-9a-z]{1,32}-[.0-9a-z]{1,32}",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  LicenseEndpointId: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ProductId: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
});

export type AWSMeteredProductProps = typeof AWSMeteredProductPropsSchema.Type;

export const AWSMeteredProductResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "deadline",
    resource: "meteredproduct",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["LicenseEndpointId"], ["ProductId"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSMeteredProductPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMeteredProductResourceSchema,
);

export type AWSMeteredProductOutputs =
  typeof AWSMeteredProductOutputsSchema.Type;

export const AWSMeteredProductOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  Port: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1024),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  Family: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  Vendor: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
});

export type AWSMeteredProductRequest =
  typeof AWSMeteredProductRequestSchema.Type;

export const AWSMeteredProductRequestSchema = ResourceInputProperties;

/**
 * The AWSMeteredProductResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMeteredProductResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("deadline"),
  resource: Schema.tag("meteredproduct"),
});

/**
 * The AWSMeteredProductResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMeteredProductResource<
  Props = AWSMeteredProductProps,
> extends ResourceDeclaration<
  typeof AWSMeteredProductResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSMeteredProductOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Port getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Port() {
    return this.readOutput(
      "Port",
      Schema.requiredKey(AWSMeteredProductOutputsSchema.fields.Port),
    );
  }
  /**
   * The Family getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Family() {
    return this.readOutput(
      "Family",
      Schema.requiredKey(AWSMeteredProductOutputsSchema.fields.Family),
    );
  }
  /**
   * The Vendor getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Vendor() {
    return this.readOutput(
      "Vendor",
      Schema.requiredKey(AWSMeteredProductOutputsSchema.fields.Vendor),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMeteredProductOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMeteredProductOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMeteredProductDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMeteredProductDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMeteredProductResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMeteredProductResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMeteredProductResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMeteredProductResource(fields);
}

/**
 * The AWSMeteredProduct function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMeteredProduct = Effect.fn("AWSMeteredProduct")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMeteredProductProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMeteredProductPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMeteredProductResourceTypeSchema,
      {
        propsSchema: AWSMeteredProductPropsSchema,
        requestSchema: AWSMeteredProductRequestSchema,
        outputsSchema: AWSMeteredProductOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMeteredProductResource =
      createAWSMeteredProductDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

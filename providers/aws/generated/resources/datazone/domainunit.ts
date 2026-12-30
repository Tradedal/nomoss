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
  new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\w -]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9_-]+$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  DomainIdentifier: Schema.String.annotate({
    description: "The ID of the domain where you want to create a domain unit.",
  }).check(resourcePattern_1),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the domain unit.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  Name: Schema.String.annotate({
    description: "The name of the domain unit.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  ParentDomainUnitIdentifier: Schema.String.annotate({
    description: "The ID of the parent domain unit.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
});

export type AWSDomainUnitProps = typeof AWSDomainUnitPropsSchema.Type;

export const AWSDomainUnitResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "datazone",
  resource: "domainunit",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainIdentifier"], ["ParentDomainUnitIdentifier"]],
  },
  primaryIdentifier: ["/properties/DomainId", "/properties/Id"],
});

export const AWSDomainUnitPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDomainUnitResourceSchema,
);

export type AWSDomainUnitOutputs = typeof AWSDomainUnitOutputsSchema.Type;

export const AWSDomainUnitOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp at which the domain unit was created.",
      format: "date-time",
    }),
  ),
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the domain where the domain unit was created.",
    }).check(resourcePattern_1),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the domain unit." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  Identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the domain unit that you want to get.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  ParentDomainUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the parent domain unit.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp at which the domain unit was last updated.",
      format: "date-time",
    }),
  ),
});

export type AWSDomainUnitRequest = typeof AWSDomainUnitRequestSchema.Type;

export const AWSDomainUnitRequestSchema = ResourceInputProperties;

/**
 * The AWSDomainUnitResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainUnitResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("domainunit"),
});

/**
 * The AWSDomainUnitResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainUnitResource<
  Props = AWSDomainUnitProps,
> extends ResourceDeclaration<
  typeof AWSDomainUnitResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDomainUnitOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput(
      "DomainId",
      Schema.requiredKey(AWSDomainUnitOutputsSchema.fields.DomainId),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDomainUnitOutputsSchema.fields.Id),
    );
  }
  /**
   * The Identifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Identifier() {
    return this.readOutput(
      "Identifier",
      Schema.requiredKey(AWSDomainUnitOutputsSchema.fields.Identifier),
    );
  }
  /**
   * The ParentDomainUnitId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ParentDomainUnitId() {
    return this.readOutput(
      "ParentDomainUnitId",
      Schema.requiredKey(AWSDomainUnitOutputsSchema.fields.ParentDomainUnitId),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSDomainUnitOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDomainUnitOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDomainUnitOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDomainUnitDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainUnitDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDomainUnitResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainUnitResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainUnitResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainUnitResource(fields);
}

/**
 * The AWSDomainUnit function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomainUnit = Effect.fn("AWSDomainUnit")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDomainUnitProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDomainUnitPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDomainUnitResourceTypeSchema,
    {
      propsSchema: AWSDomainUnitPropsSchema,
      requestSchema: AWSDomainUnitRequestSchema,
      outputsSchema: AWSDomainUnitOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDomainUnitResource = createAWSDomainUnitDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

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
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]{1,99}$", "u"),
);

export type AWSServiceActionAssociationProps =
  typeof AWSServiceActionAssociationPropsSchema.Type;

export const AWSServiceActionAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalog",
    resource: "serviceactionassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ProductId"],
        ["ProvisioningArtifactId"],
        ["ServiceActionId"],
      ],
    },
    primaryIdentifier: [
      "/properties/ProductId",
      "/properties/ProvisioningArtifactId",
      "/properties/ServiceActionId",
    ],
  });

export const AWSServiceActionAssociationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ProductId: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_1,
    ),
    ProvisioningArtifactId: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_1,
    ),
    ServiceActionId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("servicecatalog"),
            resource: Schema.Literal("serviceaction"),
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
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(100),
        resourcePattern_1,
      ),
    ]),
  }),
  AWSServiceActionAssociationResourceSchema,
);

export type AWSServiceActionAssociationOutputs =
  typeof AWSServiceActionAssociationOutputsSchema.Type;

export const AWSServiceActionAssociationOutputsSchema = Schema.Struct({
  ProductId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  ProvisioningArtifactId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  ServiceActionId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
});

export type AWSServiceActionAssociationRequest =
  typeof AWSServiceActionAssociationRequestSchema.Type;

export const AWSServiceActionAssociationRequestSchema = Schema.Struct({
  ProductId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  ProvisioningArtifactId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  ServiceActionId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
});

/**
 * The AWSServiceActionAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceActionAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalog"),
  resource: Schema.tag("serviceactionassociation"),
});

/**
 * The AWSServiceActionAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceActionAssociationResource<
  Props = AWSServiceActionAssociationProps,
> extends ResourceDeclaration<
  typeof AWSServiceActionAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ProductId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProductId() {
    return this.readOutput(
      "ProductId",
      AWSServiceActionAssociationOutputsSchema.fields.ProductId,
    );
  }
  /**
   * The ProvisioningArtifactId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProvisioningArtifactId() {
    return this.readOutput(
      "ProvisioningArtifactId",
      AWSServiceActionAssociationOutputsSchema.fields.ProvisioningArtifactId,
    );
  }
  /**
   * The ServiceActionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceActionId() {
    return this.readOutput(
      "ServiceActionId",
      AWSServiceActionAssociationOutputsSchema.fields.ServiceActionId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSServiceActionAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSServiceActionAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSServiceActionAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceActionAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServiceActionAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceActionAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceActionAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceActionAssociationResource(fields);
}

/**
 * The AWSServiceActionAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServiceActionAssociation = Effect.fn(
  "AWSServiceActionAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSServiceActionAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSServiceActionAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSServiceActionAssociationResourceTypeSchema,
    {
      propsSchema: AWSServiceActionAssociationPropsSchema,
      requestSchema: AWSServiceActionAssociationRequestSchema,
      outputsSchema: AWSServiceActionAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSServiceActionAssociationResource =
    createAWSServiceActionAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

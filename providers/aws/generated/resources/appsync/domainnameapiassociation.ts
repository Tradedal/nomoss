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
  new globalThis.RegExp("^(\\*[a-z\\d-]*\\.)?([a-z\\d-]+\\.)+[a-z\\d-]+$", "u"),
);

export type AWSDomainNameApiAssociationProps =
  typeof AWSDomainNameApiAssociationPropsSchema.Type;

export const AWSDomainNameApiAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appsync",
    resource: "domainnameapiassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainName"]],
    },
    primaryIdentifier: ["/properties/ApiAssociationIdentifier"],
  });

export const AWSDomainNameApiAssociationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DomainName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("domainname"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["DomainName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(253),
        resourcePattern_1,
      ),
    ]),
    ApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("graphqlapi"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("api"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  }),
  AWSDomainNameApiAssociationResourceSchema,
);

export type AWSDomainNameApiAssociationOutputs =
  typeof AWSDomainNameApiAssociationOutputsSchema.Type;

export const AWSDomainNameApiAssociationOutputsSchema = Schema.Struct({
  ApiAssociationIdentifier: Schema.optionalKey(Schema.String),
});

export type AWSDomainNameApiAssociationRequest =
  typeof AWSDomainNameApiAssociationRequestSchema.Type;

export const AWSDomainNameApiAssociationRequestSchema = Schema.Struct({
  DomainName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(253),
    resourcePattern_1,
  ),
  ApiId: Schema.String,
});

/**
 * The AWSDomainNameApiAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainNameApiAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appsync"),
  resource: Schema.tag("domainnameapiassociation"),
});

/**
 * The AWSDomainNameApiAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainNameApiAssociationResource<
  Props = AWSDomainNameApiAssociationProps,
> extends ResourceDeclaration<
  typeof AWSDomainNameApiAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApiAssociationIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApiAssociationIdentifier() {
    return this.readOutput(
      "ApiAssociationIdentifier",
      Schema.requiredKey(
        AWSDomainNameApiAssociationOutputsSchema.fields
          .ApiAssociationIdentifier,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSDomainNameApiAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDomainNameApiAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDomainNameApiAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainNameApiAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDomainNameApiAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainNameApiAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainNameApiAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainNameApiAssociationResource(fields);
}

/**
 * The AWSDomainNameApiAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomainNameApiAssociation = Effect.fn(
  "AWSDomainNameApiAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDomainNameApiAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSDomainNameApiAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDomainNameApiAssociationResourceTypeSchema,
    {
      propsSchema: AWSDomainNameApiAssociationPropsSchema,
      requestSchema: AWSDomainNameApiAssociationRequestSchema,
      outputsSchema: AWSDomainNameApiAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDomainNameApiAssociationResource =
    createAWSDomainNameApiAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

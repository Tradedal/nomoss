// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSDomainNameApiAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("domainnameapiassociation"),
});

/**
 * The AWSDomainNameApiAssociationResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSDomainNameApiAssociationResource<
  Props = AWSDomainNameApiAssociationProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "domainnameapiassociation";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "appsync",
        resource: "domainnameapiassociation",
      },
    });
  }
  /**
   * The ApiAssociationIdentifier getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ApiAssociationIdentifier(): Required<AWSDomainNameApiAssociationOutputs>["ApiAssociationIdentifier"] {
    const value: Required<AWSDomainNameApiAssociationOutputs>["ApiAssociationIdentifier"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiAssociationIdentifier",
        Schema.requiredKey(
          AWSDomainNameApiAssociationOutputsSchema.fields
            .ApiAssociationIdentifier,
        ),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<
    Name extends keyof typeof AWSDomainNameApiAssociationOutputsSchema.fields,
  >(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSDomainNameApiAssociationOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSDomainNameApiAssociationDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSDomainNameApiAssociationDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainNameApiAssociationResource<Props> {
  const resource: AWSDomainNameApiAssociationResource<Props> =
    new AWSDomainNameApiAssociationResource<Props>(key, props, binding);
  return resource;
}

export const AWSDomainNameApiAssociation = Effect.fn(
  "AWSDomainNameApiAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSDomainNameApiAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(
    AWSDomainNameApiAssociationPropsSchema,
  )(input.props);
  yield* declaration.registerEntity(
    AWSDomainNameApiAssociationResourceTypeSchema,
    {
      propsSchema: AWSDomainNameApiAssociationPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSDomainNameApiAssociationRequestSchema,
      outputsSchema: AWSDomainNameApiAssociationOutputsSchema,
      props,
    },
  );
  const resource: AWSDomainNameApiAssociationResource =
    createAWSDomainNameApiAssociationDeclaration(
      key,
      props,
      declaration.outputs,
    );
  return resource;
});

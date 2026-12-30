// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const EndpointConfiguration = Schema.Struct({
  Types: Schema.optionalKey(Schema.Array(Schema.String)),
  IpAddressType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EndpointConfiguration" });

const ResourceInputAlternatives = Schema.Literals([
  "BASE_PATH_MAPPING_ONLY",
  "ROUTING_RULE_THEN_BASE_PATH_MAPPING",
  "ROUTING_RULE_ONLY",
]).annotate({
  description:
    "The valid routing modes are [BASE_PATH_MAPPING_ONLY], [ROUTING_RULE_THEN_BASE_PATH_MAPPING] and [ROUTING_RULE_ONLY]. All other inputs are invalid.",
});

const Tag = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag);

export type AWSDomainNameV2Props = typeof AWSDomainNameV2PropsSchema.Type;

export const AWSDomainNameV2ResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigateway",
    resource: "domainnamev2",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DomainName"],
        ["SecurityPolicy"],
        ["EndpointConfiguration"],
      ],
    },
    primaryIdentifier: ["/properties/DomainNameArn"],
  });

export const AWSDomainNameV2PropsSchema = annotateResourceSchema(
  Schema.Struct({
    CertificateArn: Schema.optionalKey(Schema.String),
    DomainName: Schema.optionalKey(Schema.String),
    EndpointConfiguration: Schema.optionalKey(EndpointConfiguration),
    SecurityPolicy: Schema.optionalKey(Schema.String),
    EndpointAccessMode: Schema.optionalKey(Schema.String),
    Policy: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]),
    ),
    RoutingMode: Schema.optionalKey(ResourceInputAlternatives),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDomainNameV2ResourceSchema,
);

export type AWSDomainNameV2Outputs = typeof AWSDomainNameV2OutputsSchema.Type;

export const AWSDomainNameV2OutputsSchema = Schema.Struct({
  DomainNameId: Schema.optionalKey(Schema.String),
  DomainNameArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The amazon resource name (ARN) of the domain name resource.",
    }),
  ),
});

export type AWSDomainNameV2Request = typeof AWSDomainNameV2RequestSchema.Type;

export const AWSDomainNameV2RequestSchema = Schema.Struct({
  CertificateArn: Schema.optionalKey(Schema.String),
  DomainName: Schema.optionalKey(Schema.String),
  EndpointConfiguration: Schema.optionalKey(EndpointConfiguration),
  SecurityPolicy: Schema.optionalKey(Schema.String),
  EndpointAccessMode: Schema.optionalKey(Schema.String),
  Policy: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]),
  ),
  RoutingMode: Schema.optionalKey(ResourceInputAlternatives),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDomainNameV2ResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainNameV2ResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("domainnamev2"),
});

/**
 * The AWSDomainNameV2Resource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainNameV2Resource<
  Props = AWSDomainNameV2Props,
> extends ResourceDeclaration<
  typeof AWSDomainNameV2ResourceTypeSchema.Type,
  Props
> {
  /**
   * The DomainNameId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainNameId() {
    return this.readOutput(
      "DomainNameId",
      Schema.requiredKey(AWSDomainNameV2OutputsSchema.fields.DomainNameId),
    );
  }
  /**
   * The DomainNameArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainNameArn() {
    return this.readOutput(
      "DomainNameArn",
      Schema.requiredKey(AWSDomainNameV2OutputsSchema.fields.DomainNameArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDomainNameV2OutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDomainNameV2OutputsSchema.fields, name);
  }
}

/**
 * The createAWSDomainNameV2Declaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainNameV2Declaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDomainNameV2ResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainNameV2Resource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainNameV2ResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainNameV2Resource(fields);
}

/**
 * The AWSDomainNameV2 function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomainNameV2 = Effect.fn("AWSDomainNameV2")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDomainNameV2Props;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDomainNameV2PropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDomainNameV2ResourceTypeSchema,
    {
      propsSchema: AWSDomainNameV2PropsSchema,
      requestSchema: AWSDomainNameV2RequestSchema,
      outputsSchema: AWSDomainNameV2OutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDomainNameV2Resource = createAWSDomainNameV2Declaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

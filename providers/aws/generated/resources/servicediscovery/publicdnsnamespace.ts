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

const SOA = Schema.Struct({ TTL: Schema.optionalKey(Schema.Finite) }).annotate({
  identifier: "SOA",
});

const PublicDnsPropertiesMutable = Schema.Struct({
  SOA: Schema.optionalKey(SOA),
}).annotate({ identifier: "PublicDnsPropertiesMutable" });

const Properties = Schema.Struct({
  DnsProperties: Schema.optionalKey(PublicDnsPropertiesMutable),
}).annotate({ identifier: "Properties" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  Properties: Schema.optionalKey(Properties),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  Name: Schema.String,
});

export type AWSPublicDnsNamespaceProps =
  typeof AWSPublicDnsNamespacePropsSchema.Type;

export const AWSPublicDnsNamespaceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicediscovery",
    resource: "publicdnsnamespace",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSPublicDnsNamespacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPublicDnsNamespaceResourceSchema,
);

export type AWSPublicDnsNamespaceOutputs =
  typeof AWSPublicDnsNamespaceOutputsSchema.Type;

export const AWSPublicDnsNamespaceOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  HostedZoneId: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSPublicDnsNamespaceRequest =
  typeof AWSPublicDnsNamespaceRequestSchema.Type;

export const AWSPublicDnsNamespaceRequestSchema = ResourceInputProperties;

/**
 * The AWSPublicDnsNamespaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPublicDnsNamespaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicediscovery"),
  resource: Schema.tag("publicdnsnamespace"),
});

/**
 * The AWSPublicDnsNamespaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPublicDnsNamespaceResource<
  Props = AWSPublicDnsNamespaceProps,
> extends ResourceDeclaration<
  typeof AWSPublicDnsNamespaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPublicDnsNamespaceOutputsSchema.fields.Id),
    );
  }
  /**
   * The HostedZoneId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HostedZoneId() {
    return this.readOutput(
      "HostedZoneId",
      Schema.requiredKey(
        AWSPublicDnsNamespaceOutputsSchema.fields.HostedZoneId,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPublicDnsNamespaceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPublicDnsNamespaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSPublicDnsNamespaceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPublicDnsNamespaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPublicDnsNamespaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPublicDnsNamespaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPublicDnsNamespaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPublicDnsNamespaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPublicDnsNamespaceResource(fields);
}

/**
 * The AWSPublicDnsNamespace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPublicDnsNamespace = Effect.fn("AWSPublicDnsNamespace")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPublicDnsNamespaceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPublicDnsNamespacePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPublicDnsNamespaceResourceTypeSchema,
      {
        propsSchema: AWSPublicDnsNamespacePropsSchema,
        requestSchema: AWSPublicDnsNamespaceRequestSchema,
        outputsSchema: AWSPublicDnsNamespaceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPublicDnsNamespaceResource =
      createAWSPublicDnsNamespaceDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

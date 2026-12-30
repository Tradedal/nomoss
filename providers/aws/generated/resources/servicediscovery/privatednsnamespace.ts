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

const PrivateDnsPropertiesMutable = Schema.Struct({
  SOA: Schema.optionalKey(SOA),
}).annotate({ identifier: "PrivateDnsPropertiesMutable" });

const Properties = Schema.Struct({
  DnsProperties: Schema.optionalKey(PrivateDnsPropertiesMutable),
}).annotate({ identifier: "Properties" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  Vpc: Schema.String,
  Properties: Schema.optionalKey(Properties),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  Name: Schema.String,
});

export type AWSPrivateDnsNamespaceProps =
  typeof AWSPrivateDnsNamespacePropsSchema.Type;

export const AWSPrivateDnsNamespaceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicediscovery",
    resource: "privatednsnamespace",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Vpc"], ["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSPrivateDnsNamespacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPrivateDnsNamespaceResourceSchema,
);

export type AWSPrivateDnsNamespaceOutputs =
  typeof AWSPrivateDnsNamespaceOutputsSchema.Type;

export const AWSPrivateDnsNamespaceOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  HostedZoneId: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSPrivateDnsNamespaceRequest =
  typeof AWSPrivateDnsNamespaceRequestSchema.Type;

export const AWSPrivateDnsNamespaceRequestSchema = ResourceInputProperties;

/**
 * The AWSPrivateDnsNamespaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPrivateDnsNamespaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicediscovery"),
  resource: Schema.tag("privatednsnamespace"),
});

/**
 * The AWSPrivateDnsNamespaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPrivateDnsNamespaceResource<
  Props = AWSPrivateDnsNamespaceProps,
> extends ResourceDeclaration<
  typeof AWSPrivateDnsNamespaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPrivateDnsNamespaceOutputsSchema.fields.Id),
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
        AWSPrivateDnsNamespaceOutputsSchema.fields.HostedZoneId,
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
      Schema.requiredKey(AWSPrivateDnsNamespaceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPrivateDnsNamespaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSPrivateDnsNamespaceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPrivateDnsNamespaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPrivateDnsNamespaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPrivateDnsNamespaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPrivateDnsNamespaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPrivateDnsNamespaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPrivateDnsNamespaceResource(fields);
}

/**
 * The AWSPrivateDnsNamespace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPrivateDnsNamespace = Effect.fn("AWSPrivateDnsNamespace")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPrivateDnsNamespaceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPrivateDnsNamespacePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPrivateDnsNamespaceResourceTypeSchema,
      {
        propsSchema: AWSPrivateDnsNamespacePropsSchema,
        requestSchema: AWSPrivateDnsNamespaceRequestSchema,
        outputsSchema: AWSPrivateDnsNamespaceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPrivateDnsNamespaceResource =
      createAWSPrivateDnsNamespaceDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

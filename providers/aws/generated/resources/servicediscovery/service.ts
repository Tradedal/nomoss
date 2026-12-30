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

const HealthCheckCustomConfig = Schema.Struct({
  FailureThreshold: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "HealthCheckCustomConfig" });

const DnsRecord = Schema.Struct({
  TTL: Schema.Finite,
  Type: Schema.String,
}).annotate({ identifier: "DnsRecord" });

const DnsConfig = Schema.Struct({
  DnsRecords: Schema.Array(DnsRecord),
  RoutingPolicy: Schema.optionalKey(Schema.String),
  NamespaceId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DnsConfig" });

const HealthCheckConfig = Schema.Struct({
  Type: Schema.String,
  ResourcePath: Schema.optionalKey(Schema.String),
  FailureThreshold: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "HealthCheckConfig" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag);

export type AWSServiceProps = typeof AWSServicePropsSchema.Type;

export const AWSServiceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "servicediscovery",
  resource: "service",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["HealthCheckCustomConfig"],
      ["Name"],
      ["Type"],
      ["NamespaceId"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSServicePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Type: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
    HealthCheckCustomConfig: Schema.optionalKey(HealthCheckCustomConfig),
    DnsConfig: Schema.optionalKey(DnsConfig),
    ServiceAttributes: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    NamespaceId: Schema.optionalKey(Schema.String),
    HealthCheckConfig: Schema.optionalKey(HealthCheckConfig),
    Tags: Schema.optionalKey(ResourceInputItems),
    Name: Schema.optionalKey(Schema.String),
  }),
  AWSServiceResourceSchema,
);

export type AWSServiceOutputs = typeof AWSServiceOutputsSchema.Type;

export const AWSServiceOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSServiceRequest = typeof AWSServiceRequestSchema.Type;

export const AWSServiceRequestSchema = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  HealthCheckCustomConfig: Schema.optionalKey(HealthCheckCustomConfig),
  DnsConfig: Schema.optionalKey(DnsConfig),
  ServiceAttributes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  NamespaceId: Schema.optionalKey(Schema.String),
  HealthCheckConfig: Schema.optionalKey(HealthCheckConfig),
  Tags: Schema.optionalKey(ResourceInputItems),
  Name: Schema.optionalKey(Schema.String),
});

/**
 * The AWSServiceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicediscovery"),
  resource: Schema.tag("service"),
});

/**
 * The AWSServiceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceResource<
  Props = AWSServiceProps,
> extends ResourceDeclaration<typeof AWSServiceResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServiceOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSServiceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSServiceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServiceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceResource(fields);
}

/**
 * The AWSService function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSService = Effect.fn("AWSService")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSServiceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSServicePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSServiceResourceTypeSchema,
    {
      propsSchema: AWSServicePropsSchema,
      requestSchema: AWSServiceRequestSchema,
      outputsSchema: AWSServiceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSServiceResource = createAWSServiceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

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

const IpAddress = Schema.String.annotate({ identifier: "IpAddress" });

const FilterPortRange = Schema.Struct({
  FromPort: Schema.optionalKey(Schema.Int),
  ToPort: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "FilterPortRange" });

const PathFilter = Schema.Struct({
  SourceAddress: Schema.optionalKey(IpAddress),
  SourcePortRange: Schema.optionalKey(FilterPortRange),
  DestinationAddress: Schema.optionalKey(IpAddress),
  DestinationPortRange: Schema.optionalKey(FilterPortRange),
}).annotate({ identifier: "PathFilter" });

const Protocol = Schema.Literals(["tcp", "udp"]).annotate({
  identifier: "Protocol",
});

const Port = Schema.Number.check(
  Schema.isInt().annotate({ expected: "an integer", identifier: "Port" }),
);

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  SourceIp: Schema.optionalKey(IpAddress),
  FilterAtSource: Schema.optionalKey(PathFilter),
  FilterAtDestination: Schema.optionalKey(PathFilter),
  DestinationIp: Schema.optionalKey(IpAddress),
  Source: Schema.String,
  Destination: Schema.optionalKey(Schema.String),
  Protocol: Protocol,
  DestinationPort: Schema.optionalKey(Port),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSNetworkInsightsPathProps =
  typeof AWSNetworkInsightsPathPropsSchema.Type;

export const AWSNetworkInsightsPathResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "networkinsightspath",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["SourceIp"],
        ["DestinationIp"],
        ["Source"],
        ["Destination"],
        ["Protocol"],
        ["DestinationPort"],
        ["FilterAtSource"],
        ["FilterAtDestination"],
      ],
    },
    primaryIdentifier: ["/properties/NetworkInsightsPathId"],
  });

export const AWSNetworkInsightsPathPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNetworkInsightsPathResourceSchema,
);

export type AWSNetworkInsightsPathOutputs =
  typeof AWSNetworkInsightsPathOutputsSchema.Type;

export const AWSNetworkInsightsPathOutputsSchema = Schema.Struct({
  NetworkInsightsPathId: Schema.optionalKey(Schema.String),
  NetworkInsightsPathArn: Schema.optionalKey(Schema.String),
  CreatedDate: Schema.optionalKey(Schema.String),
  SourceArn: Schema.optionalKey(Schema.String),
  DestinationArn: Schema.optionalKey(Schema.String),
});

export type AWSNetworkInsightsPathRequest =
  typeof AWSNetworkInsightsPathRequestSchema.Type;

export const AWSNetworkInsightsPathRequestSchema = ResourceInputProperties;

/**
 * The AWSNetworkInsightsPathResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNetworkInsightsPathResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("networkinsightspath"),
});

/**
 * The AWSNetworkInsightsPathResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNetworkInsightsPathResource<
  Props = AWSNetworkInsightsPathProps,
> extends ResourceDeclaration<
  typeof AWSNetworkInsightsPathResourceTypeSchema.Type,
  Props
> {
  /**
   * The NetworkInsightsPathId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInsightsPathId() {
    return this.readOutput(
      "NetworkInsightsPathId",
      Schema.requiredKey(
        AWSNetworkInsightsPathOutputsSchema.fields.NetworkInsightsPathId,
      ),
    );
  }
  /**
   * The NetworkInsightsPathArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInsightsPathArn() {
    return this.readOutput(
      "NetworkInsightsPathArn",
      Schema.requiredKey(
        AWSNetworkInsightsPathOutputsSchema.fields.NetworkInsightsPathArn,
      ),
    );
  }
  /**
   * The CreatedDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedDate() {
    return this.readOutput(
      "CreatedDate",
      Schema.requiredKey(
        AWSNetworkInsightsPathOutputsSchema.fields.CreatedDate,
      ),
    );
  }
  /**
   * The SourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceArn() {
    return this.readOutput(
      "SourceArn",
      Schema.requiredKey(AWSNetworkInsightsPathOutputsSchema.fields.SourceArn),
    );
  }
  /**
   * The DestinationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DestinationArn() {
    return this.readOutput(
      "DestinationArn",
      Schema.requiredKey(
        AWSNetworkInsightsPathOutputsSchema.fields.DestinationArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNetworkInsightsPathOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSNetworkInsightsPathOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSNetworkInsightsPathDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNetworkInsightsPathDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNetworkInsightsPathResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNetworkInsightsPathResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNetworkInsightsPathResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNetworkInsightsPathResource(fields);
}

/**
 * The AWSNetworkInsightsPath function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNetworkInsightsPath = Effect.fn("AWSNetworkInsightsPath")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSNetworkInsightsPathProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSNetworkInsightsPathPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSNetworkInsightsPathResourceTypeSchema,
      {
        propsSchema: AWSNetworkInsightsPathPropsSchema,
        requestSchema: AWSNetworkInsightsPathRequestSchema,
        outputsSchema: AWSNetworkInsightsPathOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSNetworkInsightsPathResource =
      createAWSNetworkInsightsPathDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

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

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const Protocol = Schema.Literals(["tcp", "udp"]).annotate({
  identifier: "Protocol",
});

const PacketHeaderStatementRequest = Schema.Struct({
  SourceAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
  DestinationAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
  SourcePorts: Schema.optionalKey(Schema.Array(Schema.String)),
  DestinationPorts: Schema.optionalKey(Schema.Array(Schema.String)),
  SourcePrefixLists: Schema.optionalKey(Schema.Array(Schema.String)),
  DestinationPrefixLists: Schema.optionalKey(Schema.Array(Schema.String)),
  Protocols: Schema.optionalKey(Schema.Array(Protocol)),
}).annotate({ identifier: "PacketHeaderStatementRequest" });

const ResourceStatementRequest = Schema.Struct({
  Resources: Schema.optionalKey(Schema.Array(Schema.String)),
  ResourceTypes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "ResourceStatementRequest" });

const PathStatementRequest = Schema.Struct({
  PacketHeaderStatement: Schema.optionalKey(PacketHeaderStatementRequest),
  ResourceStatement: Schema.optionalKey(ResourceStatementRequest),
}).annotate({ identifier: "PathStatementRequest" });

const ThroughResourcesStatementRequest = Schema.Struct({
  ResourceStatement: Schema.optionalKey(ResourceStatementRequest),
}).annotate({ identifier: "ThroughResourcesStatementRequest" });

const AccessScopePathRequest = Schema.Struct({
  Source: Schema.optionalKey(PathStatementRequest),
  Destination: Schema.optionalKey(PathStatementRequest),
  ThroughResources: Schema.optionalKey(
    Schema.Array(ThroughResourcesStatementRequest),
  ),
}).annotate({ identifier: "AccessScopePathRequest" });

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  MatchPaths: Schema.optionalKey(Schema.Array(AccessScopePathRequest)),
  ExcludePaths: Schema.optionalKey(Schema.Array(AccessScopePathRequest)),
});

export type AWSNetworkInsightsAccessScopeProps =
  typeof AWSNetworkInsightsAccessScopePropsSchema.Type;

export const AWSNetworkInsightsAccessScopeResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "networkinsightsaccessscope",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["MatchPaths"], ["ExcludePaths"]],
    },
    primaryIdentifier: ["/properties/NetworkInsightsAccessScopeId"],
  });

export const AWSNetworkInsightsAccessScopePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNetworkInsightsAccessScopeResourceSchema,
);

export type AWSNetworkInsightsAccessScopeOutputs =
  typeof AWSNetworkInsightsAccessScopeOutputsSchema.Type;

export const AWSNetworkInsightsAccessScopeOutputsSchema = Schema.Struct({
  NetworkInsightsAccessScopeId: Schema.optionalKey(Schema.String),
  NetworkInsightsAccessScopeArn: Schema.optionalKey(Schema.String),
  CreatedDate: Schema.optionalKey(Schema.String),
  UpdatedDate: Schema.optionalKey(Schema.String),
});

export type AWSNetworkInsightsAccessScopeRequest =
  typeof AWSNetworkInsightsAccessScopeRequestSchema.Type;

export const AWSNetworkInsightsAccessScopeRequestSchema =
  ResourceInputProperties;

/**
 * The AWSNetworkInsightsAccessScopeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNetworkInsightsAccessScopeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("networkinsightsaccessscope"),
});

/**
 * The AWSNetworkInsightsAccessScopeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNetworkInsightsAccessScopeResource<
  Props = AWSNetworkInsightsAccessScopeProps,
> extends ResourceDeclaration<
  typeof AWSNetworkInsightsAccessScopeResourceTypeSchema.Type,
  Props
> {
  /**
   * The NetworkInsightsAccessScopeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInsightsAccessScopeId() {
    return this.readOutput(
      "NetworkInsightsAccessScopeId",
      Schema.requiredKey(
        AWSNetworkInsightsAccessScopeOutputsSchema.fields
          .NetworkInsightsAccessScopeId,
      ),
    );
  }
  /**
   * The NetworkInsightsAccessScopeArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInsightsAccessScopeArn() {
    return this.readOutput(
      "NetworkInsightsAccessScopeArn",
      Schema.requiredKey(
        AWSNetworkInsightsAccessScopeOutputsSchema.fields
          .NetworkInsightsAccessScopeArn,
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
        AWSNetworkInsightsAccessScopeOutputsSchema.fields.CreatedDate,
      ),
    );
  }
  /**
   * The UpdatedDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedDate() {
    return this.readOutput(
      "UpdatedDate",
      Schema.requiredKey(
        AWSNetworkInsightsAccessScopeOutputsSchema.fields.UpdatedDate,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSNetworkInsightsAccessScopeOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSNetworkInsightsAccessScopeOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSNetworkInsightsAccessScopeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNetworkInsightsAccessScopeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSNetworkInsightsAccessScopeResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNetworkInsightsAccessScopeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNetworkInsightsAccessScopeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNetworkInsightsAccessScopeResource(fields);
}

/**
 * The AWSNetworkInsightsAccessScope function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNetworkInsightsAccessScope = Effect.fn(
  "AWSNetworkInsightsAccessScope",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNetworkInsightsAccessScopeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSNetworkInsightsAccessScopePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNetworkInsightsAccessScopeResourceTypeSchema,
    {
      propsSchema: AWSNetworkInsightsAccessScopePropsSchema,
      requestSchema: AWSNetworkInsightsAccessScopeRequestSchema,
      outputsSchema: AWSNetworkInsightsAccessScopeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNetworkInsightsAccessScopeResource =
    createAWSNetworkInsightsAccessScopeDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

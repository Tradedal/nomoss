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
  new globalThis.RegExp("^(?!aws:.*)", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_1,
    ),
  ),
  Value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "Tag" });

const Tags = Schema.Array(Tag).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "Tags",
  }),
);

const ResourceInputProperties = Schema.Struct({
  LocalGatewayId: Schema.String.annotate({
    description: "The ID of the local gateway.",
  }),
  Mode: Schema.optionalKey(
    Schema.String.annotate({
      description: "The mode of the local gateway route table.",
    }),
  ),
  Tags: Schema.optionalKey(Tags),
});

export type AWSLocalGatewayRouteTableProps =
  typeof AWSLocalGatewayRouteTablePropsSchema.Type;

export const AWSLocalGatewayRouteTableResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "localgatewayroutetable",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["LocalGatewayId"], ["Mode"]],
    },
    primaryIdentifier: ["/properties/LocalGatewayRouteTableId"],
  });

export const AWSLocalGatewayRouteTablePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLocalGatewayRouteTableResourceSchema,
);

export type AWSLocalGatewayRouteTableOutputs =
  typeof AWSLocalGatewayRouteTableOutputsSchema.Type;

export const AWSLocalGatewayRouteTableOutputsSchema = Schema.Struct({
  LocalGatewayRouteTableId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the local gateway route table.",
    }),
  ),
  LocalGatewayRouteTableArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the local gateway route table.",
    }),
  ),
  OutpostArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the outpost." }),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The owner of the local gateway route table.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of the local gateway route table.",
    }),
  ),
});

export type AWSLocalGatewayRouteTableRequest =
  typeof AWSLocalGatewayRouteTableRequestSchema.Type;

export const AWSLocalGatewayRouteTableRequestSchema = ResourceInputProperties;

/**
 * The AWSLocalGatewayRouteTableResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocalGatewayRouteTableResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("localgatewayroutetable"),
});

/**
 * The AWSLocalGatewayRouteTableResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocalGatewayRouteTableResource<
  Props = AWSLocalGatewayRouteTableProps,
> extends ResourceDeclaration<
  typeof AWSLocalGatewayRouteTableResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocalGatewayRouteTableId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocalGatewayRouteTableId() {
    return this.readOutput(
      "LocalGatewayRouteTableId",
      Schema.requiredKey(
        AWSLocalGatewayRouteTableOutputsSchema.fields.LocalGatewayRouteTableId,
      ),
    );
  }
  /**
   * The LocalGatewayRouteTableArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocalGatewayRouteTableArn() {
    return this.readOutput(
      "LocalGatewayRouteTableArn",
      Schema.requiredKey(
        AWSLocalGatewayRouteTableOutputsSchema.fields.LocalGatewayRouteTableArn,
      ),
    );
  }
  /**
   * The OutpostArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OutpostArn() {
    return this.readOutput(
      "OutpostArn",
      Schema.requiredKey(
        AWSLocalGatewayRouteTableOutputsSchema.fields.OutpostArn,
      ),
    );
  }
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(AWSLocalGatewayRouteTableOutputsSchema.fields.OwnerId),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSLocalGatewayRouteTableOutputsSchema.fields.State),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSLocalGatewayRouteTableOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSLocalGatewayRouteTableOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLocalGatewayRouteTableDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocalGatewayRouteTableDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLocalGatewayRouteTableResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocalGatewayRouteTableResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocalGatewayRouteTableResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocalGatewayRouteTableResource(fields);
}

/**
 * The AWSLocalGatewayRouteTable function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocalGatewayRouteTable = Effect.fn("AWSLocalGatewayRouteTable")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLocalGatewayRouteTableProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSLocalGatewayRouteTablePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLocalGatewayRouteTableResourceTypeSchema,
      {
        propsSchema: AWSLocalGatewayRouteTablePropsSchema,
        requestSchema: AWSLocalGatewayRouteTableRequestSchema,
        outputsSchema: AWSLocalGatewayRouteTableOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLocalGatewayRouteTableResource =
      createAWSLocalGatewayRouteTableDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

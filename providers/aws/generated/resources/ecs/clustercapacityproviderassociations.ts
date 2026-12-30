// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const CapacityProvider = Schema.Union([
  Schema.Union([
    Schema.Literal("FARGATE").annotate({
      description:
        "If using ec2 auto-scaling, the name of the associated capacity provider. Otherwise FARGATE, FARGATE_SPOT.",
    }),
    Schema.Literal("FARGATE_SPOT").annotate({
      description:
        "If using ec2 auto-scaling, the name of the associated capacity provider. Otherwise FARGATE, FARGATE_SPOT.",
    }),
  ]),
  Schema.String.annotate({
    description:
      "If using ec2 auto-scaling, the name of the associated capacity provider. Otherwise FARGATE, FARGATE_SPOT.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
]).annotate({ identifier: "CapacityProvider" });

const CapacityProviderStrategy = Schema.Struct({
  CapacityProvider: CapacityProvider,
  Base: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100000),
    ),
  ),
  Weight: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
}).annotate({ identifier: "CapacityProviderStrategy" });

const DefaultCapacityProviderStrategy = Schema.Array(
  CapacityProviderStrategy,
).annotate({
  description: "List of capacity providers to associate with the cluster",
  identifier: "DefaultCapacityProviderStrategy",
});

const CapacityProviders = Schema.Array(
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ecs"),
          resource: Schema.Literal("capacityprovider"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    CapacityProvider,
  ]),
)
  .annotate({
    description: "List of capacity providers to associate with the cluster",
  })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "CapacityProviders",
    }),
  );

const Cluster = Schema.String.annotate({
  description: "The name of the cluster",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "Cluster",
  }),
);

const CapacityProviders_1 = Schema.Array(CapacityProvider)
  .annotate({
    description: "List of capacity providers to associate with the cluster",
  })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "CapacityProviders_1",
    }),
  );

export type AWSClusterCapacityProviderAssociationsProps =
  typeof AWSClusterCapacityProviderAssociationsPropsSchema.Type;

export const AWSClusterCapacityProviderAssociationsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ecs",
    resource: "clustercapacityproviderassociations",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Cluster"]],
    },
    primaryIdentifier: ["/properties/Cluster"],
  });

export const AWSClusterCapacityProviderAssociationsPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      DefaultCapacityProviderStrategy: DefaultCapacityProviderStrategy,
      CapacityProviders: Schema.optionalKey(CapacityProviders),
      Cluster: Cluster,
    }),
    AWSClusterCapacityProviderAssociationsResourceSchema,
  );

export type AWSClusterCapacityProviderAssociationsOutputs =
  typeof AWSClusterCapacityProviderAssociationsOutputsSchema.Type;

export const AWSClusterCapacityProviderAssociationsOutputsSchema =
  Schema.Struct({ Cluster: Cluster });

export type AWSClusterCapacityProviderAssociationsRequest =
  typeof AWSClusterCapacityProviderAssociationsRequestSchema.Type;

export const AWSClusterCapacityProviderAssociationsRequestSchema =
  Schema.Struct({
    DefaultCapacityProviderStrategy: DefaultCapacityProviderStrategy,
    CapacityProviders: Schema.optionalKey(CapacityProviders_1),
    Cluster: Cluster,
  });

/**
 * The AWSClusterCapacityProviderAssociationsRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSClusterCapacityProviderAssociationsRelationshipIssues = [
  {
    propertyPath: ["Cluster"],
    sourceType: "AWS::ECS::Cluster",
    sourceProperties: [["ClusterName"], ["Arn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSClusterCapacityProviderAssociationsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterCapacityProviderAssociationsResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ecs"),
    resource: Schema.tag("clustercapacityproviderassociations"),
  });

/**
 * The AWSClusterCapacityProviderAssociationsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClusterCapacityProviderAssociationsResource<
  Props = AWSClusterCapacityProviderAssociationsProps,
> extends ResourceDeclaration<
  typeof AWSClusterCapacityProviderAssociationsResourceTypeSchema.Type,
  Props
> {
  /**
   * The Cluster getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Cluster() {
    return this.readOutput(
      "Cluster",
      AWSClusterCapacityProviderAssociationsOutputsSchema.fields.Cluster,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSClusterCapacityProviderAssociationsOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSClusterCapacityProviderAssociationsOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSClusterCapacityProviderAssociationsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClusterCapacityProviderAssociationsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSClusterCapacityProviderAssociationsResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterCapacityProviderAssociationsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClusterCapacityProviderAssociationsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClusterCapacityProviderAssociationsResource(fields);
}

/**
 * The AWSClusterCapacityProviderAssociations function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSClusterCapacityProviderAssociations = Effect.fn(
  "AWSClusterCapacityProviderAssociations",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSClusterCapacityProviderAssociationsProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSClusterCapacityProviderAssociationsPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSClusterCapacityProviderAssociationsResourceTypeSchema,
    {
      propsSchema: AWSClusterCapacityProviderAssociationsPropsSchema,
      requestSchema: AWSClusterCapacityProviderAssociationsRequestSchema,
      outputsSchema: AWSClusterCapacityProviderAssociationsOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSClusterCapacityProviderAssociationsResource =
    createAWSClusterCapacityProviderAssociationsDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

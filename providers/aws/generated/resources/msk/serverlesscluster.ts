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
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const VpcConfig = Schema.Struct({
  SecurityGroups: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("securitygroup"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ).check(Schema.isUnique()),
  ),
  SubnetIds: Schema.Array(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("subnet"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["SubnetId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ).check(Schema.isUnique()),
}).annotate({ identifier: "VpcConfig" });

const Iam = Schema.Struct({ Enabled: Schema.Boolean }).annotate({
  identifier: "Iam",
});

const Sasl = Schema.Struct({ Iam: Iam }).annotate({ identifier: "Sasl" });

const ClientAuthentication = Schema.Struct({ Sasl: Sasl }).annotate({
  identifier: "ClientAuthentication",
});

const VpcConfig_1 = Schema.Struct({
  SecurityGroups: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  SubnetIds: Schema.Array(Schema.String).check(Schema.isUnique()),
}).annotate({ identifier: "VpcConfig_1" });

export type AWSServerlessClusterProps =
  typeof AWSServerlessClusterPropsSchema.Type;

export const AWSServerlessClusterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "msk",
    resource: "serverlesscluster",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ClusterName"],
        ["VpcConfigs"],
        ["ClientAuthentication"],
        ["Tags"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSServerlessClusterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ClusterName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
    ),
    VpcConfigs: Schema.Array(VpcConfig).check(Schema.isUnique()),
    ClientAuthentication: ClientAuthentication,
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description: "A key-value pair to associate with a resource.",
      }),
    ),
  }),
  AWSServerlessClusterResourceSchema,
);

export type AWSServerlessClusterOutputs =
  typeof AWSServerlessClusterOutputsSchema.Type;

export const AWSServerlessClusterOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSServerlessClusterRequest =
  typeof AWSServerlessClusterRequestSchema.Type;

export const AWSServerlessClusterRequestSchema = Schema.Struct({
  ClusterName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  VpcConfigs: Schema.Array(VpcConfig_1).check(Schema.isUnique()),
  ClientAuthentication: ClientAuthentication,
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description: "A key-value pair to associate with a resource.",
    }),
  ),
});

/**
 * The AWSServerlessClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServerlessClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("msk"),
  resource: Schema.tag("serverlesscluster"),
});

/**
 * The AWSServerlessClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServerlessClusterResource<
  Props = AWSServerlessClusterProps,
> extends ResourceDeclaration<
  typeof AWSServerlessClusterResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSServerlessClusterOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServerlessClusterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSServerlessClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSServerlessClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServerlessClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServerlessClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServerlessClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServerlessClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServerlessClusterResource(fields);
}

/**
 * The AWSServerlessCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServerlessCluster = Effect.fn("AWSServerlessCluster")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSServerlessClusterProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSServerlessClusterPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSServerlessClusterResourceTypeSchema,
      {
        propsSchema: AWSServerlessClusterPropsSchema,
        requestSchema: AWSServerlessClusterRequestSchema,
        outputsSchema: AWSServerlessClusterOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSServerlessClusterResource =
      createAWSServerlessClusterDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

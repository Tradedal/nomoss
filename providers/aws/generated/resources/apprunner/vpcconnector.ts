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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9-\\\\_]{3,39}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[\\w]+)*:[a-z0-9-\\\\.]{0,63}:[a-z0-9-\\\\.]{0,63}:[0-9]{12}:(\\w|\\/|-){1,1011}",
    "u",
  ),
);

const ResourceInputItems = Schema.Array(Schema.String)
  .annotate({
    description:
      "A list of IDs of subnets that App Runner should use when it associates your service with a custom Amazon VPC. Specify IDs of subnets of a single Amazon VPC. App Runner determines the Amazon VPC from the subnets you specify.",
  })
  .check(Schema.isMinLength(1), Schema.isUnique());

const Tag = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag).annotate({
  description:
    "A list of metadata items that you can associate with your VPC connector resource. A tag is a key-value pair.",
});

export type AWSVpcConnectorProps = typeof AWSVpcConnectorPropsSchema.Type;

export const AWSVpcConnectorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apprunner",
    resource: "vpcconnector",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["VpcConnectorName"],
        ["Subnets"],
        ["SecurityGroups"],
        ["Tags"],
      ],
    },
    primaryIdentifier: ["/properties/VpcConnectorArn"],
  });

export const AWSVpcConnectorPropsSchema = annotateResourceSchema(
  Schema.Struct({
    VpcConnectorName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A name for the VPC connector. If you don't specify a name, AWS CloudFormation generates a name for your VPC connector.",
      }).check(
        Schema.isMinCodePoints(4),
        Schema.isMaxCodePoints(40),
        resourcePattern_1,
      ),
    ),
    Subnets: ResourceInputItems,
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
      )
        .annotate({
          description:
            "A list of IDs of security groups that App Runner should use for access to AWS resources under the specified subnets. If not specified, App Runner uses the default security group of the Amazon VPC. The default security group allows all outbound traffic.",
        })
        .check(Schema.isUnique()),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSVpcConnectorResourceSchema,
);

export type AWSVpcConnectorOutputs = typeof AWSVpcConnectorOutputsSchema.Type;

export const AWSVpcConnectorOutputsSchema = Schema.Struct({
  VpcConnectorArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of this VPC connector.",
    }).check(
      Schema.isMinCodePoints(44),
      Schema.isMaxCodePoints(1011),
      resourcePattern_2,
    ),
  ),
  VpcConnectorRevision: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The revision of this VPC connector. It\'s unique among all the active connectors ("Status": "ACTIVE") that share the same Name.',
    }).check(Schema.isInt()),
  ),
});

export type AWSVpcConnectorRequest = typeof AWSVpcConnectorRequestSchema.Type;

export const AWSVpcConnectorRequestSchema = Schema.Struct({
  VpcConnectorName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the VPC connector. If you don't specify a name, AWS CloudFormation generates a name for your VPC connector.",
    }).check(
      Schema.isMinCodePoints(4),
      Schema.isMaxCodePoints(40),
      resourcePattern_1,
    ),
  ),
  Subnets: ResourceInputItems,
  SecurityGroups: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "A list of IDs of security groups that App Runner should use for access to AWS resources under the specified subnets. If not specified, App Runner uses the default security group of the Amazon VPC. The default security group allows all outbound traffic.",
      })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSVpcConnectorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVpcConnectorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apprunner"),
  resource: Schema.tag("vpcconnector"),
});

/**
 * The AWSVpcConnectorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVpcConnectorResource<
  Props = AWSVpcConnectorProps,
> extends ResourceDeclaration<
  typeof AWSVpcConnectorResourceTypeSchema.Type,
  Props
> {
  /**
   * The VpcConnectorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcConnectorArn() {
    return this.readOutput(
      "VpcConnectorArn",
      Schema.requiredKey(AWSVpcConnectorOutputsSchema.fields.VpcConnectorArn),
    );
  }
  /**
   * The VpcConnectorRevision getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcConnectorRevision() {
    return this.readOutput(
      "VpcConnectorRevision",
      Schema.requiredKey(
        AWSVpcConnectorOutputsSchema.fields.VpcConnectorRevision,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVpcConnectorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVpcConnectorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVpcConnectorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVpcConnectorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVpcConnectorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVpcConnectorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVpcConnectorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVpcConnectorResource(fields);
}

/**
 * The AWSVpcConnector function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVpcConnector = Effect.fn("AWSVpcConnector")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVpcConnectorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVpcConnectorPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVpcConnectorResourceTypeSchema,
    {
      propsSchema: AWSVpcConnectorPropsSchema,
      requestSchema: AWSVpcConnectorRequestSchema,
      outputsSchema: AWSVpcConnectorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVpcConnectorResource = createAWSVpcConnectorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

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
  new globalThis.RegExp("(\\w|\\d|\\s|\\\\|-|\\.:=+-)*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[0-z]*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[A-Za-z0-9-]{0,64}:rds:[A-Za-z0-9-]{1,64}:[0-9]{12}:.*",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals([
  "IPV4",
  "IPV6",
  "DUAL",
]).annotate({
  description:
    "The network type of the DB proxy endpoint. The network type determines the IP version that the proxy endpoint supports.",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "READ_WRITE",
  "READ_ONLY",
]).annotate({
  description:
    "A value that indicates whether the DB proxy endpoint can be used for read/write or read-only operations.",
});

const TagFormat = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_1),
  ),
  Value: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_1),
  ),
}).annotate({ identifier: "TagFormat" });

const ResourceInputItems = Schema.Array(TagFormat).annotate({
  description:
    "An optional set of key-value pairs to associate arbitrary data of your choosing with the DB proxy endpoint.",
});

export type AWSDBProxyEndpointProps = typeof AWSDBProxyEndpointPropsSchema.Type;

export const AWSDBProxyEndpointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rds",
    resource: "dbproxyendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DBProxyName"],
        ["DBProxyEndpointName"],
        ["EndpointNetworkType"],
        ["VpcSubnetIds"],
      ],
    },
    primaryIdentifier: ["/properties/DBProxyEndpointName"],
  });

export const AWSDBProxyEndpointPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DBProxyEndpointName: Schema.String.annotate({
      description:
        "The identifier for the DB proxy endpoint. This name must be unique for all DB proxy endpoints owned by your AWS account in the specified AWS Region.",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_2),
    DBProxyName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("rds"),
            resource: Schema.Literal("dbproxy"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["DBProxyName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The identifier for the proxy. This name must be unique for all proxies owned by your AWS account in the specified AWS Region.",
      }).check(Schema.isMaxCodePoints(64), resourcePattern_2),
    ]),
    VpcSecurityGroupIds: Schema.optionalKey(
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
            "VPC security group IDs to associate with the new DB proxy endpoint.",
        })
        .check(Schema.isMinLength(1)),
    ),
    VpcSubnetIds: Schema.Array(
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
    )
      .annotate({
        description:
          "VPC subnet IDs to associate with the new DB proxy endpoint.",
      })
      .check(Schema.isMinLength(2)),
    EndpointNetworkType: Schema.optionalKey(ResourceInputAlternatives),
    TargetRole: Schema.optionalKey(ResourceInputAlternatives_1),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDBProxyEndpointResourceSchema,
);

export type AWSDBProxyEndpointOutputs =
  typeof AWSDBProxyEndpointOutputsSchema.Type;

export const AWSDBProxyEndpointOutputsSchema = Schema.Struct({
  DBProxyEndpointArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the DB proxy endpoint.",
    }).check(resourcePattern_3),
  ),
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The endpoint that you can use to connect to the DB proxy. You include the endpoint value in the connection string for a database client application.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.annotate({
      description: "VPC ID to associate with the new DB proxy endpoint.",
    }),
  ),
  IsDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A value that indicates whether this endpoint is the default endpoint for the associated DB proxy. Default DB proxy endpoints always have read/write capability. Other endpoints that you associate with the DB proxy can be either read/write or read-only.",
    }),
  ),
  DBProxyEndpointName: Schema.String.annotate({
    description:
      "The identifier for the DB proxy endpoint. This name must be unique for all DB proxy endpoints owned by your AWS account in the specified AWS Region.",
  }).check(Schema.isMaxCodePoints(64), resourcePattern_2),
});

export type AWSDBProxyEndpointRequest =
  typeof AWSDBProxyEndpointRequestSchema.Type;

export const AWSDBProxyEndpointRequestSchema = Schema.Struct({
  DBProxyEndpointName: Schema.String.annotate({
    description:
      "The identifier for the DB proxy endpoint. This name must be unique for all DB proxy endpoints owned by your AWS account in the specified AWS Region.",
  }).check(Schema.isMaxCodePoints(64), resourcePattern_2),
  DBProxyName: Schema.String.annotate({
    description:
      "The identifier for the proxy. This name must be unique for all proxies owned by your AWS account in the specified AWS Region.",
  }).check(Schema.isMaxCodePoints(64), resourcePattern_2),
  VpcSecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "VPC security group IDs to associate with the new DB proxy endpoint.",
      })
      .check(Schema.isMinLength(1)),
  ),
  VpcSubnetIds: Schema.Array(Schema.String)
    .annotate({
      description:
        "VPC subnet IDs to associate with the new DB proxy endpoint.",
    })
    .check(Schema.isMinLength(2)),
  EndpointNetworkType: Schema.optionalKey(ResourceInputAlternatives),
  TargetRole: Schema.optionalKey(ResourceInputAlternatives_1),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDBProxyEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBProxyEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rds"),
  resource: Schema.tag("dbproxyendpoint"),
});

/**
 * The AWSDBProxyEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBProxyEndpointResource<
  Props = AWSDBProxyEndpointProps,
> extends ResourceDeclaration<
  typeof AWSDBProxyEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The DBProxyEndpointArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DBProxyEndpointArn() {
    return this.readOutput(
      "DBProxyEndpointArn",
      Schema.requiredKey(
        AWSDBProxyEndpointOutputsSchema.fields.DBProxyEndpointArn,
      ),
    );
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSDBProxyEndpointOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The VpcId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcId() {
    return this.readOutput(
      "VpcId",
      Schema.requiredKey(AWSDBProxyEndpointOutputsSchema.fields.VpcId),
    );
  }
  /**
   * The IsDefault getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsDefault() {
    return this.readOutput(
      "IsDefault",
      Schema.requiredKey(AWSDBProxyEndpointOutputsSchema.fields.IsDefault),
    );
  }
  /**
   * The DBProxyEndpointName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DBProxyEndpointName() {
    return this.readOutput(
      "DBProxyEndpointName",
      AWSDBProxyEndpointOutputsSchema.fields.DBProxyEndpointName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDBProxyEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDBProxyEndpointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDBProxyEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBProxyEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBProxyEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBProxyEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBProxyEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBProxyEndpointResource(fields);
}

/**
 * The AWSDBProxyEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBProxyEndpoint = Effect.fn("AWSDBProxyEndpoint")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDBProxyEndpointProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDBProxyEndpointPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDBProxyEndpointResourceTypeSchema,
      {
        propsSchema: AWSDBProxyEndpointPropsSchema,
        requestSchema: AWSDBProxyEndpointRequestSchema,
        outputsSchema: AWSDBProxyEndpointOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDBProxyEndpointResource =
      createAWSDBProxyEndpointDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

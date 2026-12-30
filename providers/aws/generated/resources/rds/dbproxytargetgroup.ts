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
  new globalThis.RegExp("[A-z][0-z]*", "u"),
);

const ConnectionPoolConfigurationInfoFormat = Schema.Struct({
  MaxConnectionsPercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum size of the connection pool for each target in a target group.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  MaxIdleConnectionsPercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Controls how actively the proxy closes idle database connections in the connection pool.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  ConnectionBorrowTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of seconds for a proxy to wait for a connection to become available in the connection pool.",
    }).check(Schema.isInt()),
  ),
  SessionPinningFilters: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Each item in the list represents a class of SQL operations that normally cause all later statements in a session using a proxy to be pinned to the same underlying database connection.",
    }),
  ),
  InitQuery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "One or more SQL statements for the proxy to run when opening each new database connection.",
    }),
  ),
}).annotate({ identifier: "ConnectionPoolConfigurationInfoFormat" });

const ResourceInputItems = Schema.Array(Schema.String);

export type AWSDBProxyTargetGroupProps =
  typeof AWSDBProxyTargetGroupPropsSchema.Type;

export const AWSDBProxyTargetGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rds",
    resource: "dbproxytargetgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DBProxyName"], ["TargetGroupName"]],
    },
    primaryIdentifier: ["/properties/TargetGroupArn"],
  });

export const AWSDBProxyTargetGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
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
        description: "The identifier for the proxy.",
      }).check(Schema.isMaxCodePoints(64), resourcePattern_1),
    ]),
    TargetGroupName: Schema.Literal("default").annotate({
      description: "The identifier for the DBProxyTargetGroup",
    }),
    ConnectionPoolConfigurationInfo: Schema.optionalKey(
      ConnectionPoolConfigurationInfoFormat,
    ),
    DBInstanceIdentifiers: Schema.optionalKey(ResourceInputItems),
    DBClusterIdentifiers: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("rds"),
                resource: Schema.Literal("dbcluster"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["DBClusterIdentifier"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      ),
    ),
  }),
  AWSDBProxyTargetGroupResourceSchema,
);

export type AWSDBProxyTargetGroupOutputs =
  typeof AWSDBProxyTargetGroupOutputsSchema.Type;

export const AWSDBProxyTargetGroupOutputsSchema = Schema.Struct({
  TargetGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) representing the target group.",
    }),
  ),
});

export type AWSDBProxyTargetGroupRequest =
  typeof AWSDBProxyTargetGroupRequestSchema.Type;

export const AWSDBProxyTargetGroupRequestSchema = Schema.Struct({
  DBProxyName: Schema.String.annotate({
    description: "The identifier for the proxy.",
  }).check(Schema.isMaxCodePoints(64), resourcePattern_1),
  TargetGroupName: Schema.Literal("default").annotate({
    description: "The identifier for the DBProxyTargetGroup",
  }),
  ConnectionPoolConfigurationInfo: Schema.optionalKey(
    ConnectionPoolConfigurationInfoFormat,
  ),
  DBInstanceIdentifiers: Schema.optionalKey(ResourceInputItems),
  DBClusterIdentifiers: Schema.optionalKey(Schema.Array(Schema.String)),
});

/**
 * The AWSDBProxyTargetGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBProxyTargetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rds"),
  resource: Schema.tag("dbproxytargetgroup"),
});

/**
 * The AWSDBProxyTargetGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBProxyTargetGroupResource<
  Props = AWSDBProxyTargetGroupProps,
> extends ResourceDeclaration<
  typeof AWSDBProxyTargetGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The TargetGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TargetGroupArn() {
    return this.readOutput(
      "TargetGroupArn",
      Schema.requiredKey(
        AWSDBProxyTargetGroupOutputsSchema.fields.TargetGroupArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDBProxyTargetGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSDBProxyTargetGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDBProxyTargetGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBProxyTargetGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBProxyTargetGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBProxyTargetGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBProxyTargetGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBProxyTargetGroupResource(fields);
}

/**
 * The AWSDBProxyTargetGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBProxyTargetGroup = Effect.fn("AWSDBProxyTargetGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDBProxyTargetGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDBProxyTargetGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDBProxyTargetGroupResourceTypeSchema,
      {
        propsSchema: AWSDBProxyTargetGroupPropsSchema,
        requestSchema: AWSDBProxyTargetGroupRequestSchema,
        outputsSchema: AWSDBProxyTargetGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDBProxyTargetGroupResource =
      createAWSDBProxyTargetGroupDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

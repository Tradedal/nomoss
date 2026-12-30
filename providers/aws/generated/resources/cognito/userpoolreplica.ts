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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

export type AWSUserPoolReplicaProps = typeof AWSUserPoolReplicaPropsSchema.Type;

export const AWSUserPoolReplicaResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpoolreplica",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"], ["RegionName"], ["UserPoolTagsAtCreate"]],
    },
    primaryIdentifier: ["/properties/UserPoolId", "/properties/RegionName"],
  });

export const AWSUserPoolReplicaPropsSchema = annotateResourceSchema(
  Schema.Struct({
    UserPoolId: Schema.String,
    RegionName: Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(32),
    ),
    UserPoolTagsAtCreate: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ),
  }),
  AWSUserPoolReplicaResourceSchema,
);

export type AWSUserPoolReplicaOutputs =
  typeof AWSUserPoolReplicaOutputsSchema.Type;

export const AWSUserPoolReplicaOutputsSchema = Schema.Struct({
  UserPoolId: Schema.String,
  RegionName: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(32),
  ),
});

export type AWSUserPoolReplicaRequest =
  typeof AWSUserPoolReplicaRequestSchema.Type;

export const AWSUserPoolReplicaRequestSchema = Schema.Struct({
  UserPoolId: Schema.String,
  RegionName: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(32),
  ),
  UserPoolTagsAtCreate: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
});

/**
 * The AWSUserPoolReplicaResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserPoolReplicaResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cognito"),
  resource: Schema.tag("userpoolreplica"),
});

/**
 * The AWSUserPoolReplicaResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserPoolReplicaResource<
  Props = AWSUserPoolReplicaProps,
> extends ResourceDeclaration<
  typeof AWSUserPoolReplicaResourceTypeSchema.Type,
  Props
> {
  /**
   * The UserPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId() {
    return this.readOutput(
      "UserPoolId",
      AWSUserPoolReplicaOutputsSchema.fields.UserPoolId,
    );
  }
  /**
   * The RegionName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RegionName() {
    return this.readOutput(
      "RegionName",
      AWSUserPoolReplicaOutputsSchema.fields.RegionName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserPoolReplicaOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSUserPoolReplicaOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUserPoolReplicaDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserPoolReplicaDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserPoolReplicaResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolReplicaResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserPoolReplicaResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserPoolReplicaResource(fields);
}

/**
 * The AWSUserPoolReplica function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserPoolReplica = Effect.fn("AWSUserPoolReplica")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSUserPoolReplicaProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSUserPoolReplicaPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSUserPoolReplicaResourceTypeSchema,
      {
        propsSchema: AWSUserPoolReplicaPropsSchema,
        requestSchema: AWSUserPoolReplicaRequestSchema,
        outputsSchema: AWSUserPoolReplicaOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSUserPoolReplicaResource =
      createAWSUserPoolReplicaDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

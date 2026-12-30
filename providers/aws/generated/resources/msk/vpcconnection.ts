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
  new globalThis.RegExp("^(subnet-)([a-z0-9]+)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(sg-)([a-z0-9]+)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(vpc-)([a-z0-9]+)$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^arn:[\\w\\-]+:kafka:[\\w-]+:\\d+:cluster.*$", "u"),
);

const Authentication = Schema.Literals([
  "SASL_IAM",
  "SASL_SCRAM",
  "TLS",
]).annotate({
  description: "The type of private link authentication",
  identifier: "Authentication",
});

const ClientSubnets = Schema.Array(
  Schema.String.check(resourcePattern_1),
).annotate({ identifier: "ClientSubnets" });

const SecurityGroups = Schema.Array(
  Schema.String.check(resourcePattern_2),
).annotate({ identifier: "SecurityGroups" });

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags",
});

const VpcId = Schema.String.check(
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^(vpc-)([a-z0-9]+)$",
    identifier: "VpcId",
  }),
);

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String,
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags_1",
});

export type AWSVpcConnectionProps = typeof AWSVpcConnectionPropsSchema.Type;

export const AWSVpcConnectionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "msk",
    resource: "vpcconnection",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ClientSubnets"],
        ["Authentication"],
        ["SecurityGroups"],
        ["TargetClusterArn"],
        ["VpcId"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSVpcConnectionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Authentication: Authentication,
    ClientSubnets: ClientSubnets,
    TargetClusterArn: Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the target cluster",
    }).check(resourcePattern_5),
    SecurityGroups: SecurityGroups,
    Tags: Schema.optionalKey(Tags),
    VpcId: VpcId,
  }),
  AWSVpcConnectionResourceSchema,
);

export type AWSVpcConnectionOutputs = typeof AWSVpcConnectionOutputsSchema.Type;

export const AWSVpcConnectionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSVpcConnectionRequest = typeof AWSVpcConnectionRequestSchema.Type;

export const AWSVpcConnectionRequestSchema = Schema.Struct({
  Authentication: Authentication,
  ClientSubnets: ClientSubnets,
  TargetClusterArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the target cluster",
  }).check(resourcePattern_5),
  SecurityGroups: SecurityGroups,
  Tags: Schema.optionalKey(Tags_1),
  VpcId: VpcId,
});

/**
 * The AWSVpcConnectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVpcConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("msk"),
  resource: Schema.tag("vpcconnection"),
});

/**
 * The AWSVpcConnectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVpcConnectionResource<
  Props = AWSVpcConnectionProps,
> extends ResourceDeclaration<
  typeof AWSVpcConnectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSVpcConnectionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVpcConnectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVpcConnectionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVpcConnectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVpcConnectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVpcConnectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVpcConnectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVpcConnectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVpcConnectionResource(fields);
}

/**
 * The AWSVpcConnection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVpcConnection = Effect.fn("AWSVpcConnection")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVpcConnectionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVpcConnectionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVpcConnectionResourceTypeSchema,
      {
        propsSchema: AWSVpcConnectionPropsSchema,
        requestSchema: AWSVpcConnectionRequestSchema,
        outputsSchema: AWSVpcConnectionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVpcConnectionResource =
      createAWSVpcConnectionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

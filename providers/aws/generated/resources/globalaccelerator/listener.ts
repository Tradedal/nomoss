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

const Port = Schema.Number.annotate({
  description: "A network port number",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535).annotate({
    expected: "a value less than or equal to 65535",
    identifier: "Port",
  }),
);

const PortRange = Schema.Struct({ FromPort: Port, ToPort: Port }).annotate({
  description:
    "A port range to support for connections from  clients to your accelerator.",
  identifier: "PortRange",
});

const ResourceInputItems = Schema.Array(PortRange);

const ResourceInputAlternatives = Schema.Literals(["TCP", "UDP"]).annotate({
  description: "The protocol for the listener.",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "NONE",
  "SOURCE_IP",
]).annotate({
  description:
    "Client affinity lets you direct all requests from a user to the same endpoint.",
});

export type AWSListenerProps = typeof AWSListenerPropsSchema.Type;

export const AWSListenerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "globalaccelerator",
  resource: "listener",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AcceleratorArn"]],
  },
  primaryIdentifier: ["/properties/ListenerArn"],
});

export const AWSListenerPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AcceleratorArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("globalaccelerator"),
            resource: Schema.Literal("accelerator"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["AcceleratorArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The Amazon Resource Name (ARN) of the accelerator.",
      }),
    ]),
    PortRanges: ResourceInputItems,
    Protocol: ResourceInputAlternatives,
    ClientAffinity: Schema.optionalKey(ResourceInputAlternatives_1),
  }),
  AWSListenerResourceSchema,
);

export type AWSListenerOutputs = typeof AWSListenerOutputsSchema.Type;

export const AWSListenerOutputsSchema = Schema.Struct({
  ListenerArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the listener.",
    }),
  ),
});

export type AWSListenerRequest = typeof AWSListenerRequestSchema.Type;

export const AWSListenerRequestSchema = Schema.Struct({
  AcceleratorArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the accelerator.",
  }),
  PortRanges: ResourceInputItems,
  Protocol: ResourceInputAlternatives,
  ClientAffinity: Schema.optionalKey(ResourceInputAlternatives_1),
});

/**
 * The AWSListenerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSListenerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("globalaccelerator"),
  resource: Schema.tag("listener"),
});

/**
 * The AWSListenerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSListenerResource<
  Props = AWSListenerProps,
> extends ResourceDeclaration<
  typeof AWSListenerResourceTypeSchema.Type,
  Props
> {
  /**
   * The ListenerArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ListenerArn() {
    return this.readOutput(
      "ListenerArn",
      Schema.requiredKey(AWSListenerOutputsSchema.fields.ListenerArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSListenerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSListenerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSListenerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSListenerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSListenerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSListenerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSListenerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSListenerResource(fields);
}

/**
 * The AWSListener function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSListener = Effect.fn("AWSListener")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSListenerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSListenerPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSListenerResourceTypeSchema,
    {
      propsSchema: AWSListenerPropsSchema,
      requestSchema: AWSListenerRequestSchema,
      outputsSchema: AWSListenerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSListenerResource = createAWSListenerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

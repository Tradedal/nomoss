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
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const Origin = Schema.String.annotate({
  description: "Domain name to be added to the allowlist of instance",
}).check(
  Schema.isMaxCodePoints(267).annotate({
    expected: "a string with at most 267 code points",
    identifier: "Origin",
  }),
);

const InstanceId = Schema.String.annotate({
  description: "Amazon Connect instance identifier",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    identifier: "InstanceId",
  }),
);

export type AWSApprovedOriginProps = typeof AWSApprovedOriginPropsSchema.Type;

export const AWSApprovedOriginResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "approvedorigin",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceId"], ["Origin"]],
    },
    primaryIdentifier: ["/properties/InstanceId", "/properties/Origin"],
  });

export const AWSApprovedOriginPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Origin: Origin,
    InstanceId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("connect"),
            resource: Schema.Literal("instance"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      InstanceId,
    ]),
  }),
  AWSApprovedOriginResourceSchema,
);

export type AWSApprovedOriginOutputs =
  typeof AWSApprovedOriginOutputsSchema.Type;

export const AWSApprovedOriginOutputsSchema = Schema.Struct({
  InstanceId: InstanceId,
  Origin: Origin,
});

export type AWSApprovedOriginRequest =
  typeof AWSApprovedOriginRequestSchema.Type;

export const AWSApprovedOriginRequestSchema = Schema.Struct({
  Origin: Origin,
  InstanceId: InstanceId,
});

/**
 * The AWSApprovedOriginResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApprovedOriginResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("approvedorigin"),
});

/**
 * The AWSApprovedOriginResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApprovedOriginResource<
  Props = AWSApprovedOriginProps,
> extends ResourceDeclaration<
  typeof AWSApprovedOriginResourceTypeSchema.Type,
  Props
> {
  /**
   * The InstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceId() {
    return this.readOutput(
      "InstanceId",
      AWSApprovedOriginOutputsSchema.fields.InstanceId,
    );
  }
  /**
   * The Origin getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Origin() {
    return this.readOutput(
      "Origin",
      AWSApprovedOriginOutputsSchema.fields.Origin,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApprovedOriginOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApprovedOriginOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApprovedOriginDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApprovedOriginDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApprovedOriginResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApprovedOriginResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApprovedOriginResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApprovedOriginResource(fields);
}

/**
 * The AWSApprovedOrigin function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApprovedOrigin = Effect.fn("AWSApprovedOrigin")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSApprovedOriginProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSApprovedOriginPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSApprovedOriginResourceTypeSchema,
      {
        propsSchema: AWSApprovedOriginPropsSchema,
        requestSchema: AWSApprovedOriginRequestSchema,
        outputsSchema: AWSApprovedOriginOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSApprovedOriginResource =
      createAWSApprovedOriginDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

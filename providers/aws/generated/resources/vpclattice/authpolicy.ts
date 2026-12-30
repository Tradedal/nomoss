// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^((((sn)|(svc))-[0-9a-z]{17})|(arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:((servicenetwork\\/sn)|(service\\/svc))-[0-9a-z]{17}))$",
    "u",
  ),
);

export type AWSAuthPolicyProps = typeof AWSAuthPolicyPropsSchema.Type;

export const AWSAuthPolicyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "vpclattice",
  resource: "authpolicy",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ResourceIdentifier"]],
  },
  primaryIdentifier: ["/properties/ResourceIdentifier"],
});

export const AWSAuthPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ResourceIdentifier: Schema.String.check(
      Schema.isMinCodePoints(17),
      Schema.isMaxCodePoints(200),
      resourcePattern_1,
    ),
    Policy: Schema.Record(Schema.String, ResourceInputJsonSchema),
  }),
  AWSAuthPolicyResourceSchema,
);

export type AWSAuthPolicyOutputs = typeof AWSAuthPolicyOutputsSchema.Type;

export const AWSAuthPolicyOutputsSchema = Schema.Struct({
  State: Schema.optionalKey(Schema.Literals(["Active", "Inactive"])),
  ResourceIdentifier: Schema.String.check(
    Schema.isMinCodePoints(17),
    Schema.isMaxCodePoints(200),
    resourcePattern_1,
  ),
});

export type AWSAuthPolicyRequest = typeof AWSAuthPolicyRequestSchema.Type;

export const AWSAuthPolicyRequestSchema = Schema.Struct({
  ResourceIdentifier: Schema.String.check(
    Schema.isMinCodePoints(17),
    Schema.isMaxCodePoints(200),
    resourcePattern_1,
  ),
  Policy: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
});

/**
 * The AWSAuthPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAuthPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("vpclattice"),
  resource: Schema.tag("authpolicy"),
});

/**
 * The AWSAuthPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAuthPolicyResource<
  Props = AWSAuthPolicyProps,
> extends ResourceDeclaration<
  typeof AWSAuthPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSAuthPolicyOutputsSchema.fields.State),
    );
  }
  /**
   * The ResourceIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceIdentifier() {
    return this.readOutput(
      "ResourceIdentifier",
      AWSAuthPolicyOutputsSchema.fields.ResourceIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAuthPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAuthPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAuthPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAuthPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAuthPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAuthPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAuthPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAuthPolicyResource(fields);
}

/**
 * The AWSAuthPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAuthPolicy = Effect.fn("AWSAuthPolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAuthPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAuthPolicyPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAuthPolicyResourceTypeSchema,
    {
      propsSchema: AWSAuthPolicyPropsSchema,
      requestSchema: AWSAuthPolicyRequestSchema,
      outputsSchema: AWSAuthPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAuthPolicyResource = createAWSAuthPolicyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const WafAction = Schema.Struct({ Type: Schema.String }).annotate({
  identifier: "WafAction",
});

const ActivatedRule = Schema.Struct({
  Action: Schema.optionalKey(WafAction),
  Priority: Schema.Int,
  RuleId: Schema.String,
}).annotate({ identifier: "ActivatedRule" });

const ResourceInputProperties = Schema.Struct({
  DefaultAction: WafAction,
  MetricName: Schema.String,
  Name: Schema.String,
  Rules: Schema.optionalKey(
    Schema.Array(ActivatedRule).check(Schema.isUnique()),
  ),
});

export type AWSWebACLProps = typeof AWSWebACLPropsSchema.Type;

export const AWSWebACLResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "waf",
  resource: "webacl",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["MetricName"], ["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSWebACLPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWebACLResourceSchema,
);

export type AWSWebACLOutputs = typeof AWSWebACLOutputsSchema.Type;

export const AWSWebACLOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSWebACLRequest = typeof AWSWebACLRequestSchema.Type;

export const AWSWebACLRequestSchema = ResourceInputProperties;

/**
 * The AWSWebACLResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWebACLResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("waf"),
  resource: Schema.tag("webacl"),
});

/**
 * The AWSWebACLResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWebACLResource<
  Props = AWSWebACLProps,
> extends ResourceDeclaration<typeof AWSWebACLResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWebACLOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWebACLOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSWebACLOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWebACLDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWebACLDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSWebACLResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWebACLResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWebACLResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWebACLResource(fields);
}

/**
 * The AWSWebACL function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWebACL = Effect.fn("AWSWebACL")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWebACLProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWebACLPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWebACLResourceTypeSchema,
    {
      propsSchema: AWSWebACLPropsSchema,
      requestSchema: AWSWebACLRequestSchema,
      outputsSchema: AWSWebACLOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWebACLResource = createAWSWebACLDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

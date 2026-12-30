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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("ENABLED|DISABLED", "u"),
);

const DashboardAttributes = Schema.Struct({
  EngagementMetrics: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Whether emails sent from this account have engagement tracking enabled.",
    }).check(resourcePattern_1),
  ),
}).annotate({
  description: "Preferences regarding the Dashboard feature.",
  identifier: "DashboardAttributes",
});

const GuardianAttributes = Schema.Struct({
  OptimizedSharedDelivery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Whether emails sent from this account have optimized delivery algorithm enabled.",
    }).check(resourcePattern_1),
  ),
}).annotate({
  description: "Preferences regarding the Guardian feature.",
  identifier: "GuardianAttributes",
});

const ResourceInputProperties = Schema.Struct({
  DashboardAttributes: Schema.optionalKey(DashboardAttributes),
  GuardianAttributes: Schema.optionalKey(GuardianAttributes),
});

export type AWSVdmAttributesProps = typeof AWSVdmAttributesPropsSchema.Type;

export const AWSVdmAttributesResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "vdmattributes",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/VdmAttributesResourceId"],
  });

export const AWSVdmAttributesPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVdmAttributesResourceSchema,
);

export type AWSVdmAttributesOutputs = typeof AWSVdmAttributesOutputsSchema.Type;

export const AWSVdmAttributesOutputsSchema = Schema.Struct({
  VdmAttributesResourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for this resource",
    }),
  ),
});

export type AWSVdmAttributesRequest = typeof AWSVdmAttributesRequestSchema.Type;

export const AWSVdmAttributesRequestSchema = ResourceInputProperties;

/**
 * The AWSVdmAttributesResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVdmAttributesResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("vdmattributes"),
});

/**
 * The AWSVdmAttributesResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVdmAttributesResource<
  Props = AWSVdmAttributesProps,
> extends ResourceDeclaration<
  typeof AWSVdmAttributesResourceTypeSchema.Type,
  Props
> {
  /**
   * The VdmAttributesResourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VdmAttributesResourceId() {
    return this.readOutput(
      "VdmAttributesResourceId",
      Schema.requiredKey(
        AWSVdmAttributesOutputsSchema.fields.VdmAttributesResourceId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVdmAttributesOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVdmAttributesOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVdmAttributesDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVdmAttributesDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVdmAttributesResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVdmAttributesResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVdmAttributesResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVdmAttributesResource(fields);
}

/**
 * The AWSVdmAttributes function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVdmAttributes = Effect.fn("AWSVdmAttributes")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVdmAttributesProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVdmAttributesPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVdmAttributesResourceTypeSchema,
      {
        propsSchema: AWSVdmAttributesPropsSchema,
        requestSchema: AWSVdmAttributesRequestSchema,
        outputsSchema: AWSVdmAttributesOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVdmAttributesResource =
      createAWSVdmAttributesDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

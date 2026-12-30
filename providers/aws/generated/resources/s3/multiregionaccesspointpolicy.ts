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
  new globalThis.RegExp("^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$", "u"),
);

export type AWSMultiRegionAccessPointPolicyProps =
  typeof AWSMultiRegionAccessPointPolicyPropsSchema.Type;

export const AWSMultiRegionAccessPointPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "s3",
    resource: "multiregionaccesspointpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["MrapName"]],
    },
    primaryIdentifier: ["/properties/MrapName"],
  });

export const AWSMultiRegionAccessPointPolicyPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      MrapName: Schema.String.annotate({
        description:
          "The name of the Multi Region Access Point to apply policy",
      }).check(
        Schema.isMinCodePoints(3),
        Schema.isMaxCodePoints(50),
        resourcePattern_1,
      ),
      Policy: Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description: "Policy document to apply to a Multi Region Access Point",
      }),
    }),
    AWSMultiRegionAccessPointPolicyResourceSchema,
  );

export type AWSMultiRegionAccessPointPolicyOutputs =
  typeof AWSMultiRegionAccessPointPolicyOutputsSchema.Type;

export const AWSMultiRegionAccessPointPolicyOutputsSchema = Schema.Struct({
  PolicyStatus: Schema.optionalKey(
    Schema.Struct({
      IsPublic: Schema.Literals(["true", "false"]).annotate({
        description: "Specifies whether the policy is public or not.",
      }),
    }).annotate({
      description:
        "The Policy Status associated with this Multi Region Access Point",
    }),
  ),
  MrapName: Schema.String.annotate({
    description: "The name of the Multi Region Access Point to apply policy",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(50),
    resourcePattern_1,
  ),
});

export type AWSMultiRegionAccessPointPolicyRequest =
  typeof AWSMultiRegionAccessPointPolicyRequestSchema.Type;

export const AWSMultiRegionAccessPointPolicyRequestSchema = Schema.Struct({
  MrapName: Schema.String.annotate({
    description: "The name of the Multi Region Access Point to apply policy",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(50),
    resourcePattern_1,
  ),
  Policy: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description: "Policy document to apply to a Multi Region Access Point",
  }),
});

/**
 * The AWSMultiRegionAccessPointPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMultiRegionAccessPointPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3"),
  resource: Schema.tag("multiregionaccesspointpolicy"),
});

/**
 * The AWSMultiRegionAccessPointPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMultiRegionAccessPointPolicyResource<
  Props = AWSMultiRegionAccessPointPolicyProps,
> extends ResourceDeclaration<
  typeof AWSMultiRegionAccessPointPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The PolicyStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyStatus() {
    return this.readOutput(
      "PolicyStatus",
      Schema.requiredKey(
        AWSMultiRegionAccessPointPolicyOutputsSchema.fields.PolicyStatus,
      ),
    );
  }
  /**
   * The MrapName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MrapName() {
    return this.readOutput(
      "MrapName",
      AWSMultiRegionAccessPointPolicyOutputsSchema.fields.MrapName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSMultiRegionAccessPointPolicyOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSMultiRegionAccessPointPolicyOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMultiRegionAccessPointPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMultiRegionAccessPointPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSMultiRegionAccessPointPolicyResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMultiRegionAccessPointPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMultiRegionAccessPointPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMultiRegionAccessPointPolicyResource(fields);
}

/**
 * The AWSMultiRegionAccessPointPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMultiRegionAccessPointPolicy = Effect.fn(
  "AWSMultiRegionAccessPointPolicy",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMultiRegionAccessPointPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSMultiRegionAccessPointPolicyPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMultiRegionAccessPointPolicyResourceTypeSchema,
    {
      propsSchema: AWSMultiRegionAccessPointPolicyPropsSchema,
      requestSchema: AWSMultiRegionAccessPointPolicyRequestSchema,
      outputsSchema: AWSMultiRegionAccessPointPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMultiRegionAccessPointPolicyResource =
    createAWSMultiRegionAccessPointPolicyDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

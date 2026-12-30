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

export type AWSAssessmentTargetProps =
  typeof AWSAssessmentTargetPropsSchema.Type;

export const AWSAssessmentTargetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "inspector",
    resource: "assessmenttarget",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AssessmentTargetName"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSAssessmentTargetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AssessmentTargetName: Schema.optionalKey(Schema.String),
    ResourceGroupArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("inspector"),
              resource: Schema.Literal("resourcegroup"),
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
        Schema.String,
      ]),
    ),
  }),
  AWSAssessmentTargetResourceSchema,
);

export type AWSAssessmentTargetOutputs =
  typeof AWSAssessmentTargetOutputsSchema.Type;

export const AWSAssessmentTargetOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSAssessmentTargetRequest =
  typeof AWSAssessmentTargetRequestSchema.Type;

export const AWSAssessmentTargetRequestSchema = Schema.Struct({
  AssessmentTargetName: Schema.optionalKey(Schema.String),
  ResourceGroupArn: Schema.optionalKey(Schema.String),
});

/**
 * The AWSAssessmentTargetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAssessmentTargetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("inspector"),
  resource: Schema.tag("assessmenttarget"),
});

/**
 * The AWSAssessmentTargetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAssessmentTargetResource<
  Props = AWSAssessmentTargetProps,
> extends ResourceDeclaration<
  typeof AWSAssessmentTargetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAssessmentTargetOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAssessmentTargetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAssessmentTargetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAssessmentTargetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAssessmentTargetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAssessmentTargetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAssessmentTargetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAssessmentTargetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAssessmentTargetResource(fields);
}

/**
 * The AWSAssessmentTarget function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAssessmentTarget = Effect.fn("AWSAssessmentTarget")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAssessmentTargetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAssessmentTargetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAssessmentTargetResourceTypeSchema,
      {
        propsSchema: AWSAssessmentTargetPropsSchema,
        requestSchema: AWSAssessmentTargetRequestSchema,
        outputsSchema: AWSAssessmentTargetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAssessmentTargetResource =
      createAWSAssessmentTargetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

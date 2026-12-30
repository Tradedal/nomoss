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

const ResourceInputItems = Schema.Array(Schema.String);

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag);

export type AWSAssessmentTemplateProps =
  typeof AWSAssessmentTemplatePropsSchema.Type;

export const AWSAssessmentTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "inspector",
    resource: "assessmenttemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DurationInSeconds"],
        ["AssessmentTemplateName"],
        ["UserAttributesForFindings"],
        ["AssessmentTargetArn"],
        ["RulesPackageArns"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSAssessmentTemplatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    AssessmentTargetArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("inspector"),
            resource: Schema.Literal("assessmenttarget"),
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
    DurationInSeconds: Schema.Int,
    AssessmentTemplateName: Schema.optionalKey(Schema.String),
    RulesPackageArns: ResourceInputItems,
    UserAttributesForFindings: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSAssessmentTemplateResourceSchema,
);

export type AWSAssessmentTemplateOutputs =
  typeof AWSAssessmentTemplateOutputsSchema.Type;

export const AWSAssessmentTemplateOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSAssessmentTemplateRequest =
  typeof AWSAssessmentTemplateRequestSchema.Type;

export const AWSAssessmentTemplateRequestSchema = Schema.Struct({
  AssessmentTargetArn: Schema.String,
  DurationInSeconds: Schema.Int,
  AssessmentTemplateName: Schema.optionalKey(Schema.String),
  RulesPackageArns: ResourceInputItems,
  UserAttributesForFindings: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSAssessmentTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAssessmentTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("inspector"),
  resource: Schema.tag("assessmenttemplate"),
});

/**
 * The AWSAssessmentTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAssessmentTemplateResource<
  Props = AWSAssessmentTemplateProps,
> extends ResourceDeclaration<
  typeof AWSAssessmentTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAssessmentTemplateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAssessmentTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSAssessmentTemplateOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAssessmentTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAssessmentTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAssessmentTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAssessmentTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAssessmentTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAssessmentTemplateResource(fields);
}

/**
 * The AWSAssessmentTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAssessmentTemplate = Effect.fn("AWSAssessmentTemplate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAssessmentTemplateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAssessmentTemplatePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAssessmentTemplateResourceTypeSchema,
      {
        propsSchema: AWSAssessmentTemplatePropsSchema,
        requestSchema: AWSAssessmentTemplateRequestSchema,
        outputsSchema: AWSAssessmentTemplateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAssessmentTemplateResource =
      createAWSAssessmentTemplateDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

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
  new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "FLEET_PROVISIONING",
  "JITP",
]);

const ProvisioningHook = Schema.Struct({
  TargetArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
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
  PayloadVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ProvisioningHook" });

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).check(Schema.isUnique());

const ProvisioningHook_1 = Schema.Struct({
  TargetArn: Schema.optionalKey(Schema.String),
  PayloadVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ProvisioningHook_1" });

export type AWSProvisioningTemplateProps =
  typeof AWSProvisioningTemplatePropsSchema.Type;

export const AWSProvisioningTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "provisioningtemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TemplateName"], ["TemplateType"]],
    },
    primaryIdentifier: ["/properties/TemplateName"],
  });

export const AWSProvisioningTemplatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    TemplateName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(36),
        resourcePattern_1,
      ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(500)),
    ),
    Enabled: Schema.optionalKey(Schema.Boolean),
    ProvisioningRoleArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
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
    TemplateBody: Schema.String,
    TemplateType: Schema.optionalKey(ResourceInputAlternatives),
    PreProvisioningHook: Schema.optionalKey(ProvisioningHook),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSProvisioningTemplateResourceSchema,
);

export type AWSProvisioningTemplateOutputs =
  typeof AWSProvisioningTemplateOutputsSchema.Type;

export const AWSProvisioningTemplateOutputsSchema = Schema.Struct({
  TemplateArn: Schema.optionalKey(Schema.String),
  TemplateName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(36),
      resourcePattern_1,
    ),
  ),
});

export type AWSProvisioningTemplateRequest =
  typeof AWSProvisioningTemplateRequestSchema.Type;

export const AWSProvisioningTemplateRequestSchema = Schema.Struct({
  TemplateName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(36),
      resourcePattern_1,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(500)),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  ProvisioningRoleArn: Schema.String,
  TemplateBody: Schema.String,
  TemplateType: Schema.optionalKey(ResourceInputAlternatives),
  PreProvisioningHook: Schema.optionalKey(ProvisioningHook_1),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSProvisioningTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProvisioningTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("provisioningtemplate"),
});

/**
 * The AWSProvisioningTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProvisioningTemplateResource<
  Props = AWSProvisioningTemplateProps,
> extends ResourceDeclaration<
  typeof AWSProvisioningTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The TemplateArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TemplateArn() {
    return this.readOutput(
      "TemplateArn",
      Schema.requiredKey(
        AWSProvisioningTemplateOutputsSchema.fields.TemplateArn,
      ),
    );
  }
  /**
   * The TemplateName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TemplateName() {
    return this.readOutput(
      "TemplateName",
      Schema.requiredKey(
        AWSProvisioningTemplateOutputsSchema.fields.TemplateName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProvisioningTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSProvisioningTemplateOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSProvisioningTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProvisioningTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProvisioningTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProvisioningTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProvisioningTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProvisioningTemplateResource(fields);
}

/**
 * The AWSProvisioningTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProvisioningTemplate = Effect.fn("AWSProvisioningTemplate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSProvisioningTemplateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSProvisioningTemplatePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSProvisioningTemplateResourceTypeSchema,
      {
        propsSchema: AWSProvisioningTemplatePropsSchema,
        requestSchema: AWSProvisioningTemplateRequestSchema,
        outputsSchema: AWSProvisioningTemplateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSProvisioningTemplateResource =
      createAWSProvisioningTemplateDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

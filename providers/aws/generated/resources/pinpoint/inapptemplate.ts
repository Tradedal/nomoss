// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const Alignment = Schema.Literals(["LEFT", "CENTER", "RIGHT"]).annotate({
  identifier: "Alignment",
});

const BodyConfig = Schema.Struct({
  Alignment: Schema.optionalKey(Alignment),
  Body: Schema.optionalKey(Schema.String),
  TextColor: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BodyConfig" });

const HeaderConfig = Schema.Struct({
  Alignment: Schema.optionalKey(Alignment),
  Header: Schema.optionalKey(Schema.String),
  TextColor: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HeaderConfig" });

const ButtonAction = Schema.Literals(["LINK", "DEEP_LINK", "CLOSE"]).annotate({
  identifier: "ButtonAction",
});

const OverrideButtonConfiguration = Schema.Struct({
  ButtonAction: Schema.optionalKey(ButtonAction),
  Link: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OverrideButtonConfiguration" });

const DefaultButtonConfiguration = Schema.Struct({
  BackgroundColor: Schema.optionalKey(Schema.String),
  BorderRadius: Schema.optionalKey(Schema.Int),
  ButtonAction: Schema.optionalKey(ButtonAction),
  Link: Schema.optionalKey(Schema.String),
  Text: Schema.optionalKey(Schema.String),
  TextColor: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DefaultButtonConfiguration" });

const ButtonConfig = Schema.Struct({
  Android: Schema.optionalKey(OverrideButtonConfiguration),
  DefaultConfig: Schema.optionalKey(DefaultButtonConfiguration),
  IOS: Schema.optionalKey(OverrideButtonConfiguration),
  Web: Schema.optionalKey(OverrideButtonConfiguration),
}).annotate({ identifier: "ButtonConfig" });

const InAppMessageContent = Schema.Struct({
  BackgroundColor: Schema.optionalKey(Schema.String),
  BodyConfig: Schema.optionalKey(BodyConfig),
  HeaderConfig: Schema.optionalKey(HeaderConfig),
  ImageUrl: Schema.optionalKey(Schema.String),
  PrimaryBtn: Schema.optionalKey(ButtonConfig),
  SecondaryBtn: Schema.optionalKey(ButtonConfig),
}).annotate({ identifier: "InAppMessageContent" });

const ResourceInputItems = Schema.Array(InAppMessageContent);

const ResourceInputAlternatives = Schema.Literals([
  "BOTTOM_BANNER",
  "TOP_BANNER",
  "OVERLAYS",
  "MOBILE_FEED",
  "MIDDLE_BANNER",
  "CAROUSEL",
]);

export type AWSInAppTemplateProps = typeof AWSInAppTemplatePropsSchema.Type;

export const AWSInAppTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pinpoint",
    resource: "inapptemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TemplateName"]],
    },
    primaryIdentifier: ["/properties/TemplateName"],
  });

export const AWSInAppTemplatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Content: Schema.optionalKey(ResourceInputItems),
    CustomConfig: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    Layout: Schema.optionalKey(ResourceInputAlternatives),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    TemplateDescription: Schema.optionalKey(Schema.String),
    TemplateName: Schema.String,
  }),
  AWSInAppTemplateResourceSchema,
);

export type AWSInAppTemplateOutputs = typeof AWSInAppTemplateOutputsSchema.Type;

export const AWSInAppTemplateOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  TemplateName: Schema.String,
});

export type AWSInAppTemplateRequest = typeof AWSInAppTemplateRequestSchema.Type;

export const AWSInAppTemplateRequestSchema = Schema.Struct({
  Content: Schema.optionalKey(ResourceInputItems),
  CustomConfig: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Layout: Schema.optionalKey(ResourceInputAlternatives),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  TemplateDescription: Schema.optionalKey(Schema.String),
  TemplateName: Schema.String,
});

/**
 * The AWSInAppTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInAppTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("inapptemplate"),
});

/**
 * The AWSInAppTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInAppTemplateResource<
  Props = AWSInAppTemplateProps,
> extends ResourceDeclaration<
  typeof AWSInAppTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSInAppTemplateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The TemplateName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TemplateName() {
    return this.readOutput(
      "TemplateName",
      AWSInAppTemplateOutputsSchema.fields.TemplateName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInAppTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSInAppTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInAppTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInAppTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInAppTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInAppTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInAppTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInAppTemplateResource(fields);
}

/**
 * The AWSInAppTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInAppTemplate = Effect.fn("AWSInAppTemplate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInAppTemplateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSInAppTemplatePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInAppTemplateResourceTypeSchema,
      {
        propsSchema: AWSInAppTemplatePropsSchema,
        requestSchema: AWSInAppTemplateRequestSchema,
        outputsSchema: AWSInAppTemplateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInAppTemplateResource =
      createAWSInAppTemplateDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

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

const AndroidPushNotificationTemplate = Schema.Struct({
  Action: Schema.optionalKey(Schema.String),
  ImageUrl: Schema.optionalKey(Schema.String),
  SmallImageIconUrl: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(Schema.String),
  ImageIconUrl: Schema.optionalKey(Schema.String),
  Sound: Schema.optionalKey(Schema.String),
  Body: Schema.optionalKey(Schema.String),
  Url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AndroidPushNotificationTemplate" });

const APNSPushNotificationTemplate = Schema.Struct({
  Action: Schema.optionalKey(Schema.String),
  MediaUrl: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(Schema.String),
  Sound: Schema.optionalKey(Schema.String),
  Body: Schema.optionalKey(Schema.String),
  Url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "APNSPushNotificationTemplate" });

const DefaultPushNotificationTemplate = Schema.Struct({
  Title: Schema.optionalKey(Schema.String),
  Action: Schema.optionalKey(Schema.String),
  Sound: Schema.optionalKey(Schema.String),
  Body: Schema.optionalKey(Schema.String),
  Url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DefaultPushNotificationTemplate" });

export type AWSPushTemplateProps = typeof AWSPushTemplatePropsSchema.Type;

export const AWSPushTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pinpoint",
    resource: "pushtemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TemplateName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSPushTemplatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    GCM: Schema.optionalKey(AndroidPushNotificationTemplate),
    Baidu: Schema.optionalKey(AndroidPushNotificationTemplate),
    TemplateName: Schema.String,
    ADM: Schema.optionalKey(AndroidPushNotificationTemplate),
    APNS: Schema.optionalKey(APNSPushNotificationTemplate),
    TemplateDescription: Schema.optionalKey(Schema.String),
    DefaultSubstitutions: Schema.optionalKey(Schema.String),
    Default: Schema.optionalKey(DefaultPushNotificationTemplate),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
  }),
  AWSPushTemplateResourceSchema,
);

export type AWSPushTemplateOutputs = typeof AWSPushTemplateOutputsSchema.Type;

export const AWSPushTemplateOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSPushTemplateRequest = typeof AWSPushTemplateRequestSchema.Type;

export const AWSPushTemplateRequestSchema = Schema.Struct({
  GCM: Schema.optionalKey(AndroidPushNotificationTemplate),
  Baidu: Schema.optionalKey(AndroidPushNotificationTemplate),
  TemplateName: Schema.String,
  ADM: Schema.optionalKey(AndroidPushNotificationTemplate),
  APNS: Schema.optionalKey(APNSPushNotificationTemplate),
  TemplateDescription: Schema.optionalKey(Schema.String),
  DefaultSubstitutions: Schema.optionalKey(Schema.String),
  Default: Schema.optionalKey(DefaultPushNotificationTemplate),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
});

/**
 * The AWSPushTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPushTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("pushtemplate"),
});

/**
 * The AWSPushTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPushTemplateResource<
  Props = AWSPushTemplateProps,
> extends ResourceDeclaration<
  typeof AWSPushTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPushTemplateOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPushTemplateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPushTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPushTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPushTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPushTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPushTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPushTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPushTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPushTemplateResource(fields);
}

/**
 * The AWSPushTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPushTemplate = Effect.fn("AWSPushTemplate")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPushTemplateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPushTemplatePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPushTemplateResourceTypeSchema,
    {
      propsSchema: AWSPushTemplatePropsSchema,
      requestSchema: AWSPushTemplateRequestSchema,
      outputsSchema: AWSPushTemplateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPushTemplateResource = createAWSPushTemplateDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

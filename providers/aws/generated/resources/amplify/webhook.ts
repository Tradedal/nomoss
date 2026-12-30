// Generated from the native AWS SDK schemas. Do not edit.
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
  new globalThis.RegExp("^d[a-z0-9]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp("^", "u"));

export type AWSWebhookProps = typeof AWSWebhookPropsSchema.Type;

export const AWSWebhookResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "amplify",
  resource: "webhook",
  operation: "create",
  stateSecretOutputKeys: ["WebhookUrl"],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AppId"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSWebhookPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AppId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("amplify"),
            resource: Schema.Literal("app"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["AppId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(20),
        resourcePattern_1,
      ),
    ]),
    BranchName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("amplify"),
            resource: Schema.Literal("branch"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["BranchName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_2,
      ),
    ]),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_3),
    ),
  }),
  AWSWebhookResourceSchema,
);

export type AWSWebhookOutputs = typeof AWSWebhookOutputsSchema.Type;

export const AWSWebhookOutputsSchema = Schema.Struct({
  Arn: Schema.String.check(Schema.isMaxCodePoints(1000)),
  WebhookId: Schema.String.check(
    Schema.isMaxCodePoints(255),
    resourcePattern_3,
  ),
  WebhookUrl: Schema.String.check(Schema.isMaxCodePoints(1000)),
  AppId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20),
    resourcePattern_1,
  ),
  BranchName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
});

export type AWSWebhookRequest = typeof AWSWebhookRequestSchema.Type;

export const AWSWebhookRequestSchema = Schema.Struct({
  AppId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20),
    resourcePattern_1,
  ),
  BranchName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_3),
  ),
});

/**
 * The AWSWebhookResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWebhookResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("amplify"),
  resource: Schema.tag("webhook"),
});

/**
 * The AWSWebhookResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWebhookResource<
  Props = AWSWebhookProps,
> extends ResourceDeclaration<typeof AWSWebhookResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput("Arn", AWSWebhookOutputsSchema.fields.Arn);
  }
  /**
   * The WebhookId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WebhookId() {
    return this.readOutput(
      "WebhookId",
      AWSWebhookOutputsSchema.fields.WebhookId,
    );
  }
  /**
   * The WebhookUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WebhookUrl() {
    return this.readOutput(
      "WebhookUrl",
      AWSWebhookOutputsSchema.fields.WebhookUrl,
    );
  }
  /**
   * The AppId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppId() {
    return this.readOutput("AppId", AWSWebhookOutputsSchema.fields.AppId);
  }
  /**
   * The BranchName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BranchName() {
    return this.readOutput(
      "BranchName",
      AWSWebhookOutputsSchema.fields.BranchName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWebhookOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSWebhookOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWebhookDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWebhookDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWebhookResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWebhookResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWebhookResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWebhookResource(fields);
}

/**
 * The AWSWebhook function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWebhook = Effect.fn("AWSWebhook")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWebhookProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWebhookPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWebhookResourceTypeSchema,
    {
      propsSchema: AWSWebhookPropsSchema,
      requestSchema: AWSWebhookRequestSchema,
      outputsSchema: AWSWebhookOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWebhookResource = createAWSWebhookDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

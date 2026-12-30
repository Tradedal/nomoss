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

export type AWSUsagePlanKeyProps = typeof AWSUsagePlanKeyPropsSchema.Type;

export const AWSUsagePlanKeyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigateway",
    resource: "usageplankey",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["KeyId"], ["UsagePlanId"], ["KeyType"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSUsagePlanKeyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    KeyId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("apikey"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["APIKeyId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The Id of the UsagePlanKey resource.",
      }),
    ]),
    KeyType: Schema.Literal("API_KEY").annotate({ description: "" }),
    UsagePlanId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("usageplan"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The Id of the UsagePlan resource representing the usage plan containing the UsagePlanKey resource representing a plan customer.",
      }),
    ]),
  }),
  AWSUsagePlanKeyResourceSchema,
);

export type AWSUsagePlanKeyOutputs = typeof AWSUsagePlanKeyOutputsSchema.Type;

export const AWSUsagePlanKeyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSUsagePlanKeyRequest = typeof AWSUsagePlanKeyRequestSchema.Type;

export const AWSUsagePlanKeyRequestSchema = Schema.Struct({
  KeyId: Schema.String.annotate({
    description: "The Id of the UsagePlanKey resource.",
  }),
  KeyType: Schema.Literal("API_KEY").annotate({ description: "" }),
  UsagePlanId: Schema.String.annotate({
    description:
      "The Id of the UsagePlan resource representing the usage plan containing the UsagePlanKey resource representing a plan customer.",
  }),
});

/**
 * The AWSUsagePlanKeyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUsagePlanKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("usageplankey"),
});

/**
 * The AWSUsagePlanKeyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUsagePlanKeyResource<
  Props = AWSUsagePlanKeyProps,
> extends ResourceDeclaration<
  typeof AWSUsagePlanKeyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSUsagePlanKeyOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUsagePlanKeyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSUsagePlanKeyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUsagePlanKeyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUsagePlanKeyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUsagePlanKeyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUsagePlanKeyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUsagePlanKeyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUsagePlanKeyResource(fields);
}

/**
 * The AWSUsagePlanKey function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUsagePlanKey = Effect.fn("AWSUsagePlanKey")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUsagePlanKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSUsagePlanKeyPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUsagePlanKeyResourceTypeSchema,
    {
      propsSchema: AWSUsagePlanKeyPropsSchema,
      requestSchema: AWSUsagePlanKeyRequestSchema,
      outputsSchema: AWSUsagePlanKeyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUsagePlanKeyResource = createAWSUsagePlanKeyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

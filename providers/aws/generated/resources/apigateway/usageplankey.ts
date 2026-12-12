// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSUsagePlanKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("usageplankey"),
});

/**
 * The AWSUsagePlanKeyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSUsagePlanKeyResource<
  Props = AWSUsagePlanKeyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "usageplankey";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "apigateway",
        resource: "usageplankey",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSUsagePlanKeyOutputs>["Id"] {
    const value: Required<AWSUsagePlanKeyOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSUsagePlanKeyOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSUsagePlanKeyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUsagePlanKeyOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSUsagePlanKeyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSUsagePlanKeyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUsagePlanKeyResource<Props> {
  const resource: AWSUsagePlanKeyResource<Props> =
    new AWSUsagePlanKeyResource<Props>(key, props, binding);
  return resource;
}

export const AWSUsagePlanKey = Effect.fn("AWSUsagePlanKey")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSUsagePlanKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSUsagePlanKeyPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSUsagePlanKeyResourceTypeSchema, {
    propsSchema: AWSUsagePlanKeyPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSUsagePlanKeyRequestSchema,
    outputsSchema: AWSUsagePlanKeyOutputsSchema,
    props,
  });
  const resource: AWSUsagePlanKeyResource = createAWSUsagePlanKeyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});

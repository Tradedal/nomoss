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
  new globalThis.RegExp("^[a-z_][a-z0-9_]{0,99}?$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the variable.",
  }).check(resourcePattern_1),
  DataSource: Schema.Literals(["EVENT", "EXTERNAL_MODEL_SCORE"]).annotate({
    description: "The source of the data.",
  }),
  DataType: Schema.Literals(["STRING", "INTEGER", "FLOAT", "BOOLEAN"]).annotate(
    { description: "The data type." },
  ),
  DefaultValue: Schema.String.annotate({
    description:
      "The default value for the variable when no value is received.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags associated with this variable." })
      .check(Schema.isMaxLength(200)),
  ),
  VariableType: Schema.optionalKey(
    Schema.Literals([
      "AUTH_CODE",
      "AVS",
      "BILLING_ADDRESS_L1",
      "BILLING_ADDRESS_L2",
      "BILLING_CITY",
      "BILLING_COUNTRY",
      "BILLING_NAME",
      "BILLING_PHONE",
      "BILLING_STATE",
      "BILLING_ZIP",
      "CARD_BIN",
      "CATEGORICAL",
      "CURRENCY_CODE",
      "EMAIL_ADDRESS",
      "FINGERPRINT",
      "FRAUD_LABEL",
      "FREE_FORM_TEXT",
      "IP_ADDRESS",
      "NUMERIC",
      "ORDER_ID",
      "PAYMENT_TYPE",
      "PHONE_NUMBER",
      "PRICE",
      "PRODUCT_CATEGORY",
      "SHIPPING_ADDRESS_L1",
      "SHIPPING_ADDRESS_L2",
      "SHIPPING_CITY",
      "SHIPPING_COUNTRY",
      "SHIPPING_NAME",
      "SHIPPING_PHONE",
      "SHIPPING_STATE",
      "SHIPPING_ZIP",
      "USERAGENT",
    ]).annotate({
      description:
        "The variable type. For more information see https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types",
    }),
  ),
});

export type AWSVariableProps = typeof AWSVariablePropsSchema.Type;

export const AWSVariableResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "frauddetector",
  resource: "variable",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSVariablePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVariableResourceSchema,
);

export type AWSVariableOutputs = typeof AWSVariableOutputsSchema.Type;

export const AWSVariableOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the variable." }),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the variable was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the variable was last updated.",
    }),
  ),
});

export type AWSVariableRequest = typeof AWSVariableRequestSchema.Type;

export const AWSVariableRequestSchema = ResourceInputProperties;

/**
 * The AWSVariableResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVariableResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("frauddetector"),
  resource: Schema.tag("variable"),
});

/**
 * The AWSVariableResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVariableResource<
  Props = AWSVariableProps,
> extends ResourceDeclaration<
  typeof AWSVariableResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSVariableOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSVariableOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSVariableOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVariableOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVariableOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVariableDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVariableDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVariableResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVariableResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVariableResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVariableResource(fields);
}

/**
 * The AWSVariable function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVariable = Effect.fn("AWSVariable")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVariableProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVariablePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVariableResourceTypeSchema,
    {
      propsSchema: AWSVariablePropsSchema,
      requestSchema: AWSVariableRequestSchema,
      outputsSchema: AWSVariableOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVariableResource = createAWSVariableDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

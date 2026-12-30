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
  new globalThis.RegExp("[\\S\\s]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_\\+=\\.\\-@]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z-]*:(billing)::[0-9]{12}:billingview\\/[a-zA-Z0-9_+=.@-]{1,75}",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z-]*:(billing)::[0-9]{12}:billingview\\/[a-zA-Z0-9/:_\\+=\\.\\-@]{0,75}[a-zA-Z0-9]",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[0-9]{12}", "u"),
);

const DimensionKey = Schema.Literal("LINKED_ACCOUNT").annotate({
  identifier: "DimensionKey",
});

const Timestamp = Schema.String.annotate({
  description: "The time in ISO 8601 format, UTC time (YYYY-MM-DDTHH:MM:SSZ).",
  format: "date-time",
  identifier: "Timestamp",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a Billing View.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DataFilterExpression: Schema.optionalKey(
    Schema.Struct({
      Dimensions: Schema.optionalKey(
        Schema.Struct({
          Key: Schema.optionalKey(DimensionKey),
          Values: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isMaxCodePoints(1024),
                resourcePattern_1,
              ),
            ).check(Schema.isMinLength(1), Schema.isMaxLength(200)),
          ),
        }),
      ),
      Tags: Schema.optionalKey(
        Schema.Struct({
          Key: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(1024),
              resourcePattern_1,
            ),
          ),
          Values: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isMaxCodePoints(1024),
                resourcePattern_1,
              ),
            ).check(Schema.isMinLength(1), Schema.isMaxLength(200)),
          ),
        }),
      ),
      TimeRange: Schema.optionalKey(
        Schema.Struct({
          BeginDateInclusive: Schema.optionalKey(Timestamp),
          EndDateInclusive: Schema.optionalKey(Timestamp),
        }),
      ),
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An array of key-value pairs associated to the billing view being created.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
  SourceViews: Schema.Array(Schema.String.check(resourcePattern_3))
    .annotate({
      description: "An array of strings that define the billing view's source.",
    })
    .check(Schema.isUnique()),
});

const Arn = Schema.String.check(
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp arn:aws[a-z-]*:(billing)::[0-9]{12}:billingview\\/[a-zA-Z0-9/:_\\+=\\.\\-@]{0,75}[a-zA-Z0-9]",
    identifier: "Arn",
  }),
);

const BillingViewType = Schema.Literals([
  "PRIMARY",
  "BILLING_GROUP",
  "CUSTOM",
]).annotate({ identifier: "BillingViewType" });

export type AWSBillingViewProps = typeof AWSBillingViewPropsSchema.Type;

export const AWSBillingViewResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "billing",
    resource: "billingview",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Description"], ["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  },
);

export const AWSBillingViewPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBillingViewResourceSchema,
);

export type AWSBillingViewOutputs = typeof AWSBillingViewOutputsSchema.Type;

export const AWSBillingViewOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The time when the billing view was created.",
    }).check(Schema.isFinite()),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The time when the billing view was last updated.",
    }).check(Schema.isFinite()),
  ),
  OwnerAccountId: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  BillingViewType: Schema.optionalKey(BillingViewType),
});

export type AWSBillingViewRequest = typeof AWSBillingViewRequestSchema.Type;

export const AWSBillingViewRequestSchema = ResourceInputProperties;

/**
 * The AWSBillingViewResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBillingViewResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("billing"),
  resource: Schema.tag("billingview"),
});

/**
 * The AWSBillingViewResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBillingViewResource<
  Props = AWSBillingViewProps,
> extends ResourceDeclaration<
  typeof AWSBillingViewResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSBillingViewOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSBillingViewOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSBillingViewOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The OwnerAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerAccountId() {
    return this.readOutput(
      "OwnerAccountId",
      Schema.requiredKey(AWSBillingViewOutputsSchema.fields.OwnerAccountId),
    );
  }
  /**
   * The BillingViewType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BillingViewType() {
    return this.readOutput(
      "BillingViewType",
      Schema.requiredKey(AWSBillingViewOutputsSchema.fields.BillingViewType),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBillingViewOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBillingViewOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBillingViewDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBillingViewDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBillingViewResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBillingViewResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBillingViewResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBillingViewResource(fields);
}

/**
 * The AWSBillingView function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBillingView = Effect.fn("AWSBillingView")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBillingViewProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBillingViewPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBillingViewResourceTypeSchema,
    {
      propsSchema: AWSBillingViewPropsSchema,
      requestSchema: AWSBillingViewRequestSchema,
      outputsSchema: AWSBillingViewOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBillingViewResource = createAWSBillingViewDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

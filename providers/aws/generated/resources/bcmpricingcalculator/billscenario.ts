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
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:ce::[0-9]{12}:costcategory\\/[a-f0-9-]{36}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:bcm-pricing-calculator::[0-9]{12}:bill-scenario\\/[a-f0-9-]+$",
    "u",
  ),
);

const GroupSharingPreference = Schema.Literals([
  "OPEN",
  "PRIORITIZED",
  "RESTRICTED",
]).annotate({ identifier: "GroupSharingPreference" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the bill scenario",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  ExpiresAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the bill scenario expires",
      format: "date-time",
    }),
  ),
  CostCategoryGroupSharingPreferenceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the cost category group sharing preference",
    }).check(resourcePattern_1),
  ),
  GroupSharingPreference: Schema.optionalKey(GroupSharingPreference),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource",
      })
      .check(Schema.isMaxLength(200)),
  ),
});

const BillInterval = Schema.Struct({
  Start: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  End: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
}).annotate({ identifier: "BillInterval" });

const BillScenarioStatus = Schema.Literals([
  "READY",
  "LOCKED",
  "FAILED",
]).annotate({ identifier: "BillScenarioStatus" });

export type AWSBillScenarioProps = typeof AWSBillScenarioPropsSchema.Type;

export const AWSBillScenarioResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bcmpricingcalculator",
    resource: "billscenario",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSBillScenarioPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBillScenarioResourceSchema,
);

export type AWSBillScenarioOutputs = typeof AWSBillScenarioOutputsSchema.Type;

export const AWSBillScenarioOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the bill scenario.",
    }).check(resourcePattern_2),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the bill scenario",
    }),
  ),
  BillInterval: Schema.optionalKey(BillInterval),
  Status: Schema.optionalKey(BillScenarioStatus),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the bill scenario was created",
      format: "date-time",
    }),
  ),
  FailureMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: "The failure message if the bill scenario failed",
    }),
  ),
});

export type AWSBillScenarioRequest = typeof AWSBillScenarioRequestSchema.Type;

export const AWSBillScenarioRequestSchema = ResourceInputProperties;

/**
 * The AWSBillScenarioResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBillScenarioResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bcmpricingcalculator"),
  resource: Schema.tag("billscenario"),
});

/**
 * The AWSBillScenarioResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBillScenarioResource<
  Props = AWSBillScenarioProps,
> extends ResourceDeclaration<
  typeof AWSBillScenarioResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSBillScenarioOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSBillScenarioOutputsSchema.fields.Id),
    );
  }
  /**
   * The BillInterval getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BillInterval() {
    return this.readOutput(
      "BillInterval",
      Schema.requiredKey(AWSBillScenarioOutputsSchema.fields.BillInterval),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSBillScenarioOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSBillScenarioOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The FailureMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureMessage() {
    return this.readOutput(
      "FailureMessage",
      Schema.requiredKey(AWSBillScenarioOutputsSchema.fields.FailureMessage),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBillScenarioOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBillScenarioOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBillScenarioDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBillScenarioDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBillScenarioResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBillScenarioResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBillScenarioResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBillScenarioResource(fields);
}

/**
 * The AWSBillScenario function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBillScenario = Effect.fn("AWSBillScenario")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBillScenarioProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBillScenarioPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBillScenarioResourceTypeSchema,
    {
      propsSchema: AWSBillScenarioPropsSchema,
      requestSchema: AWSBillScenarioRequestSchema,
      outputsSchema: AWSBillScenarioOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBillScenarioResource = createAWSBillScenarioDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

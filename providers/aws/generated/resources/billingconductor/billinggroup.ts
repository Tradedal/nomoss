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
    "arn:aws(-cn)?:billingconductor::(aws|[0-9]{12}):pricingplan\\/(BasicPricingPlan|Passthrough|[a-zA-Z0-9]{10})",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[0-9]{12}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::[0-9]{12}:transfer\\/o-[a-z0-9]{10,32}\\/(billing)\\/(inbound|outbound)\\/rt-[0-9a-z]{8,32}",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_\\+=\\.\\-@]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-cn)?:billingconductor::[0-9]{12}:billinggroup\\/?[a-zA-Z0-9]{10,12}",
    "u",
  ),
);

const ComputationPreference = Schema.Struct({
  PricingPlanArn: Schema.String.annotate({
    description: "ARN of the attached pricing plan",
  }).check(resourcePattern_1),
}).annotate({ identifier: "ComputationPreference" });

const AccountGrouping = Schema.Struct({
  LinkedAccountIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_2)).check(
      Schema.isMinLength(1),
      Schema.isUnique(),
    ),
  ),
  ResponsibilityTransferArn: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  AutoAssociate: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AccountGrouping" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  PrimaryAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This account will act as a virtual payer account of the billing group",
    }).check(resourcePattern_2),
  ),
  ComputationPreference: ComputationPreference,
  AccountGrouping: AccountGrouping,
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

const BillingGroupStatus = Schema.Literals([
  "ACTIVE",
  "PRIMARY_ACCOUNT_MISSING",
]).annotate({ identifier: "BillingGroupStatus" });

export type AWSBillingGroupProps = typeof AWSBillingGroupPropsSchema.Type;

export const AWSBillingGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "billingconductor",
    resource: "billinggroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PrimaryAccountId"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSBillingGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBillingGroupResourceSchema,
);

export type AWSBillingGroupOutputs = typeof AWSBillingGroupOutputsSchema.Type;

export const AWSBillingGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Billing Group ARN" }).check(
      resourcePattern_5,
    ),
  ),
  Size: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Number of accounts in the billing group",
    }).check(Schema.isInt()),
  ),
  Status: Schema.optionalKey(BillingGroupStatus),
  StatusReason: Schema.optionalKey(Schema.String),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Creation timestamp in UNIX epoch time format",
    }).check(Schema.isInt()),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Latest modified timestamp in UNIX epoch time format",
    }).check(Schema.isInt()),
  ),
});

export type AWSBillingGroupRequest = typeof AWSBillingGroupRequestSchema.Type;

export const AWSBillingGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSBillingGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBillingGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("billingconductor"),
  resource: Schema.tag("billinggroup"),
});

/**
 * The AWSBillingGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBillingGroupResource<
  Props = AWSBillingGroupProps,
> extends ResourceDeclaration<
  typeof AWSBillingGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSBillingGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Size getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Size() {
    return this.readOutput(
      "Size",
      Schema.requiredKey(AWSBillingGroupOutputsSchema.fields.Size),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSBillingGroupOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusReason() {
    return this.readOutput(
      "StatusReason",
      Schema.requiredKey(AWSBillingGroupOutputsSchema.fields.StatusReason),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSBillingGroupOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSBillingGroupOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBillingGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBillingGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBillingGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBillingGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBillingGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBillingGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBillingGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBillingGroupResource(fields);
}

/**
 * The AWSBillingGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBillingGroup = Effect.fn("AWSBillingGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBillingGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBillingGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBillingGroupResourceTypeSchema,
    {
      propsSchema: AWSBillingGroupPropsSchema,
      requestSchema: AWSBillingGroupRequestSchema,
      outputsSchema: AWSBillingGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBillingGroupResource = createAWSBillingGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

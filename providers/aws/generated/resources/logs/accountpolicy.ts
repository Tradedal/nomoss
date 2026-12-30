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
  new globalThis.RegExp("^[^:*]{1,256}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  PolicyName: Schema.String.annotate({
    description: "The name of the account policy",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  PolicyDocument: Schema.String.annotate({
    description:
      "The body of the policy document you want to use for this topic.\n\nYou can only add one policy per PolicyType.\n\nThe policy must be in JSON string format.\n\nLength Constraints: Maximum length of 30720",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(30720)),
  PolicyType: Schema.Literals([
    "DATA_PROTECTION_POLICY",
    "SUBSCRIPTION_FILTER_POLICY",
    "FIELD_INDEX_POLICY",
    "TRANSFORMER_POLICY",
    "METRIC_EXTRACTION_POLICY",
  ]).annotate({ description: "Type of the policy." }),
  Scope: Schema.optionalKey(
    Schema.Literal("ALL").annotate({
      description: "Scope for policy application",
    }),
  ),
  SelectionCriteria: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Log group  selection criteria to apply policy only to a subset of log groups. SelectionCriteria string can be up to 25KB and cloudwatchlogs determines the length of selectionCriteria by using its UTF-8 bytes",
    }),
  ),
});

export type AWSAccountPolicyProps = typeof AWSAccountPolicyPropsSchema.Type;

export const AWSAccountPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "logs",
    resource: "accountpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["PolicyName"], ["PolicyType"]],
    },
    primaryIdentifier: [
      "/properties/AccountId",
      "/properties/PolicyType",
      "/properties/PolicyName",
    ],
  });

export const AWSAccountPolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccountPolicyResourceSchema,
);

export type AWSAccountPolicyOutputs = typeof AWSAccountPolicyOutputsSchema.Type;

export const AWSAccountPolicyOutputsSchema = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.annotate({ description: "User account id" }).check(
      resourcePattern_2,
    ),
  ),
  PolicyType: Schema.Literals([
    "DATA_PROTECTION_POLICY",
    "SUBSCRIPTION_FILTER_POLICY",
    "FIELD_INDEX_POLICY",
    "TRANSFORMER_POLICY",
    "METRIC_EXTRACTION_POLICY",
  ]).annotate({ description: "Type of the policy." }),
  PolicyName: Schema.String.annotate({
    description: "The name of the account policy",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
});

export type AWSAccountPolicyRequest = typeof AWSAccountPolicyRequestSchema.Type;

export const AWSAccountPolicyRequestSchema = ResourceInputProperties;

/**
 * The AWSAccountPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccountPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("logs"),
  resource: Schema.tag("accountpolicy"),
});

/**
 * The AWSAccountPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccountPolicyResource<
  Props = AWSAccountPolicyProps,
> extends ResourceDeclaration<
  typeof AWSAccountPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(AWSAccountPolicyOutputsSchema.fields.AccountId),
    );
  }
  /**
   * The PolicyType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyType() {
    return this.readOutput(
      "PolicyType",
      AWSAccountPolicyOutputsSchema.fields.PolicyType,
    );
  }
  /**
   * The PolicyName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyName() {
    return this.readOutput(
      "PolicyName",
      AWSAccountPolicyOutputsSchema.fields.PolicyName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccountPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAccountPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccountPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccountPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccountPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccountPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccountPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccountPolicyResource(fields);
}

/**
 * The AWSAccountPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccountPolicy = Effect.fn("AWSAccountPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAccountPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAccountPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAccountPolicyResourceTypeSchema,
      {
        propsSchema: AWSAccountPolicyPropsSchema,
        requestSchema: AWSAccountPolicyRequestSchema,
        outputsSchema: AWSAccountPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAccountPolicyResource =
      createAWSAccountPolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const OrganizationCustomRuleMetadata = Schema.Struct({
  TagKeyScope: Schema.optionalKey(Schema.String),
  TagValueScope: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  ResourceIdScope: Schema.optionalKey(Schema.String),
  LambdaFunctionArn: Schema.String,
  OrganizationConfigRuleTriggerTypes: Schema.Array(Schema.String),
  ResourceTypesScope: Schema.optionalKey(Schema.Array(Schema.String)),
  MaximumExecutionFrequency: Schema.optionalKey(Schema.String),
  InputParameters: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OrganizationCustomRuleMetadata" });

const OrganizationManagedRuleMetadata = Schema.Struct({
  TagKeyScope: Schema.optionalKey(Schema.String),
  TagValueScope: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  ResourceIdScope: Schema.optionalKey(Schema.String),
  RuleIdentifier: Schema.String,
  ResourceTypesScope: Schema.optionalKey(Schema.Array(Schema.String)),
  MaximumExecutionFrequency: Schema.optionalKey(Schema.String),
  InputParameters: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OrganizationManagedRuleMetadata" });

const OrganizationCustomPolicyRuleMetadata = Schema.Struct({
  TagKeyScope: Schema.optionalKey(Schema.String),
  TagValueScope: Schema.optionalKey(Schema.String),
  Runtime: Schema.String,
  PolicyText: Schema.String,
  Description: Schema.optionalKey(Schema.String),
  ResourceIdScope: Schema.optionalKey(Schema.String),
  OrganizationConfigRuleTriggerTypes: Schema.optionalKey(
    Schema.Array(Schema.String),
  ),
  DebugLogDeliveryAccounts: Schema.optionalKey(Schema.Array(Schema.String)),
  ResourceTypesScope: Schema.optionalKey(Schema.Array(Schema.String)),
  MaximumExecutionFrequency: Schema.optionalKey(Schema.String),
  InputParameters: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OrganizationCustomPolicyRuleMetadata" });

const ResourceInputProperties = Schema.Struct({
  OrganizationCustomRuleMetadata: Schema.optionalKey(
    OrganizationCustomRuleMetadata,
  ),
  OrganizationManagedRuleMetadata: Schema.optionalKey(
    OrganizationManagedRuleMetadata,
  ),
  ExcludedAccounts: Schema.optionalKey(Schema.Array(Schema.String)),
  OrganizationConfigRuleName: Schema.String,
  OrganizationCustomPolicyRuleMetadata: Schema.optionalKey(
    OrganizationCustomPolicyRuleMetadata,
  ),
});

export type AWSOrganizationConfigRuleProps =
  typeof AWSOrganizationConfigRulePropsSchema.Type;

export const AWSOrganizationConfigRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "config",
    resource: "organizationconfigrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["OrganizationConfigRuleName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSOrganizationConfigRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOrganizationConfigRuleResourceSchema,
);

export type AWSOrganizationConfigRuleOutputs =
  typeof AWSOrganizationConfigRuleOutputsSchema.Type;

export const AWSOrganizationConfigRuleOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSOrganizationConfigRuleRequest =
  typeof AWSOrganizationConfigRuleRequestSchema.Type;

export const AWSOrganizationConfigRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSOrganizationConfigRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOrganizationConfigRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("config"),
  resource: Schema.tag("organizationconfigrule"),
});

/**
 * The AWSOrganizationConfigRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOrganizationConfigRuleResource<
  Props = AWSOrganizationConfigRuleProps,
> extends ResourceDeclaration<
  typeof AWSOrganizationConfigRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSOrganizationConfigRuleOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSOrganizationConfigRuleOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSOrganizationConfigRuleOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSOrganizationConfigRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOrganizationConfigRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOrganizationConfigRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOrganizationConfigRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOrganizationConfigRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOrganizationConfigRuleResource(fields);
}

/**
 * The AWSOrganizationConfigRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOrganizationConfigRule = Effect.fn("AWSOrganizationConfigRule")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSOrganizationConfigRuleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSOrganizationConfigRulePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSOrganizationConfigRuleResourceTypeSchema,
      {
        propsSchema: AWSOrganizationConfigRulePropsSchema,
        requestSchema: AWSOrganizationConfigRuleRequestSchema,
        outputsSchema: AWSOrganizationConfigRuleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSOrganizationConfigRuleResource =
      createAWSOrganizationConfigRuleDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

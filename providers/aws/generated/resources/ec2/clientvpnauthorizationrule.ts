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

const ResourceInputProperties = Schema.Struct({
  ClientVpnEndpointId: Schema.String,
  Description: Schema.optionalKey(Schema.String),
  AccessGroupId: Schema.optionalKey(Schema.String),
  TargetNetworkCidr: Schema.String,
  AuthorizeAllGroups: Schema.optionalKey(Schema.Boolean),
});

export type AWSClientVpnAuthorizationRuleProps =
  typeof AWSClientVpnAuthorizationRulePropsSchema.Type;

export const AWSClientVpnAuthorizationRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "clientvpnauthorizationrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ClientVpnEndpointId"],
        ["AuthorizeAllGroups"],
        ["Description"],
        ["AccessGroupId"],
        ["TargetNetworkCidr"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSClientVpnAuthorizationRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSClientVpnAuthorizationRuleResourceSchema,
);

export type AWSClientVpnAuthorizationRuleOutputs =
  typeof AWSClientVpnAuthorizationRuleOutputsSchema.Type;

export const AWSClientVpnAuthorizationRuleOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSClientVpnAuthorizationRuleRequest =
  typeof AWSClientVpnAuthorizationRuleRequestSchema.Type;

export const AWSClientVpnAuthorizationRuleRequestSchema =
  ResourceInputProperties;

/**
 * The AWSClientVpnAuthorizationRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClientVpnAuthorizationRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("clientvpnauthorizationrule"),
});

/**
 * The AWSClientVpnAuthorizationRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClientVpnAuthorizationRuleResource<
  Props = AWSClientVpnAuthorizationRuleProps,
> extends ResourceDeclaration<
  typeof AWSClientVpnAuthorizationRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSClientVpnAuthorizationRuleOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSClientVpnAuthorizationRuleOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSClientVpnAuthorizationRuleOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSClientVpnAuthorizationRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClientVpnAuthorizationRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSClientVpnAuthorizationRuleResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClientVpnAuthorizationRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClientVpnAuthorizationRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClientVpnAuthorizationRuleResource(fields);
}

/**
 * The AWSClientVpnAuthorizationRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSClientVpnAuthorizationRule = Effect.fn(
  "AWSClientVpnAuthorizationRule",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSClientVpnAuthorizationRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSClientVpnAuthorizationRulePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSClientVpnAuthorizationRuleResourceTypeSchema,
    {
      propsSchema: AWSClientVpnAuthorizationRulePropsSchema,
      requestSchema: AWSClientVpnAuthorizationRuleRequestSchema,
      outputsSchema: AWSClientVpnAuthorizationRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSClientVpnAuthorizationRuleResource =
    createAWSClientVpnAuthorizationRuleDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

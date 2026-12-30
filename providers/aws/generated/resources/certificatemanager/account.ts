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

const ExpiryEventsConfiguration = Schema.Struct({
  DaysBeforeExpiry: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(45),
    ),
  ),
}).annotate({ identifier: "ExpiryEventsConfiguration" });

const ResourceInputProperties = Schema.Struct({
  ExpiryEventsConfiguration: ExpiryEventsConfiguration,
});

const AccountId = Schema.String.annotate({ identifier: "AccountId" });

export type AWSAccountProps = typeof AWSAccountPropsSchema.Type;

export const AWSAccountResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "certificatemanager",
  resource: "account",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/AccountId"],
});

export const AWSAccountPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccountResourceSchema,
);

export type AWSAccountOutputs = typeof AWSAccountOutputsSchema.Type;

export const AWSAccountOutputsSchema = Schema.Struct({
  AccountId: Schema.optionalKey(AccountId),
});

export type AWSAccountRequest = typeof AWSAccountRequestSchema.Type;

export const AWSAccountRequestSchema = ResourceInputProperties;

/**
 * The AWSAccountResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccountResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("certificatemanager"),
  resource: Schema.tag("account"),
});

/**
 * The AWSAccountResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccountResource<
  Props = AWSAccountProps,
> extends ResourceDeclaration<typeof AWSAccountResourceTypeSchema.Type, Props> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(AWSAccountOutputsSchema.fields.AccountId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccountOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAccountOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccountDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccountDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccountResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccountResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccountResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccountResource(fields);
}

/**
 * The AWSAccount function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccount = Effect.fn("AWSAccount")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccountProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAccountPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccountResourceTypeSchema,
    {
      propsSchema: AWSAccountPropsSchema,
      requestSchema: AWSAccountRequestSchema,
      outputsSchema: AWSAccountOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccountResource = createAWSAccountDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

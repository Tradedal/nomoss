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
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const ResourceInputProperties = Schema.Record(Schema.String, Schema.Never);

const AccountId = Schema.String.annotate({
  description:
    "User account id, used as the primary identifier for the resource",
}).check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^\\d{12}$",
    identifier: "AccountId",
  }),
);

export type AWSLogAnomalyDetectionIntegrationProps =
  typeof AWSLogAnomalyDetectionIntegrationPropsSchema.Type;

export const AWSLogAnomalyDetectionIntegrationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "devopsguru",
    resource: "loganomalydetectionintegration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccountId"],
  });

export const AWSLogAnomalyDetectionIntegrationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSLogAnomalyDetectionIntegrationResourceSchema,
  );

export type AWSLogAnomalyDetectionIntegrationOutputs =
  typeof AWSLogAnomalyDetectionIntegrationOutputsSchema.Type;

export const AWSLogAnomalyDetectionIntegrationOutputsSchema = Schema.Struct({
  AccountId: Schema.optionalKey(AccountId),
});

export type AWSLogAnomalyDetectionIntegrationRequest =
  typeof AWSLogAnomalyDetectionIntegrationRequestSchema.Type;

export const AWSLogAnomalyDetectionIntegrationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSLogAnomalyDetectionIntegrationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLogAnomalyDetectionIntegrationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("devopsguru"),
    resource: Schema.tag("loganomalydetectionintegration"),
  });

/**
 * The AWSLogAnomalyDetectionIntegrationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLogAnomalyDetectionIntegrationResource<
  Props = AWSLogAnomalyDetectionIntegrationProps,
> extends ResourceDeclaration<
  typeof AWSLogAnomalyDetectionIntegrationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(
        AWSLogAnomalyDetectionIntegrationOutputsSchema.fields.AccountId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSLogAnomalyDetectionIntegrationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSLogAnomalyDetectionIntegrationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLogAnomalyDetectionIntegrationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLogAnomalyDetectionIntegrationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSLogAnomalyDetectionIntegrationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLogAnomalyDetectionIntegrationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLogAnomalyDetectionIntegrationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLogAnomalyDetectionIntegrationResource(fields);
}

/**
 * The AWSLogAnomalyDetectionIntegration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLogAnomalyDetectionIntegration = Effect.fn(
  "AWSLogAnomalyDetectionIntegration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLogAnomalyDetectionIntegrationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSLogAnomalyDetectionIntegrationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLogAnomalyDetectionIntegrationResourceTypeSchema,
    {
      propsSchema: AWSLogAnomalyDetectionIntegrationPropsSchema,
      requestSchema: AWSLogAnomalyDetectionIntegrationRequestSchema,
      outputsSchema: AWSLogAnomalyDetectionIntegrationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLogAnomalyDetectionIntegrationResource =
    createAWSLogAnomalyDetectionIntegrationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

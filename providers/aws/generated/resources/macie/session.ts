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
  Status: Schema.optionalKey(
    Schema.Literals(["ENABLED", "PAUSED"]).annotate({
      description:
        "A enumeration value that specifies the status of the Macie Session.",
    }),
  ),
  FindingPublishingFrequency: Schema.optionalKey(
    Schema.Literals(["FIFTEEN_MINUTES", "ONE_HOUR", "SIX_HOURS"]).annotate({
      description:
        "A enumeration value that specifies how frequently finding updates are published.",
    }),
  ),
});

export type AWSSessionProps = typeof AWSSessionPropsSchema.Type;

export const AWSSessionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "macie",
  resource: "session",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/AwsAccountId"],
});

export const AWSSessionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSessionResourceSchema,
);

export type AWSSessionOutputs = typeof AWSSessionOutputsSchema.Type;

export const AWSSessionOutputsSchema = Schema.Struct({
  AwsAccountId: Schema.optionalKey(
    Schema.String.annotate({ description: "AWS account ID of customer" }),
  ),
  ServiceRole: Schema.optionalKey(
    Schema.String.annotate({ description: "Service role used by Macie" }),
  ),
  AutomatedDiscoveryStatus: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "The status of automated sensitive data discovery for the Macie session.",
    }),
  ),
});

export type AWSSessionRequest = typeof AWSSessionRequestSchema.Type;

export const AWSSessionRequestSchema = ResourceInputProperties;

/**
 * The AWSSessionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSessionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("macie"),
  resource: Schema.tag("session"),
});

/**
 * The AWSSessionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSessionResource<
  Props = AWSSessionProps,
> extends ResourceDeclaration<typeof AWSSessionResourceTypeSchema.Type, Props> {
  /**
   * The AwsAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsAccountId() {
    return this.readOutput(
      "AwsAccountId",
      Schema.requiredKey(AWSSessionOutputsSchema.fields.AwsAccountId),
    );
  }
  /**
   * The ServiceRole getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceRole() {
    return this.readOutput(
      "ServiceRole",
      Schema.requiredKey(AWSSessionOutputsSchema.fields.ServiceRole),
    );
  }
  /**
   * The AutomatedDiscoveryStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AutomatedDiscoveryStatus() {
    return this.readOutput(
      "AutomatedDiscoveryStatus",
      Schema.requiredKey(
        AWSSessionOutputsSchema.fields.AutomatedDiscoveryStatus,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSessionOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSSessionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSessionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSessionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSessionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSessionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSessionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSessionResource(fields);
}

/**
 * The AWSSession function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSession = Effect.fn("AWSSession")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSessionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSessionPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSessionResourceTypeSchema,
    {
      propsSchema: AWSSessionPropsSchema,
      requestSchema: AWSSessionRequestSchema,
      outputsSchema: AWSSessionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSessionResource = createAWSSessionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

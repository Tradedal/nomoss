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
  LogBucketList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(3),
        Schema.isMaxCodePoints(63),
      ),
    )
      .annotate({
        description:
          "Authorizes the Shield Response Team (SRT) to access the specified Amazon S3 bucket containing log data such as Application Load Balancer access logs, CloudFront logs, or logs from third party sources. You can associate up to 10 Amazon S3 buckets with your subscription.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(10)),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "Authorizes the Shield Response Team (SRT) using the specified role, to access your AWS account to assist with DDoS attack mitigation during potential attacks. This enables the SRT to inspect your AWS WAF configuration and create or update AWS WAF rules and web ACLs.",
  }).check(Schema.isMaxCodePoints(2048)),
});

export type AWSDRTAccessProps = typeof AWSDRTAccessPropsSchema.Type;

export const AWSDRTAccessResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "shield",
  resource: "drtaccess",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/AccountId"],
});

export const AWSDRTAccessPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDRTAccessResourceSchema,
);

export type AWSDRTAccessOutputs = typeof AWSDRTAccessOutputsSchema.Type;

export const AWSDRTAccessOutputsSchema = Schema.Struct({
  AccountId: Schema.optionalKey(Schema.String),
});

export type AWSDRTAccessRequest = typeof AWSDRTAccessRequestSchema.Type;

export const AWSDRTAccessRequestSchema = ResourceInputProperties;

/**
 * The AWSDRTAccessResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDRTAccessResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("shield"),
  resource: Schema.tag("drtaccess"),
});

/**
 * The AWSDRTAccessResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDRTAccessResource<
  Props = AWSDRTAccessProps,
> extends ResourceDeclaration<
  typeof AWSDRTAccessResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(AWSDRTAccessOutputsSchema.fields.AccountId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDRTAccessOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDRTAccessOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDRTAccessDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDRTAccessDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDRTAccessResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDRTAccessResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDRTAccessResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDRTAccessResource(fields);
}

/**
 * The AWSDRTAccess function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDRTAccess = Effect.fn("AWSDRTAccess")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDRTAccessProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDRTAccessPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDRTAccessResourceTypeSchema,
    {
      propsSchema: AWSDRTAccessPropsSchema,
      requestSchema: AWSDRTAccessRequestSchema,
      outputsSchema: AWSDRTAccessOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDRTAccessResource = createAWSDRTAccessDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

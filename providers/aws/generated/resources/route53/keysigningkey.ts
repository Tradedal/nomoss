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
  new globalThis.RegExp("^[A-Z0-9]{1,32}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_]{3,128}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  HostedZoneId: Schema.String.annotate({
    description: "The unique string (ID) used to identify a hosted zone.",
  }).check(resourcePattern_1),
  Status: Schema.Literals(["ACTIVE", "INACTIVE"]).annotate({
    description:
      "A string specifying the initial status of the key signing key (KSK). You can set the value to ACTIVE or INACTIVE.",
  }),
  Name: Schema.String.annotate({
    description:
      "An alphanumeric string used to identify a key signing key (KSK). Name must be unique for each key signing key in the same hosted zone.",
  }).check(resourcePattern_2),
  KeyManagementServiceArn: Schema.String.annotate({
    description:
      "The Amazon resource name (ARN) for a customer managed key (CMK) in AWS Key Management Service (KMS). The KeyManagementServiceArn must be unique for each key signing key (KSK) in a single hosted zone.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
});

export type AWSKeySigningKeyProps = typeof AWSKeySigningKeyPropsSchema.Type;

export const AWSKeySigningKeyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53",
    resource: "keysigningkey",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["HostedZoneId"], ["Name"], ["KeyManagementServiceArn"]],
    },
    primaryIdentifier: ["/properties/HostedZoneId", "/properties/Name"],
  });

export const AWSKeySigningKeyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSKeySigningKeyResourceSchema,
);

export type AWSKeySigningKeyOutputs = typeof AWSKeySigningKeyOutputsSchema.Type;

export const AWSKeySigningKeyOutputsSchema = Schema.Struct({
  HostedZoneId: Schema.String.annotate({
    description: "The unique string (ID) used to identify a hosted zone.",
  }).check(resourcePattern_1),
  Name: Schema.String.annotate({
    description:
      "An alphanumeric string used to identify a key signing key (KSK). Name must be unique for each key signing key in the same hosted zone.",
  }).check(resourcePattern_2),
});

export type AWSKeySigningKeyRequest = typeof AWSKeySigningKeyRequestSchema.Type;

export const AWSKeySigningKeyRequestSchema = ResourceInputProperties;

/**
 * The AWSKeySigningKeyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSKeySigningKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53"),
  resource: Schema.tag("keysigningkey"),
});

/**
 * The AWSKeySigningKeyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSKeySigningKeyResource<
  Props = AWSKeySigningKeyProps,
> extends ResourceDeclaration<
  typeof AWSKeySigningKeyResourceTypeSchema.Type,
  Props
> {
  /**
   * The HostedZoneId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HostedZoneId() {
    return this.readOutput(
      "HostedZoneId",
      AWSKeySigningKeyOutputsSchema.fields.HostedZoneId,
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSKeySigningKeyOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSKeySigningKeyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSKeySigningKeyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSKeySigningKeyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSKeySigningKeyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSKeySigningKeyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSKeySigningKeyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSKeySigningKeyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSKeySigningKeyResource(fields);
}

/**
 * The AWSKeySigningKey function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSKeySigningKey = Effect.fn("AWSKeySigningKey")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSKeySigningKeyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSKeySigningKeyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSKeySigningKeyResourceTypeSchema,
      {
        propsSchema: AWSKeySigningKeyPropsSchema,
        requestSchema: AWSKeySigningKeyRequestSchema,
        outputsSchema: AWSKeySigningKeyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSKeySigningKeyResource =
      createAWSKeySigningKeyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

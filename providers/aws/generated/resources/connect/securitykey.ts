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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[-a-z0-9]*$", "u"),
);

const Key = Schema.String.annotate({
  description: "A valid security key in PEM format.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "Key",
  }),
);

const InstanceId = Schema.String.annotate({
  description: "Amazon Connect instance identifier",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    identifier: "InstanceId",
  }),
);

const AssociationId = Schema.String.annotate({
  description:
    "An associationID is automatically generated when a storage config is associated with an instance",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[-a-z0-9]*$",
    identifier: "AssociationId",
  }),
);

export type AWSSecurityKeyProps = typeof AWSSecurityKeyPropsSchema.Type;

export const AWSSecurityKeyResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "connect",
    resource: "securitykey",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceId"], ["Key"]],
    },
    primaryIdentifier: ["/properties/InstanceId", "/properties/AssociationId"],
  },
);

export const AWSSecurityKeyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Key: Key,
    InstanceId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("connect"),
            resource: Schema.Literal("instance"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      InstanceId,
    ]),
  }),
  AWSSecurityKeyResourceSchema,
);

export type AWSSecurityKeyOutputs = typeof AWSSecurityKeyOutputsSchema.Type;

export const AWSSecurityKeyOutputsSchema = Schema.Struct({
  AssociationId: Schema.optionalKey(AssociationId),
  InstanceId: InstanceId,
});

export type AWSSecurityKeyRequest = typeof AWSSecurityKeyRequestSchema.Type;

export const AWSSecurityKeyRequestSchema = Schema.Struct({
  Key: Key,
  InstanceId: InstanceId,
});

/**
 * The AWSSecurityKeyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecurityKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("securitykey"),
});

/**
 * The AWSSecurityKeyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecurityKeyResource<
  Props = AWSSecurityKeyProps,
> extends ResourceDeclaration<
  typeof AWSSecurityKeyResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationId() {
    return this.readOutput(
      "AssociationId",
      Schema.requiredKey(AWSSecurityKeyOutputsSchema.fields.AssociationId),
    );
  }
  /**
   * The InstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceId() {
    return this.readOutput(
      "InstanceId",
      AWSSecurityKeyOutputsSchema.fields.InstanceId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSecurityKeyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSecurityKeyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSecurityKeyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecurityKeyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSecurityKeyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityKeyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecurityKeyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecurityKeyResource(fields);
}

/**
 * The AWSSecurityKey function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecurityKey = Effect.fn("AWSSecurityKey")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSecurityKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSecurityKeyPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSecurityKeyResourceTypeSchema,
    {
      propsSchema: AWSSecurityKeyPropsSchema,
      requestSchema: AWSSecurityKeyRequestSchema,
      outputsSchema: AWSSecurityKeyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSecurityKeyResource = createAWSSecurityKeyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

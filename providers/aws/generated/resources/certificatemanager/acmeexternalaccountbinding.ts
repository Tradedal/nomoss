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

const Expiration = Schema.Struct({
  Value: Schema.Number.annotate({ description: "The expiration value." }).check(
    Schema.isInt(),
  ),
  Type: Schema.String.annotate({
    description: "The time unit for the expiration value.",
  }),
}).annotate({
  description: "The expiration configuration for the external account binding.",
  identifier: "Expiration",
});

const ResourceInputProperties = Schema.Struct({
  AcmeEndpointArn: Schema.String.annotate({
    description:
      "The ARN of the ACME endpoint this binding is associated with.",
  }),
  RoleArn: Schema.String.annotate({
    description: "The IAM role ARN for cross-account access.",
  }),
  Expiration: Schema.optionalKey(Expiration),
  Tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Key: Schema.String.annotate({
          description: "The key name of the tag.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
        Value: Schema.String.annotate({
          description: "The value for the tag.",
        }).check(Schema.isMaxCodePoints(256)),
      }),
    )
      .annotate({
        description: "Tags associated with the external account binding.",
      })
      .check(Schema.isMaxLength(50)),
  ),
});

export type AWSAcmeExternalAccountBindingProps =
  typeof AWSAcmeExternalAccountBindingPropsSchema.Type;

export const AWSAcmeExternalAccountBindingResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "certificatemanager",
    resource: "acmeexternalaccountbinding",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AcmeEndpointArn"], ["RoleArn"], ["Expiration"]],
    },
    primaryIdentifier: ["/properties/AcmeExternalAccountBindingArn"],
  });

export const AWSAcmeExternalAccountBindingPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAcmeExternalAccountBindingResourceSchema,
);

export type AWSAcmeExternalAccountBindingOutputs =
  typeof AWSAcmeExternalAccountBindingOutputsSchema.Type;

export const AWSAcmeExternalAccountBindingOutputsSchema = Schema.Struct({
  AcmeExternalAccountBindingArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the external account binding.",
    }),
  ),
});

export type AWSAcmeExternalAccountBindingRequest =
  typeof AWSAcmeExternalAccountBindingRequestSchema.Type;

export const AWSAcmeExternalAccountBindingRequestSchema =
  ResourceInputProperties;

/**
 * The AWSAcmeExternalAccountBindingResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAcmeExternalAccountBindingResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("certificatemanager"),
  resource: Schema.tag("acmeexternalaccountbinding"),
});

/**
 * The AWSAcmeExternalAccountBindingResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAcmeExternalAccountBindingResource<
  Props = AWSAcmeExternalAccountBindingProps,
> extends ResourceDeclaration<
  typeof AWSAcmeExternalAccountBindingResourceTypeSchema.Type,
  Props
> {
  /**
   * The AcmeExternalAccountBindingArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AcmeExternalAccountBindingArn() {
    return this.readOutput(
      "AcmeExternalAccountBindingArn",
      Schema.requiredKey(
        AWSAcmeExternalAccountBindingOutputsSchema.fields
          .AcmeExternalAccountBindingArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSAcmeExternalAccountBindingOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSAcmeExternalAccountBindingOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAcmeExternalAccountBindingDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAcmeExternalAccountBindingDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSAcmeExternalAccountBindingResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAcmeExternalAccountBindingResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAcmeExternalAccountBindingResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAcmeExternalAccountBindingResource(fields);
}

/**
 * The AWSAcmeExternalAccountBinding function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAcmeExternalAccountBinding = Effect.fn(
  "AWSAcmeExternalAccountBinding",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAcmeExternalAccountBindingProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSAcmeExternalAccountBindingPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAcmeExternalAccountBindingResourceTypeSchema,
    {
      propsSchema: AWSAcmeExternalAccountBindingPropsSchema,
      requestSchema: AWSAcmeExternalAccountBindingRequestSchema,
      outputsSchema: AWSAcmeExternalAccountBindingOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAcmeExternalAccountBindingResource =
    createAWSAcmeExternalAccountBindingDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

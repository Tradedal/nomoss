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

const Tags = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key-value string map. The valid character set is [a-zA-Z1-9 +-=._:/-]. The tag key can be up to 128 characters and must not start with aws:.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The tag value can be up to 256 characters.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "Metadata to assign to the application. Tags help organize and categorize your AWS AppConfig resources. Each tag consists of a key and an optional value, both of which you define.",
  identifier: "Tags",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the application.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tags)
      .annotate({
        description:
          "Metadata to assign to the application. Tags help organize and categorize your AWS AppConfig resources. Each tag consists of a key and an optional value, both of which you define.",
      })
      .check(Schema.isUnique()),
  ),
  Name: Schema.String.annotate({ description: "A name for the application." }),
});

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "appconfig",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ApplicationId"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  ApplicationId: Schema.optionalKey(
    Schema.String.annotate({ description: "The application Id" }),
  ),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = ResourceInputProperties;

/**
 * The AWSApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appconfig"),
  resource: Schema.tag("application"),
});

/**
 * The AWSApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationResource<
  Props = AWSApplicationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApplicationId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationResource(fields);
}

/**
 * The AWSApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplication = Effect.fn("AWSApplication")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApplicationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationResourceTypeSchema,
    {
      propsSchema: AWSApplicationPropsSchema,
      requestSchema: AWSApplicationRequestSchema,
      outputsSchema: AWSApplicationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationResource = createAWSApplicationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

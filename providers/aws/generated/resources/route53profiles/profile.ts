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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the profile.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to this resource.",
    }),
  ),
});

export type AWSProfileProps = typeof AWSProfilePropsSchema.Type;

export const AWSProfileResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "route53profiles",
  resource: "profile",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProfileResourceSchema,
);

export type AWSProfileOutputs = typeof AWSProfileOutputsSchema.Type;

export const AWSProfileOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the resolver profile.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the profile." }),
  ),
  ClientToken: Schema.optionalKey(
    Schema.String.annotate({
      description: "The id of the creator request",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  ShareStatus: Schema.optionalKey(
    Schema.Literals(["NOT_SHARED", "SHARED_WITH_ME", "SHARED_BY_ME"]).annotate({
      description: "The sharing status of the profile.",
    }),
  ),
});

export type AWSProfileRequest = typeof AWSProfileRequestSchema.Type;

export const AWSProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53profiles"),
  resource: Schema.tag("profile"),
});

/**
 * The AWSProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProfileResource<
  Props = AWSProfileProps,
> extends ResourceDeclaration<typeof AWSProfileResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSProfileOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSProfileOutputsSchema.fields.Id),
    );
  }
  /**
   * The ClientToken getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClientToken() {
    return this.readOutput(
      "ClientToken",
      Schema.requiredKey(AWSProfileOutputsSchema.fields.ClientToken),
    );
  }
  /**
   * The ShareStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ShareStatus() {
    return this.readOutput(
      "ShareStatus",
      Schema.requiredKey(AWSProfileOutputsSchema.fields.ShareStatus),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProfileOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProfileResource(fields);
}

/**
 * The AWSProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProfile = Effect.fn("AWSProfile")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProfileProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSProfilePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProfileResourceTypeSchema,
    {
      propsSchema: AWSProfilePropsSchema,
      requestSchema: AWSProfileRequestSchema,
      outputsSchema: AWSProfileOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProfileResource = createAWSProfileDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

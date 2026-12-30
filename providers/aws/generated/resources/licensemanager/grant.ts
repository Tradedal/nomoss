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

const Arn = Schema.String.check(
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "Arn",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of the tag." }),
  Value: Schema.String.annotate({ description: "The value for the tag." }),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  GrantName: Schema.optionalKey(
    Schema.String.annotate({ description: "Name for the created Grant." }),
  ),
  LicenseArn: Schema.optionalKey(Arn),
  HomeRegion: Schema.optionalKey(
    Schema.String.annotate({
      description: "Home region for the created grant.",
    }),
  ),
  AllowedOperations: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  Principals: Schema.optionalKey(Schema.Array(Arn).check(Schema.isUnique())),
  Status: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({ description: "A list of tags to attach." }),
  ),
});

export type AWSGrantProps = typeof AWSGrantPropsSchema.Type;

export const AWSGrantResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "licensemanager",
  resource: "grant",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/GrantArn"],
});

export const AWSGrantPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGrantResourceSchema,
);

export type AWSGrantOutputs = typeof AWSGrantOutputsSchema.Type;

export const AWSGrantOutputsSchema = Schema.Struct({
  GrantArn: Schema.optionalKey(Arn),
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: "The version of the grant." }),
  ),
});

export type AWSGrantRequest = typeof AWSGrantRequestSchema.Type;

export const AWSGrantRequestSchema = ResourceInputProperties;

/**
 * The AWSGrantResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGrantResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("licensemanager"),
  resource: Schema.tag("grant"),
});

/**
 * The AWSGrantResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGrantResource<
  Props = AWSGrantProps,
> extends ResourceDeclaration<typeof AWSGrantResourceTypeSchema.Type, Props> {
  /**
   * The GrantArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GrantArn() {
    return this.readOutput(
      "GrantArn",
      Schema.requiredKey(AWSGrantOutputsSchema.fields.GrantArn),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSGrantOutputsSchema.fields.Version),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGrantOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSGrantOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGrantDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGrantDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSGrantResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGrantResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGrantResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGrantResource(fields);
}

/**
 * The AWSGrant function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGrant = Effect.fn("AWSGrant")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGrantProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGrantPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSGrantResourceTypeSchema, {
    propsSchema: AWSGrantPropsSchema,
    requestSchema: AWSGrantRequestSchema,
    outputsSchema: AWSGrantOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSGrantResource = createAWSGrantDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

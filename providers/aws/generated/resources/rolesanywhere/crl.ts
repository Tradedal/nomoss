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
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:rolesanywhere(:.*){2}(:trust-anchor.*)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-f0-9]{8}-([a-z0-9]{4}-){3}[a-z0-9]{12}", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  CrlData: Schema.String,
  Enabled: Schema.optionalKey(Schema.Boolean),
  Name: Schema.String,
  TrustAnchorArn: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSCRLProps = typeof AWSCRLPropsSchema.Type;

export const AWSCRLResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "rolesanywhere",
  resource: "crl",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/CrlId"],
});

export const AWSCRLPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCRLResourceSchema,
);

export type AWSCRLOutputs = typeof AWSCRLOutputsSchema.Type;

export const AWSCRLOutputsSchema = Schema.Struct({
  CrlId: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
});

export type AWSCRLRequest = typeof AWSCRLRequestSchema.Type;

export const AWSCRLRequestSchema = ResourceInputProperties;

/**
 * The AWSCRLResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCRLResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rolesanywhere"),
  resource: Schema.tag("crl"),
});

/**
 * The AWSCRLResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCRLResource<Props = AWSCRLProps> extends ResourceDeclaration<
  typeof AWSCRLResourceTypeSchema.Type,
  Props
> {
  /**
   * The CrlId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CrlId() {
    return this.readOutput(
      "CrlId",
      Schema.requiredKey(AWSCRLOutputsSchema.fields.CrlId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCRLOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSCRLOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCRLDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCRLDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSCRLResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCRLResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCRLResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCRLResource(fields);
}

/**
 * The AWSCRL function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCRL = Effect.fn("AWSCRL")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCRLProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCRLPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSCRLResourceTypeSchema, {
    propsSchema: AWSCRLPropsSchema,
    requestSchema: AWSCRLRequestSchema,
    outputsSchema: AWSCRLOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSCRLResource = createAWSCRLDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

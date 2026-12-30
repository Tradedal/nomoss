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
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:[a-zA-Z]+(\\/[a-fA-F0-9\\-]{36})+$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  CertificateList: Schema.Array(Schema.String),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSTrustStoreProps = typeof AWSTrustStorePropsSchema.Type;

export const AWSTrustStoreResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "workspacesweb",
  resource: "truststore",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/TrustStoreArn"],
});

export const AWSTrustStorePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTrustStoreResourceSchema,
);

export type AWSTrustStoreOutputs = typeof AWSTrustStoreOutputsSchema.Type;

export const AWSTrustStoreOutputsSchema = Schema.Struct({
  AssociatedPortalArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    ),
  ),
  TrustStoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
});

export type AWSTrustStoreRequest = typeof AWSTrustStoreRequestSchema.Type;

export const AWSTrustStoreRequestSchema = ResourceInputProperties;

/**
 * The AWSTrustStoreResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrustStoreResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspacesweb"),
  resource: Schema.tag("truststore"),
});

/**
 * The AWSTrustStoreResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrustStoreResource<
  Props = AWSTrustStoreProps,
> extends ResourceDeclaration<
  typeof AWSTrustStoreResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociatedPortalArns getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociatedPortalArns() {
    return this.readOutput(
      "AssociatedPortalArns",
      Schema.requiredKey(
        AWSTrustStoreOutputsSchema.fields.AssociatedPortalArns,
      ),
    );
  }
  /**
   * The TrustStoreArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrustStoreArn() {
    return this.readOutput(
      "TrustStoreArn",
      Schema.requiredKey(AWSTrustStoreOutputsSchema.fields.TrustStoreArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTrustStoreOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTrustStoreOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTrustStoreDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrustStoreDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTrustStoreResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrustStoreResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrustStoreResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrustStoreResource(fields);
}

/**
 * The AWSTrustStore function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrustStore = Effect.fn("AWSTrustStore")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTrustStoreProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTrustStorePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTrustStoreResourceTypeSchema,
    {
      propsSchema: AWSTrustStorePropsSchema,
      requestSchema: AWSTrustStoreRequestSchema,
      outputsSchema: AWSTrustStoreOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTrustStoreResource = createAWSTrustStoreDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

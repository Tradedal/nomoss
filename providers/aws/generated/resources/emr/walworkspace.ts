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
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  WALWorkspaceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the emrwal container",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_1,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSWALWorkspaceProps = typeof AWSWALWorkspacePropsSchema.Type;

export const AWSWALWorkspaceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "emr",
    resource: "walworkspace",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["WALWorkspaceName"]],
    },
    primaryIdentifier: ["/properties/WALWorkspaceName"],
  });

export const AWSWALWorkspacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWALWorkspaceResourceSchema,
);

export type AWSWALWorkspaceOutputs = typeof AWSWALWorkspaceOutputsSchema.Type;

export const AWSWALWorkspaceOutputsSchema = Schema.Struct({
  WALWorkspaceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the emrwal container",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_1,
    ),
  ),
});

export type AWSWALWorkspaceRequest = typeof AWSWALWorkspaceRequestSchema.Type;

export const AWSWALWorkspaceRequestSchema = ResourceInputProperties;

/**
 * The AWSWALWorkspaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWALWorkspaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("emr"),
  resource: Schema.tag("walworkspace"),
});

/**
 * The AWSWALWorkspaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWALWorkspaceResource<
  Props = AWSWALWorkspaceProps,
> extends ResourceDeclaration<
  typeof AWSWALWorkspaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The WALWorkspaceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WALWorkspaceName() {
    return this.readOutput(
      "WALWorkspaceName",
      Schema.requiredKey(AWSWALWorkspaceOutputsSchema.fields.WALWorkspaceName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWALWorkspaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWALWorkspaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWALWorkspaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWALWorkspaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWALWorkspaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWALWorkspaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWALWorkspaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWALWorkspaceResource(fields);
}

/**
 * The AWSWALWorkspace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWALWorkspace = Effect.fn("AWSWALWorkspace")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWALWorkspaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWALWorkspacePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWALWorkspaceResourceTypeSchema,
    {
      propsSchema: AWSWALWorkspacePropsSchema,
      requestSchema: AWSWALWorkspaceRequestSchema,
      outputsSchema: AWSWALWorkspaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWALWorkspaceResource = createAWSWALWorkspaceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

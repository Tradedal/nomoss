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
  new globalThis.RegExp("^[^\\p{C}]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_.]+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_2),
  ),
  PackageName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSSoftwarePackageProps = typeof AWSSoftwarePackagePropsSchema.Type;

export const AWSSoftwarePackageResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "softwarepackage",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PackageName"]],
    },
    primaryIdentifier: ["/properties/PackageName"],
  });

export const AWSSoftwarePackagePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSoftwarePackageResourceSchema,
);

export type AWSSoftwarePackageOutputs =
  typeof AWSSoftwarePackageOutputsSchema.Type;

export const AWSSoftwarePackageOutputsSchema = Schema.Struct({
  PackageArn: Schema.optionalKey(Schema.String),
  PackageName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
});

export type AWSSoftwarePackageRequest =
  typeof AWSSoftwarePackageRequestSchema.Type;

export const AWSSoftwarePackageRequestSchema = ResourceInputProperties;

/**
 * The AWSSoftwarePackageResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSoftwarePackageResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("softwarepackage"),
});

/**
 * The AWSSoftwarePackageResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSoftwarePackageResource<
  Props = AWSSoftwarePackageProps,
> extends ResourceDeclaration<
  typeof AWSSoftwarePackageResourceTypeSchema.Type,
  Props
> {
  /**
   * The PackageArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PackageArn() {
    return this.readOutput(
      "PackageArn",
      Schema.requiredKey(AWSSoftwarePackageOutputsSchema.fields.PackageArn),
    );
  }
  /**
   * The PackageName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PackageName() {
    return this.readOutput(
      "PackageName",
      Schema.requiredKey(AWSSoftwarePackageOutputsSchema.fields.PackageName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSoftwarePackageOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSoftwarePackageOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSoftwarePackageDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSoftwarePackageDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSoftwarePackageResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSoftwarePackageResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSoftwarePackageResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSoftwarePackageResource(fields);
}

/**
 * The AWSSoftwarePackage function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSoftwarePackage = Effect.fn("AWSSoftwarePackage")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSoftwarePackageProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSoftwarePackagePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSoftwarePackageResourceTypeSchema,
      {
        propsSchema: AWSSoftwarePackagePropsSchema,
        requestSchema: AWSSoftwarePackageRequestSchema,
        outputsSchema: AWSSoftwarePackageOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSoftwarePackageResource =
      createAWSSoftwarePackageDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

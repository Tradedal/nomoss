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
  new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\-_\\/]+$", "u"),
);

const NodePackageName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
    identifier: "NodePackageName",
  }),
);

const StorageLocation = Schema.Struct({
  Bucket: Schema.optionalKey(
    Schema.String.annotate({ description: "The location's bucket." }),
  ),
  RepoPrefixLocation: Schema.optionalKey(
    Schema.String.annotate({ description: "The location's repo prefix." }),
  ),
  GeneratedPrefixLocation: Schema.optionalKey(
    Schema.String.annotate({ description: "The location's generated prefix." }),
  ),
  BinaryPrefixLocation: Schema.optionalKey(
    Schema.String.annotate({ description: "The location's binary prefix." }),
  ),
  ManifestPrefixLocation: Schema.optionalKey(
    Schema.String.annotate({ description: "The location's manifest prefix." }),
  ),
}).annotate({
  description: "A storage location.",
  identifier: "StorageLocation",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({ description: "" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
}).annotate({ description: "", identifier: "Tag" });

const TagList = Schema.Array(Tag).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "TagList",
  }),
);

const ResourceInputProperties = Schema.Struct({
  PackageName: NodePackageName,
  StorageLocation: Schema.optionalKey(StorageLocation),
  Tags: Schema.optionalKey(TagList),
});

const NodePackageId = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\/]+$",
    identifier: "NodePackageId",
  }),
);

const NodePackageArn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "NodePackageArn",
  }),
);

const Timestamp = Schema.Number.check(
  Schema.isInt().annotate({ expected: "an integer", identifier: "Timestamp" }),
);

export type AWSPackageProps = typeof AWSPackagePropsSchema.Type;

export const AWSPackageResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "panorama",
  resource: "package",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PackageName"]],
  },
  primaryIdentifier: ["/properties/PackageId"],
});

export const AWSPackagePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPackageResourceSchema,
);

export type AWSPackageOutputs = typeof AWSPackageOutputsSchema.Type;

export const AWSPackageOutputsSchema = Schema.Struct({
  PackageId: Schema.optionalKey(NodePackageId),
  Arn: Schema.optionalKey(NodePackageArn),
  CreatedTime: Schema.optionalKey(Timestamp),
});

export type AWSPackageRequest = typeof AWSPackageRequestSchema.Type;

export const AWSPackageRequestSchema = ResourceInputProperties;

/**
 * The AWSPackageResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPackageResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("panorama"),
  resource: Schema.tag("package"),
});

/**
 * The AWSPackageResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPackageResource<
  Props = AWSPackageProps,
> extends ResourceDeclaration<typeof AWSPackageResourceTypeSchema.Type, Props> {
  /**
   * The PackageId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PackageId() {
    return this.readOutput(
      "PackageId",
      Schema.requiredKey(AWSPackageOutputsSchema.fields.PackageId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPackageOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSPackageOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPackageOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPackageOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPackageDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPackageDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPackageResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPackageResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPackageResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPackageResource(fields);
}

/**
 * The AWSPackage function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPackage = Effect.fn("AWSPackage")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPackageProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPackagePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPackageResourceTypeSchema,
    {
      propsSchema: AWSPackagePropsSchema,
      requestSchema: AWSPackageRequestSchema,
      outputsSchema: AWSPackageOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPackageResource = createAWSPackageDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

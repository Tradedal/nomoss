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
  new globalThis.RegExp("^[0-9A-Za-z ]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^farm-[0-9a-f]{32}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^sp-[0-9a-f]{32}$", "u"),
);

const FileSystemLocationType = Schema.Literals(["SHARED", "LOCAL"]).annotate({
  identifier: "FileSystemLocationType",
});

const FileSystemLocation = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  Path: Schema.String.check(Schema.isMaxCodePoints(1024)),
  Type: FileSystemLocationType,
}).annotate({ identifier: "FileSystemLocation" });

const StorageProfileOperatingSystemFamily = Schema.Literals([
  "WINDOWS",
  "LINUX",
  "MACOS",
]).annotate({ identifier: "StorageProfileOperatingSystemFamily" });

const ResourceInputProperties = Schema.Struct({
  DisplayName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
  ),
  FarmId: Schema.String.check(resourcePattern_2),
  FileSystemLocations: Schema.optionalKey(
    Schema.Array(FileSystemLocation).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(20),
    ),
  ),
  OsFamily: StorageProfileOperatingSystemFamily,
});

export type AWSStorageProfileProps = typeof AWSStorageProfilePropsSchema.Type;

export const AWSStorageProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "deadline",
    resource: "storageprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FarmId"]],
    },
    primaryIdentifier: ["/properties/FarmId", "/properties/StorageProfileId"],
  });

export const AWSStorageProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStorageProfileResourceSchema,
);

export type AWSStorageProfileOutputs =
  typeof AWSStorageProfileOutputsSchema.Type;

export const AWSStorageProfileOutputsSchema = Schema.Struct({
  StorageProfileId: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  FarmId: Schema.String.check(resourcePattern_2),
});

export type AWSStorageProfileRequest =
  typeof AWSStorageProfileRequestSchema.Type;

export const AWSStorageProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSStorageProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStorageProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("deadline"),
  resource: Schema.tag("storageprofile"),
});

/**
 * The AWSStorageProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStorageProfileResource<
  Props = AWSStorageProfileProps,
> extends ResourceDeclaration<
  typeof AWSStorageProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The StorageProfileId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StorageProfileId() {
    return this.readOutput(
      "StorageProfileId",
      Schema.requiredKey(
        AWSStorageProfileOutputsSchema.fields.StorageProfileId,
      ),
    );
  }
  /**
   * The FarmId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FarmId() {
    return this.readOutput(
      "FarmId",
      AWSStorageProfileOutputsSchema.fields.FarmId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStorageProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSStorageProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStorageProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStorageProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStorageProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStorageProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStorageProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStorageProfileResource(fields);
}

/**
 * The AWSStorageProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStorageProfile = Effect.fn("AWSStorageProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStorageProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSStorageProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStorageProfileResourceTypeSchema,
      {
        propsSchema: AWSStorageProfilePropsSchema,
        requestSchema: AWSStorageProfileRequestSchema,
        outputsSchema: AWSStorageProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStorageProfileResource =
      createAWSStorageProfileDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

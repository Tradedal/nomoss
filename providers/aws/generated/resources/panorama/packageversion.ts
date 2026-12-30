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
  new globalThis.RegExp("^[0-9a-z_]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\-_\\/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([0-9]+)\\.([0-9]+)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
);

const PackageOwnerAccount = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(12),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[0-9a-z_]+$",
    identifier: "PackageOwnerAccount",
  }),
);

const NodePackageId = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\/]+$",
    identifier: "NodePackageId",
  }),
);

const NodePackageVersion = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^([0-9]+)\\.([0-9]+)$",
    identifier: "NodePackageVersion",
  }),
);

const NodePackagePatchVersion = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^[a-z0-9]+$",
    identifier: "NodePackagePatchVersion",
  }),
);

const ResourceInputProperties = Schema.Struct({
  OwnerAccount: Schema.optionalKey(PackageOwnerAccount),
  PackageId: NodePackageId,
  PackageVersion: NodePackageVersion,
  PatchVersion: NodePackagePatchVersion,
  MarkLatest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether to mark the new version as the latest version.",
    }),
  ),
  UpdatedLatestPatchVersion: Schema.optionalKey(NodePackagePatchVersion),
});

const NodePackageName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
    identifier: "NodePackageName",
  }),
);

const NodePackageArn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "NodePackageArn",
  }),
);

const PackageVersionStatus = Schema.Literals([
  "REGISTER_PENDING",
  "REGISTER_COMPLETED",
  "FAILED",
  "DELETING",
]).annotate({ identifier: "PackageVersionStatus" });

const PackageVersionStatusDescription = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "PackageVersionStatusDescription",
  }),
);

const TimeStamp = Schema.Number.check(
  Schema.isInt().annotate({ expected: "an integer", identifier: "TimeStamp" }),
);

export type AWSPackageVersionProps = typeof AWSPackageVersionPropsSchema.Type;

export const AWSPackageVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "panorama",
    resource: "packageversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["OwnerAccount"],
        ["PackageId"],
        ["PackageVersion"],
        ["PatchVersion"],
      ],
    },
    primaryIdentifier: [
      "/properties/PackageId",
      "/properties/PackageVersion",
      "/properties/PatchVersion",
    ],
  });

export const AWSPackageVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPackageVersionResourceSchema,
);

export type AWSPackageVersionOutputs =
  typeof AWSPackageVersionOutputsSchema.Type;

export const AWSPackageVersionOutputsSchema = Schema.Struct({
  PackageName: Schema.optionalKey(NodePackageName),
  PackageArn: Schema.optionalKey(NodePackageArn),
  Status: Schema.optionalKey(PackageVersionStatus),
  StatusDescription: Schema.optionalKey(PackageVersionStatusDescription),
  IsLatestPatch: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  RegisteredTime: Schema.optionalKey(TimeStamp),
  PackageId: NodePackageId,
  PackageVersion: NodePackageVersion,
  PatchVersion: NodePackagePatchVersion,
});

export type AWSPackageVersionRequest =
  typeof AWSPackageVersionRequestSchema.Type;

export const AWSPackageVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSPackageVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPackageVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("panorama"),
  resource: Schema.tag("packageversion"),
});

/**
 * The AWSPackageVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPackageVersionResource<
  Props = AWSPackageVersionProps,
> extends ResourceDeclaration<
  typeof AWSPackageVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The PackageName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PackageName() {
    return this.readOutput(
      "PackageName",
      Schema.requiredKey(AWSPackageVersionOutputsSchema.fields.PackageName),
    );
  }
  /**
   * The PackageArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PackageArn() {
    return this.readOutput(
      "PackageArn",
      Schema.requiredKey(AWSPackageVersionOutputsSchema.fields.PackageArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSPackageVersionOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusDescription getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusDescription() {
    return this.readOutput(
      "StatusDescription",
      Schema.requiredKey(
        AWSPackageVersionOutputsSchema.fields.StatusDescription,
      ),
    );
  }
  /**
   * The IsLatestPatch getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsLatestPatch() {
    return this.readOutput(
      "IsLatestPatch",
      Schema.requiredKey(AWSPackageVersionOutputsSchema.fields.IsLatestPatch),
    );
  }
  /**
   * The RegisteredTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RegisteredTime() {
    return this.readOutput(
      "RegisteredTime",
      Schema.requiredKey(AWSPackageVersionOutputsSchema.fields.RegisteredTime),
    );
  }
  /**
   * The PackageId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PackageId() {
    return this.readOutput(
      "PackageId",
      AWSPackageVersionOutputsSchema.fields.PackageId,
    );
  }
  /**
   * The PackageVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PackageVersion() {
    return this.readOutput(
      "PackageVersion",
      AWSPackageVersionOutputsSchema.fields.PackageVersion,
    );
  }
  /**
   * The PatchVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PatchVersion() {
    return this.readOutput(
      "PatchVersion",
      AWSPackageVersionOutputsSchema.fields.PatchVersion,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPackageVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPackageVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPackageVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPackageVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPackageVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPackageVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPackageVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPackageVersionResource(fields);
}

/**
 * The AWSPackageVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPackageVersion = Effect.fn("AWSPackageVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPackageVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPackageVersionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPackageVersionResourceTypeSchema,
      {
        propsSchema: AWSPackageVersionPropsSchema,
        requestSchema: AWSPackageVersionRequestSchema,
        outputsSchema: AWSPackageVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPackageVersionResource =
      createAWSPackageVersionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

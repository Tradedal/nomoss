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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9:_-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[^\\p{C}]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_.]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^arn:[!-~]+$", "u"),
);

const ResourceAttributes = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1), resourcePattern_2),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMinLength(1), resourcePattern_2),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "ResourceAttributes" });

const S3Location = Schema.Struct({
  Bucket: Schema.String.annotate({ description: "The S3 bucket" }).check(
    Schema.isMinLength(1),
  ),
  Key: Schema.String.annotate({ description: "The S3 key" }).check(
    Schema.isMinLength(1),
  ),
  Version: Schema.String.annotate({ description: "The S3 version" }),
}).annotate({
  description: "The Amazon S3 location",
  identifier: "S3Location",
});

const PackageVersionArtifact = Schema.Struct({
  S3Location: S3Location,
}).annotate({
  description: "The artifact location of the package version",
  identifier: "PackageVersionArtifact",
});

const Sbom = Schema.Struct({ S3Location: S3Location }).annotate({
  description: "The sbom zip archive location of the package version",
  identifier: "Sbom",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const PackageVersionStatus = Schema.Literals([
  "DRAFT",
  "PUBLISHED",
  "DEPRECATED",
]).annotate({ identifier: "PackageVersionStatus" });

const SbomValidationStatus = Schema.Literals([
  "IN_PROGRESS",
  "FAILED",
  "SUCCEEDED",
  "",
]).annotate({
  description: "The validation status of the Sbom file",
  identifier: "SbomValidationStatus",
});

const ResourceAttributes_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMinLength(1), resourcePattern_2),
).annotate({ identifier: "ResourceAttributes_1" });

export type AWSSoftwarePackageVersionProps =
  typeof AWSSoftwarePackageVersionPropsSchema.Type;

export const AWSSoftwarePackageVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "softwarepackageversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PackageName"], ["VersionName"]],
    },
    primaryIdentifier: ["/properties/PackageName", "/properties/VersionName"],
  });

export const AWSSoftwarePackageVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Attributes: Schema.optionalKey(ResourceAttributes),
    Artifact: Schema.optionalKey(PackageVersionArtifact),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_2),
    ),
    PackageName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
    Recipe: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The inline json job document associated with a software package version",
      }),
    ),
    Sbom: Schema.optionalKey(Sbom),
    Tags: Schema.optionalKey(ResourceInputItems),
    VersionName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_4,
      ),
    ),
  }),
  AWSSoftwarePackageVersionResourceSchema,
);

export type AWSSoftwarePackageVersionOutputs =
  typeof AWSSoftwarePackageVersionOutputsSchema.Type;

export const AWSSoftwarePackageVersionOutputsSchema = Schema.Struct({
  ErrorReason: Schema.optionalKey(Schema.String),
  PackageVersionArn: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  Status: Schema.optionalKey(PackageVersionStatus),
  SbomValidationStatus: Schema.optionalKey(SbomValidationStatus),
  PackageName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
});

export type AWSSoftwarePackageVersionRequest =
  typeof AWSSoftwarePackageVersionRequestSchema.Type;

export const AWSSoftwarePackageVersionRequestSchema = Schema.Struct({
  Attributes: Schema.optionalKey(ResourceAttributes_1),
  Artifact: Schema.optionalKey(PackageVersionArtifact),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_2),
  ),
  PackageName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Recipe: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The inline json job document associated with a software package version",
    }),
  ),
  Sbom: Schema.optionalKey(Sbom),
  Tags: Schema.optionalKey(ResourceInputItems),
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
});

/**
 * The AWSSoftwarePackageVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSoftwarePackageVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("softwarepackageversion"),
});

/**
 * The AWSSoftwarePackageVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSoftwarePackageVersionResource<
  Props = AWSSoftwarePackageVersionProps,
> extends ResourceDeclaration<
  typeof AWSSoftwarePackageVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ErrorReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ErrorReason() {
    return this.readOutput(
      "ErrorReason",
      Schema.requiredKey(
        AWSSoftwarePackageVersionOutputsSchema.fields.ErrorReason,
      ),
    );
  }
  /**
   * The PackageVersionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PackageVersionArn() {
    return this.readOutput(
      "PackageVersionArn",
      Schema.requiredKey(
        AWSSoftwarePackageVersionOutputsSchema.fields.PackageVersionArn,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSSoftwarePackageVersionOutputsSchema.fields.Status),
    );
  }
  /**
   * The SbomValidationStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SbomValidationStatus() {
    return this.readOutput(
      "SbomValidationStatus",
      Schema.requiredKey(
        AWSSoftwarePackageVersionOutputsSchema.fields.SbomValidationStatus,
      ),
    );
  }
  /**
   * The PackageName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PackageName() {
    return this.readOutput(
      "PackageName",
      AWSSoftwarePackageVersionOutputsSchema.fields.PackageName,
    );
  }
  /**
   * The VersionName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VersionName() {
    return this.readOutput(
      "VersionName",
      Schema.requiredKey(
        AWSSoftwarePackageVersionOutputsSchema.fields.VersionName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSSoftwarePackageVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSoftwarePackageVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSoftwarePackageVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSoftwarePackageVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSoftwarePackageVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSoftwarePackageVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSoftwarePackageVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSoftwarePackageVersionResource(fields);
}

/**
 * The AWSSoftwarePackageVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSoftwarePackageVersion = Effect.fn("AWSSoftwarePackageVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSoftwarePackageVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSSoftwarePackageVersionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSoftwarePackageVersionResourceTypeSchema,
      {
        propsSchema: AWSSoftwarePackageVersionPropsSchema,
        requestSchema: AWSSoftwarePackageVersionRequestSchema,
        outputsSchema: AWSSoftwarePackageVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSoftwarePackageVersionResource =
      createAWSSoftwarePackageVersionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

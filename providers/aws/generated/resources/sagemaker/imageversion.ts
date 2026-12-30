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
  new globalThis.RegExp("^[A-Za-z0-9]([-.]?[A-Za-z0-9])*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("(?!^[.-])^([a-zA-Z0-9-_.]+)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z]+ ?\\d+\\.\\d+(\\.\\d+)?$", "u"),
);

const resourcePattern_5 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[\\w]+)*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:image-version\\/[a-zA-Z0-9]([-.]?[a-zA-Z0-9])*\\/[0-9]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[\\w]+)*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:image\\/[a-zA-Z0-9]([-.]?[a-zA-Z0-9])*$",
    "u",
  ),
);

const ImageName = Schema.String.annotate({
  description: "The name of the image this version belongs to.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(63),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[A-Za-z0-9]([-.]?[A-Za-z0-9])*$",
    identifier: "ImageName",
  }),
);

const BaseImage = Schema.String.annotate({
  description:
    "The registry path of the container image on which this image version is based.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp .+",
    identifier: "BaseImage",
  }),
);

const Alias = Schema.String.annotate({
  description: "The alias of the image version.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp (?!^[.-])^([a-zA-Z0-9-_.]+)$",
    identifier: "Alias",
  }),
);

const Aliases = Schema.Array(Alias).annotate({
  description: "List of aliases for the image version.",
  identifier: "Aliases",
});

const VendorGuidance = Schema.Literals([
  "NOT_PROVIDED",
  "STABLE",
  "TO_BE_ARCHIVED",
  "ARCHIVED",
]).annotate({
  description:
    "The availability of the image version specified by the maintainer.",
  identifier: "VendorGuidance",
});

const JobType = Schema.Literals([
  "TRAINING",
  "INFERENCE",
  "NOTEBOOK_KERNEL",
]).annotate({
  description: "Indicates SageMaker job type compatibility.",
  identifier: "JobType",
});

const MLFramework = Schema.String.annotate({
  description: "The machine learning framework vended in the image version.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z]+ ?\\d+\\.\\d+(\\.\\d+)?$",
    identifier: "MLFramework",
  }),
);

const ProgrammingLang = Schema.String.annotate({
  description: "The supported programming language and its version.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z]+ ?\\d+\\.\\d+(\\.\\d+)?$",
    identifier: "ProgrammingLang",
  }),
);

const Processor = Schema.Literals(["CPU", "GPU"]).annotate({
  description: "Indicates CPU or GPU compatibility.",
  identifier: "Processor",
});

const Horovod = Schema.Boolean.annotate({
  description: "Indicates Horovod compatibility.",
  identifier: "Horovod",
});

const ReleaseNotes = Schema.String.annotate({
  description: "The maintainer description of the image version.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp .*",
    identifier: "ReleaseNotes",
  }),
);

const ResourceInputProperties = Schema.Struct({
  ImageName: ImageName,
  BaseImage: BaseImage,
  Alias: Schema.optionalKey(Alias),
  Aliases: Schema.optionalKey(Aliases),
  VendorGuidance: Schema.optionalKey(VendorGuidance),
  JobType: Schema.optionalKey(JobType),
  MLFramework: Schema.optionalKey(MLFramework),
  ProgrammingLang: Schema.optionalKey(ProgrammingLang),
  Processor: Schema.optionalKey(Processor),
  Horovod: Schema.optionalKey(Horovod),
  ReleaseNotes: Schema.optionalKey(ReleaseNotes),
});

const ImageVersionArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the image version.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_6.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-[\\w]+)*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:image-version\\/[a-zA-Z0-9]([-.]?[a-zA-Z0-9])*\\/[0-9]+$",
    identifier: "ImageVersionArn",
  }),
);

const ImageArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the parent image.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_7.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-[\\w]+)*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:image\\/[a-zA-Z0-9]([-.]?[a-zA-Z0-9])*$",
    identifier: "ImageArn",
  }),
);

const Version = Schema.Number.annotate({
  description: "The version number of the image version.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "Version",
  }),
);

const ContainerImage = Schema.String.annotate({
  description:
    "The registry path of the container image that contains this image version.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp .+",
    identifier: "ContainerImage",
  }),
);

export type AWSImageVersionProps = typeof AWSImageVersionPropsSchema.Type;

export const AWSImageVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "imageversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ImageName"], ["BaseImage"]],
    },
    primaryIdentifier: ["/properties/ImageVersionArn"],
  });

export const AWSImageVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSImageVersionResourceSchema,
);

export type AWSImageVersionOutputs = typeof AWSImageVersionOutputsSchema.Type;

export const AWSImageVersionOutputsSchema = Schema.Struct({
  ImageVersionArn: Schema.optionalKey(ImageVersionArn),
  ImageArn: Schema.optionalKey(ImageArn),
  Version: Schema.optionalKey(Version),
  ContainerImage: Schema.optionalKey(ContainerImage),
});

export type AWSImageVersionRequest = typeof AWSImageVersionRequestSchema.Type;

export const AWSImageVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSImageVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSImageVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("imageversion"),
});

/**
 * The AWSImageVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSImageVersionResource<
  Props = AWSImageVersionProps,
> extends ResourceDeclaration<
  typeof AWSImageVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ImageVersionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ImageVersionArn() {
    return this.readOutput(
      "ImageVersionArn",
      Schema.requiredKey(AWSImageVersionOutputsSchema.fields.ImageVersionArn),
    );
  }
  /**
   * The ImageArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ImageArn() {
    return this.readOutput(
      "ImageArn",
      Schema.requiredKey(AWSImageVersionOutputsSchema.fields.ImageArn),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSImageVersionOutputsSchema.fields.Version),
    );
  }
  /**
   * The ContainerImage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ContainerImage() {
    return this.readOutput(
      "ContainerImage",
      Schema.requiredKey(AWSImageVersionOutputsSchema.fields.ContainerImage),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSImageVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSImageVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSImageVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSImageVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSImageVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSImageVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSImageVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSImageVersionResource(fields);
}

/**
 * The AWSImageVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSImageVersion = Effect.fn("AWSImageVersion")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSImageVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSImageVersionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSImageVersionResourceTypeSchema,
    {
      propsSchema: AWSImageVersionPropsSchema,
      requestSchema: AWSImageVersionRequestSchema,
      outputsSchema: AWSImageVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSImageVersionResource = createAWSImageVersionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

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
  new globalThis.RegExp("[a-zA-Z0-9][a-zA-Z0-9_\\-]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z0-9+\\-=\\._:\\/@]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9+\\-=\\._:\\/@]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "(^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:project\\/[a-zA-Z0-9_.\\-]{1,255}\\/[0-9]+$)",
    "u",
  ),
);

const ProjectName = Schema.String.annotate({
  description: "The name of the project",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp [a-zA-Z0-9][a-zA-Z0-9_\\-]*",
    identifier: "ProjectName",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ProjectName: ProjectName,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

const Arn = Schema.String.check(
  Schema.isMaxCodePoints(2048),
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp (^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:project\\/[a-zA-Z0-9_.\\-]{1,255}\\/[0-9]+$)",
    identifier: "Arn",
  }),
);

export type AWSProjectProps = typeof AWSProjectPropsSchema.Type;

export const AWSProjectResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "rekognition",
  resource: "project",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ProjectName"]],
  },
  primaryIdentifier: ["/properties/ProjectName"],
});

export const AWSProjectPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProjectResourceSchema,
);

export type AWSProjectOutputs = typeof AWSProjectOutputsSchema.Type;

export const AWSProjectOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  ProjectName: ProjectName,
});

export type AWSProjectRequest = typeof AWSProjectRequestSchema.Type;

export const AWSProjectRequestSchema = ResourceInputProperties;

/**
 * The AWSProjectResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProjectResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rekognition"),
  resource: Schema.tag("project"),
});

/**
 * The AWSProjectResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProjectResource<
  Props = AWSProjectProps,
> extends ResourceDeclaration<typeof AWSProjectResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ProjectName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectName() {
    return this.readOutput(
      "ProjectName",
      AWSProjectOutputsSchema.fields.ProjectName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProjectOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSProjectOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProjectDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProjectDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProjectResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProjectResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProjectResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProjectResource(fields);
}

/**
 * The AWSProject function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProject = Effect.fn("AWSProject")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProjectProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSProjectPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProjectResourceTypeSchema,
    {
      propsSchema: AWSProjectPropsSchema,
      requestSchema: AWSProjectRequestSchema,
      outputsSchema: AWSProjectOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProjectResource = createAWSProjectDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

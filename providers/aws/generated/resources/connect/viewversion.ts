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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/view\\/[-:a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^([\\p{L}\\p{N}_.:\\/=+\\-@,()']+[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@,()']*)$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]{64}$", "u"),
);

export type AWSViewVersionProps = typeof AWSViewVersionPropsSchema.Type;

export const AWSViewVersionResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "connect",
    resource: "viewversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ViewArn"], ["ViewContentSha256"]],
    },
    primaryIdentifier: ["/properties/ViewVersionArn"],
  },
);

export const AWSViewVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ViewArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("connect"),
            resource: Schema.Literal("view"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ViewArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the view for which a version is being created.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_1,
      ),
    ]),
    VersionDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description for the view version.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(4096),
        resourcePattern_2,
      ),
    ),
    ViewContentSha256: Schema.optionalKey(
      Schema.String.annotate({
        description: "The view content hash to be checked.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_3,
      ),
    ),
  }),
  AWSViewVersionResourceSchema,
);

export type AWSViewVersionOutputs = typeof AWSViewVersionOutputsSchema.Type;

export const AWSViewVersionOutputsSchema = Schema.Struct({
  ViewVersionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the created view version.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
  Version: Schema.optionalKey(
    Schema.Number.annotate({ description: "The version of the view." }).check(
      Schema.isInt(),
    ),
  ),
});

export type AWSViewVersionRequest = typeof AWSViewVersionRequestSchema.Type;

export const AWSViewVersionRequestSchema = Schema.Struct({
  ViewArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the view for which a version is being created.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  VersionDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description for the view version.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(4096),
      resourcePattern_2,
    ),
  ),
  ViewContentSha256: Schema.optionalKey(
    Schema.String.annotate({
      description: "The view content hash to be checked.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
  ),
});

/**
 * The AWSViewVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSViewVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("viewversion"),
});

/**
 * The AWSViewVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSViewVersionResource<
  Props = AWSViewVersionProps,
> extends ResourceDeclaration<
  typeof AWSViewVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ViewVersionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ViewVersionArn() {
    return this.readOutput(
      "ViewVersionArn",
      Schema.requiredKey(AWSViewVersionOutputsSchema.fields.ViewVersionArn),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSViewVersionOutputsSchema.fields.Version),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSViewVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSViewVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSViewVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSViewVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSViewVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSViewVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSViewVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSViewVersionResource(fields);
}

/**
 * The AWSViewVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSViewVersion = Effect.fn("AWSViewVersion")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSViewVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSViewVersionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSViewVersionResourceTypeSchema,
    {
      propsSchema: AWSViewVersionPropsSchema,
      requestSchema: AWSViewVersionRequestSchema,
      outputsSchema: AWSViewVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSViewVersionResource = createAWSViewVersionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

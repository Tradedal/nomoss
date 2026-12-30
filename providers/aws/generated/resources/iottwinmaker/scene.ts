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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z_0-9][a-zA-Z_\\-0-9]*[a-zA-Z0-9]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[sS]3:\\/\\/[A-Za-z0-9._/-]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z_\\-0-9]+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:((aws)|(aws-cn)|(aws-us-gov)):iottwinmaker:[a-z0-9-]+:[0-9]{12}:[\\/a-zA-Z0-9_\\-\\.:]+",
    "u",
  ),
);

const ResourceInputItems = Schema.Array(
  Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_1),
)
  .annotate({
    description: "A list of capabilities that the scene uses to render.",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique());

const DateTimeFormat = Schema.String.annotate({
  format: "date-time",
  identifier: "DateTimeFormat",
});

export type AWSSceneProps = typeof AWSScenePropsSchema.Type;

export const AWSSceneResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iottwinmaker",
  resource: "scene",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["SceneId"], ["WorkspaceId"]],
  },
  primaryIdentifier: ["/properties/WorkspaceId", "/properties/SceneId"],
});

export const AWSScenePropsSchema = annotateResourceSchema(
  Schema.Struct({
    SceneId: Schema.String.annotate({
      description: "The ID of the scene.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the scene.",
      }).check(Schema.isMaxCodePoints(512)),
    ),
    ContentLocation: Schema.String.annotate({
      description:
        "The relative path that specifies the location of the content definition file.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_4),
        Schema.Union([
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(256),
          ),
          ResourceOutputSchema(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(256),
            ),
          ).annotate({ expected: "ResourceOutput" }),
        ]),
      ).annotate({
        description: "A key-value pair to associate with a resource.",
      }),
    ),
    WorkspaceId: Schema.String.annotate({
      description: "The ID of the scene.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
    Capabilities: Schema.optionalKey(ResourceInputItems),
    SceneMetadata: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_5),
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(2048)),
          ResourceOutputSchema(
            Schema.String.check(Schema.isMaxCodePoints(2048)),
          ).annotate({ expected: "ResourceOutput" }),
        ]),
      ).annotate({
        description: "A key-value pair of scene metadata for the scene.",
      }),
    ),
  }),
  AWSSceneResourceSchema,
);

export type AWSSceneOutputs = typeof AWSSceneOutputsSchema.Type;

export const AWSSceneOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the scene." }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  CreationDateTime: Schema.optionalKey(DateTimeFormat),
  UpdateDateTime: Schema.optionalKey(DateTimeFormat),
  GeneratedSceneMetadata: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_5),
      Schema.String.check(Schema.isMaxCodePoints(2048)),
    ).annotate({
      description:
        "A key-value pair of generated scene metadata for the scene.",
    }),
  ),
  WorkspaceId: Schema.String.annotate({
    description: "The ID of the scene.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  SceneId: Schema.String.annotate({
    description: "The ID of the scene.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
});

export type AWSSceneRequest = typeof AWSSceneRequestSchema.Type;

export const AWSSceneRequestSchema = Schema.Struct({
  SceneId: Schema.String.annotate({
    description: "The ID of the scene.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the scene.",
    }).check(Schema.isMaxCodePoints(512)),
  ),
  ContentLocation: Schema.String.annotate({
    description:
      "The relative path that specifies the location of the content definition file.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_4),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ).annotate({
      description: "A key-value pair to associate with a resource.",
    }),
  ),
  WorkspaceId: Schema.String.annotate({
    description: "The ID of the scene.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Capabilities: Schema.optionalKey(ResourceInputItems),
  SceneMetadata: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_5),
      Schema.String.check(Schema.isMaxCodePoints(2048)),
    ).annotate({
      description: "A key-value pair of scene metadata for the scene.",
    }),
  ),
});

/**
 * The AWSSceneResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSceneResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iottwinmaker"),
  resource: Schema.tag("scene"),
});

/**
 * The AWSSceneResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSceneResource<
  Props = AWSSceneProps,
> extends ResourceDeclaration<typeof AWSSceneResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSceneOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationDateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDateTime() {
    return this.readOutput(
      "CreationDateTime",
      Schema.requiredKey(AWSSceneOutputsSchema.fields.CreationDateTime),
    );
  }
  /**
   * The UpdateDateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateDateTime() {
    return this.readOutput(
      "UpdateDateTime",
      Schema.requiredKey(AWSSceneOutputsSchema.fields.UpdateDateTime),
    );
  }
  /**
   * The GeneratedSceneMetadata getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GeneratedSceneMetadata() {
    return this.readOutput(
      "GeneratedSceneMetadata",
      Schema.requiredKey(AWSSceneOutputsSchema.fields.GeneratedSceneMetadata),
    );
  }
  /**
   * The WorkspaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkspaceId() {
    return this.readOutput(
      "WorkspaceId",
      AWSSceneOutputsSchema.fields.WorkspaceId,
    );
  }
  /**
   * The SceneId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SceneId() {
    return this.readOutput("SceneId", AWSSceneOutputsSchema.fields.SceneId);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSceneOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSSceneOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSceneDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSceneDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSSceneResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSceneResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSceneResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSceneResource(fields);
}

/**
 * The AWSScene function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSScene = Effect.fn("AWSScene")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSceneProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSScenePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSSceneResourceTypeSchema, {
    propsSchema: AWSScenePropsSchema,
    requestSchema: AWSSceneRequestSchema,
    outputsSchema: AWSSceneOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSSceneResource = createAWSSceneDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

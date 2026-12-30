// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^([\\p{L}\\p{N}_.:\\/=+\\-@]+[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^([\\p{L}\\p{N}_.:\\/=+\\-@()']+[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@()']*)$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^([\\p{L}\\p{N}_.:\\/=+\\-@,()']+[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@,()']*)$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/view\\/[-:$a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-:\\/$]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]{64}$", "u"),
);

const ResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
)
  .annotate({ description: "The actions of the view in an array." })
  .check(Schema.isMaxLength(1000));

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. . You can specify a value that is maximum of 256 Unicode characters",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({ description: "One or more tags." })
  .check(Schema.isMaxLength(50), Schema.isUnique());

export type AWSViewProps = typeof AWSViewPropsSchema.Type;

export const AWSViewResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "connect",
  resource: "view",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/ViewArn"],
});

export const AWSViewPropsSchema = annotateResourceSchema(
  Schema.Struct({
    InstanceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("connect"),
            resource: Schema.Literal("instance"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The Amazon Resource Name (ARN) of the instance.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(100),
        resourcePattern_3,
      ),
    ]),
    Name: Schema.String.annotate({
      description: "The name of the view.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_4,
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the view.",
      }).check(Schema.isMaxCodePoints(4096), resourcePattern_5),
    ),
    Template: Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "The template of the view as JSON.",
    }),
    Actions: ResourceInputItems,
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSViewResourceSchema,
);

export type AWSViewOutputs = typeof AWSViewOutputsSchema.Type;

export const AWSViewOutputsSchema = Schema.Struct({
  ViewArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the view.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_6,
    ),
  ),
  ViewId: Schema.optionalKey(
    Schema.String.annotate({ description: "The view id of the view." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(500),
      resourcePattern_7,
    ),
  ),
  ViewContentSha256: Schema.optionalKey(
    Schema.String.annotate({ description: "The view content hash." }).check(
      resourcePattern_8,
    ),
  ),
});

export type AWSViewRequest = typeof AWSViewRequestSchema.Type;

export const AWSViewRequestSchema = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the instance.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_3,
  ),
  Name: Schema.String.annotate({ description: "The name of the view." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the view.",
    }).check(Schema.isMaxCodePoints(4096), resourcePattern_5),
  ),
  Template: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ description: "The template of the view as JSON." }),
  Actions: ResourceInputItems,
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSViewResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSViewResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("view"),
});

/**
 * The AWSViewResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSViewResource<Props = AWSViewProps> extends ResourceDeclaration<
  typeof AWSViewResourceTypeSchema.Type,
  Props
> {
  /**
   * The ViewArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ViewArn() {
    return this.readOutput(
      "ViewArn",
      Schema.requiredKey(AWSViewOutputsSchema.fields.ViewArn),
    );
  }
  /**
   * The ViewId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ViewId() {
    return this.readOutput(
      "ViewId",
      Schema.requiredKey(AWSViewOutputsSchema.fields.ViewId),
    );
  }
  /**
   * The ViewContentSha256 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ViewContentSha256() {
    return this.readOutput(
      "ViewContentSha256",
      Schema.requiredKey(AWSViewOutputsSchema.fields.ViewContentSha256),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSViewOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSViewOutputsSchema.fields, name);
  }
}

/**
 * The createAWSViewDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSViewDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSViewResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSViewResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSViewResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSViewResource(fields);
}

/**
 * The AWSView function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSView = Effect.fn("AWSView")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSViewProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSViewPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSViewResourceTypeSchema, {
    propsSchema: AWSViewPropsSchema,
    requestSchema: AWSViewRequestSchema,
    outputsSchema: AWSViewOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSViewResource = createAWSViewDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

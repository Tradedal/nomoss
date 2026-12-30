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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("arn:.*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50));

const ModelPackageGroupName = Schema.String.annotate({
  description: "The name of the model package group.",
}).check(
  Schema.isMaxCodePoints(63),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
    identifier: "ModelPackageGroupName",
  }),
);

const ModelPackageGroupDescription = Schema.String.annotate({
  description: "The description of the model package group.",
}).check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp [\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*",
    identifier: "ModelPackageGroupDescription",
  }),
);

const ModelPackageGroupArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the model package group.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp arn:.*",
    identifier: "ModelPackageGroupArn",
  }),
);

export type AWSModelPackageGroupProps =
  typeof AWSModelPackageGroupPropsSchema.Type;

export const AWSModelPackageGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "modelpackagegroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ModelPackageGroupName"], ["ModelPackageGroupDescription"]],
    },
    primaryIdentifier: ["/properties/ModelPackageGroupArn"],
  });

export const AWSModelPackageGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Tags: Schema.optionalKey(ResourceInputItems),
    ModelPackageGroupName: ModelPackageGroupName,
    ModelPackageGroupDescription: Schema.optionalKey(
      ModelPackageGroupDescription,
    ),
    ModelPackageGroupPolicy: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]),
    ),
  }),
  AWSModelPackageGroupResourceSchema,
);

export type AWSModelPackageGroupOutputs =
  typeof AWSModelPackageGroupOutputsSchema.Type;

export const AWSModelPackageGroupOutputsSchema = Schema.Struct({
  ModelPackageGroupArn: Schema.optionalKey(ModelPackageGroupArn),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the model package group was created.",
    }),
  ),
  ModelPackageGroupStatus: Schema.optionalKey(
    Schema.Literals([
      "Pending",
      "InProgress",
      "Completed",
      "Failed",
      "Deleting",
      "DeleteFailed",
    ]).annotate({ description: "The status of a modelpackage group job." }),
  ),
});

export type AWSModelPackageGroupRequest =
  typeof AWSModelPackageGroupRequestSchema.Type;

export const AWSModelPackageGroupRequestSchema = Schema.Struct({
  Tags: Schema.optionalKey(ResourceInputItems),
  ModelPackageGroupName: ModelPackageGroupName,
  ModelPackageGroupDescription: Schema.optionalKey(
    ModelPackageGroupDescription,
  ),
  ModelPackageGroupPolicy: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]),
  ),
});

/**
 * The AWSModelPackageGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSModelPackageGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("modelpackagegroup"),
});

/**
 * The AWSModelPackageGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSModelPackageGroupResource<
  Props = AWSModelPackageGroupProps,
> extends ResourceDeclaration<
  typeof AWSModelPackageGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The ModelPackageGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModelPackageGroupArn() {
    return this.readOutput(
      "ModelPackageGroupArn",
      Schema.requiredKey(
        AWSModelPackageGroupOutputsSchema.fields.ModelPackageGroupArn,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSModelPackageGroupOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The ModelPackageGroupStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModelPackageGroupStatus() {
    return this.readOutput(
      "ModelPackageGroupStatus",
      Schema.requiredKey(
        AWSModelPackageGroupOutputsSchema.fields.ModelPackageGroupStatus,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSModelPackageGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSModelPackageGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSModelPackageGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSModelPackageGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSModelPackageGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSModelPackageGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSModelPackageGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSModelPackageGroupResource(fields);
}

/**
 * The AWSModelPackageGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSModelPackageGroup = Effect.fn("AWSModelPackageGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSModelPackageGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSModelPackageGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSModelPackageGroupResourceTypeSchema,
      {
        propsSchema: AWSModelPackageGroupPropsSchema,
        requestSchema: AWSModelPackageGroupRequestSchema,
        outputsSchema: AWSModelPackageGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSModelPackageGroupResource =
      createAWSModelPackageGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

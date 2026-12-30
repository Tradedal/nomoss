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
  new globalThis.RegExp(
    "^arn:aws(|-us-gov|-cn|-iso|-iso-b):bedrock:(|[0-9a-z-]{0,20}):(|[0-9]{12}):(inference-profile|foundation-model)\\/[a-zA-Z0-9-:.]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z:.][ _-]?)+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][ _-]?)+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/[a-z0-9-]{1,63}[.]{1}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-us-gov|-cn|-iso|-iso-b):bedrock:(|[0-9a-z-]{0,20}):(|[0-9]{12}):(inference-profile|application-inference-profile)\\/[a-zA-Z0-9-:.]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-:.]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws(|-us-gov|-cn|-iso|-iso-b):bedrock:(|[0-9a-z-]{0,20}):(|[0-9]{12}):(inference-profile|application-inference-profile)\\/)?[a-zA-Z0-9-:.]+$",
    "u",
  ),
);

const InferenceProfileModelSource = Schema.Union(
  [
    Schema.Struct({
      CopyFrom: Schema.String.annotate({
        description:
          "Source arns for a custom inference profile to copy its regional load balancing config from. This\ncan either be a foundation model or predefined inference profile ARN.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_1,
      ),
    }).annotate({ title: "CopyFrom" }),
  ],
  { mode: "oneOf" },
).annotate({
  description:
    "Various ways to encode a list of models in a CreateInferenceProfile request",
  identifier: "InferenceProfileModelSource",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "Tag Key" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({ description: "Tag Value" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
}).annotate({
  description: "Definition of the key/value pair for a tag",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the inference profile",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_3,
    ),
  ),
  InferenceProfileName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_4,
  ),
  ModelSource: Schema.optionalKey(InferenceProfileModelSource),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "List of Tags" })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

const InferenceProfileModel = Schema.Struct({
  ModelArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ARN for Foundation Models in Bedrock. These models can be used as base models for model customization jobs",
    }).check(resourcePattern_5),
  ),
}).annotate({
  description: "Model configuration",
  identifier: "InferenceProfileModel",
});

const InferenceProfileStatus = Schema.Literal("ACTIVE").annotate({
  description: "Status of the Inference Profile",
  identifier: "InferenceProfileStatus",
});

const InferenceProfileType = Schema.Literals([
  "APPLICATION",
  "SYSTEM_DEFINED",
]).annotate({
  description: "Type of the Inference Profile",
  identifier: "InferenceProfileType",
});

export type AWSApplicationInferenceProfileProps =
  typeof AWSApplicationInferenceProfilePropsSchema.Type;

export const AWSApplicationInferenceProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrock",
    resource: "applicationinferenceprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Description"], ["InferenceProfileName"], ["ModelSource"]],
    },
    primaryIdentifier: ["/properties/InferenceProfileIdentifier"],
  });

export const AWSApplicationInferenceProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationInferenceProfileResourceSchema,
);

export type AWSApplicationInferenceProfileOutputs =
  typeof AWSApplicationInferenceProfileOutputsSchema.Type;

export const AWSApplicationInferenceProfileOutputsSchema = Schema.Struct({
  Models: Schema.optionalKey(
    Schema.Array(InferenceProfileModel)
      .annotate({ description: "List of model configuration" })
      .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  ),
  InferenceProfileArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  InferenceProfileId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_7,
    ),
  ),
  InferenceProfileIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Inference profile identifier. Supports both system-defined inference profile ids, and inference profile ARNs.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_8,
    ),
  ),
  Status: Schema.optionalKey(InferenceProfileStatus),
  Type: Schema.optionalKey(InferenceProfileType),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp", format: "date-time" }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp", format: "date-time" }),
  ),
});

export type AWSApplicationInferenceProfileRequest =
  typeof AWSApplicationInferenceProfileRequestSchema.Type;

export const AWSApplicationInferenceProfileRequestSchema =
  ResourceInputProperties;

/**
 * The AWSApplicationInferenceProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationInferenceProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("applicationinferenceprofile"),
});

/**
 * The AWSApplicationInferenceProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationInferenceProfileResource<
  Props = AWSApplicationInferenceProfileProps,
> extends ResourceDeclaration<
  typeof AWSApplicationInferenceProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The Models getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Models() {
    return this.readOutput(
      "Models",
      Schema.requiredKey(
        AWSApplicationInferenceProfileOutputsSchema.fields.Models,
      ),
    );
  }
  /**
   * The InferenceProfileArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InferenceProfileArn() {
    return this.readOutput(
      "InferenceProfileArn",
      Schema.requiredKey(
        AWSApplicationInferenceProfileOutputsSchema.fields.InferenceProfileArn,
      ),
    );
  }
  /**
   * The InferenceProfileId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InferenceProfileId() {
    return this.readOutput(
      "InferenceProfileId",
      Schema.requiredKey(
        AWSApplicationInferenceProfileOutputsSchema.fields.InferenceProfileId,
      ),
    );
  }
  /**
   * The InferenceProfileIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InferenceProfileIdentifier() {
    return this.readOutput(
      "InferenceProfileIdentifier",
      Schema.requiredKey(
        AWSApplicationInferenceProfileOutputsSchema.fields
          .InferenceProfileIdentifier,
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
      Schema.requiredKey(
        AWSApplicationInferenceProfileOutputsSchema.fields.Status,
      ),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(
        AWSApplicationInferenceProfileOutputsSchema.fields.Type,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSApplicationInferenceProfileOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(
        AWSApplicationInferenceProfileOutputsSchema.fields.UpdatedAt,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSApplicationInferenceProfileOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSApplicationInferenceProfileOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSApplicationInferenceProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationInferenceProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSApplicationInferenceProfileResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationInferenceProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationInferenceProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationInferenceProfileResource(fields);
}

/**
 * The AWSApplicationInferenceProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplicationInferenceProfile = Effect.fn(
  "AWSApplicationInferenceProfile",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationInferenceProfileProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSApplicationInferenceProfilePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationInferenceProfileResourceTypeSchema,
    {
      propsSchema: AWSApplicationInferenceProfilePropsSchema,
      requestSchema: AWSApplicationInferenceProfileRequestSchema,
      outputsSchema: AWSApplicationInferenceProfileOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationInferenceProfileResource =
    createAWSApplicationInferenceProfileDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

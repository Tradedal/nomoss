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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov|-iso|-iso-[a-z]):bedrock:[a-zA-Z0-9-]*:(aws|[0-9]{12}):blueprint\\/(bedrock-data-automation-public-[a-zA-Z0-9-_]{1,30}|[a-zA-Z0-9-]{12,36})$",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals([
  "DOCUMENT",
  "IMAGE",
  "AUDIO",
  "VIDEO",
]).annotate({ description: "Modality Type" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "Key for the tag" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({ description: "Value for the tag" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
}).annotate({
  description: "Definition of the key/value pair for a tag",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "List of Tags" })
  .check(Schema.isMinLength(0), Schema.isMaxLength(200));

export type AWSBlueprintProps = typeof AWSBlueprintPropsSchema.Type;

export const AWSBlueprintResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrock",
  resource: "blueprint",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["BlueprintName"], ["Type"]],
  },
  primaryIdentifier: ["/properties/BlueprintArn"],
});

export const AWSBlueprintPropsSchema = annotateResourceSchema(
  Schema.Struct({
    BlueprintName: Schema.String.annotate({
      description: "Name of the Blueprint",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
    Schema: Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "Schema of the blueprint",
    }),
    Type: ResourceInputAlternatives,
    KmsKeyId: Schema.optionalKey(
      Schema.String.annotate({ description: "KMS key identifier" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
      ),
    ),
    KmsEncryptionContext: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_3),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      )
        .check(
          Schema.makeFilter(
            (input: object) =>
              !Object.hasOwn(input, "KmsEncryptionContext") ||
              Object.hasOwn(input, "KmsKeyId"),
          ),
        )
        .annotate({ description: "KMS encryption context" }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSBlueprintResourceSchema,
);

export type AWSBlueprintOutputs = typeof AWSBlueprintOutputsSchema.Type;

export const AWSBlueprintOutputsSchema = Schema.Struct({
  BlueprintArn: Schema.optionalKey(
    Schema.String.annotate({ description: "ARN of a Blueprint" }).check(
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
  ),
  BlueprintStage: Schema.optionalKey(
    Schema.Literals(["DEVELOPMENT", "LIVE"]).annotate({
      description: "Stage of the Blueprint",
    }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Creation timestamp",
      format: "date-time",
    }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Last modified timestamp",
      format: "date-time",
    }),
  ),
});

export type AWSBlueprintRequest = typeof AWSBlueprintRequestSchema.Type;

export const AWSBlueprintRequestSchema = Schema.Struct({
  BlueprintName: Schema.String.annotate({
    description: "Name of the Blueprint",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Schema: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ description: "Schema of the blueprint" }),
  Type: ResourceInputAlternatives,
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({ description: "KMS key identifier" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  KmsEncryptionContext: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_3), Schema.String)
      .check(
        Schema.makeFilter(
          (input: object) =>
            !Object.hasOwn(input, "KmsEncryptionContext") ||
            Object.hasOwn(input, "KmsKeyId"),
        ),
      )
      .annotate({ description: "KMS encryption context" }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSBlueprintResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBlueprintResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("blueprint"),
});

/**
 * The AWSBlueprintResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBlueprintResource<
  Props = AWSBlueprintProps,
> extends ResourceDeclaration<
  typeof AWSBlueprintResourceTypeSchema.Type,
  Props
> {
  /**
   * The BlueprintArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BlueprintArn() {
    return this.readOutput(
      "BlueprintArn",
      Schema.requiredKey(AWSBlueprintOutputsSchema.fields.BlueprintArn),
    );
  }
  /**
   * The BlueprintStage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BlueprintStage() {
    return this.readOutput(
      "BlueprintStage",
      Schema.requiredKey(AWSBlueprintOutputsSchema.fields.BlueprintStage),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSBlueprintOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSBlueprintOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBlueprintOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBlueprintOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBlueprintDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBlueprintDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBlueprintResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBlueprintResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBlueprintResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBlueprintResource(fields);
}

/**
 * The AWSBlueprint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBlueprint = Effect.fn("AWSBlueprint")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBlueprintProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBlueprintPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBlueprintResourceTypeSchema,
    {
      propsSchema: AWSBlueprintPropsSchema,
      requestSchema: AWSBlueprintRequestSchema,
      outputsSchema: AWSBlueprintOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBlueprintResource = createAWSBlueprintDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

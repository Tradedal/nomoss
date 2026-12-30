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
  new globalThis.RegExp("^[^\\u0000-\\u001F\\u007F]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z\\d\\-_:]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_.]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Z0-9]+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
  SignalCatalogArn: Schema.String,
  StateTemplateProperties: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(150),
      resourcePattern_3,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(500)),
  DataExtraDimensions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(150),
        resourcePattern_3,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
  MetadataExtraDimensions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(150),
        resourcePattern_3,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
});

export type AWSStateTemplateProps = typeof AWSStateTemplatePropsSchema.Type;

export const AWSStateTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotfleetwise",
    resource: "statetemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["SignalCatalogArn"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSStateTemplatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStateTemplateResourceSchema,
);

export type AWSStateTemplateOutputs = typeof AWSStateTemplateOutputsSchema.Type;

export const AWSStateTemplateOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(26),
      Schema.isMaxCodePoints(26),
      resourcePattern_4,
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LastModificationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
});

export type AWSStateTemplateRequest = typeof AWSStateTemplateRequestSchema.Type;

export const AWSStateTemplateRequestSchema = ResourceInputProperties;

/**
 * The AWSStateTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStateTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotfleetwise"),
  resource: Schema.tag("statetemplate"),
});

/**
 * The AWSStateTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStateTemplateResource<
  Props = AWSStateTemplateProps,
> extends ResourceDeclaration<
  typeof AWSStateTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSStateTemplateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSStateTemplateOutputsSchema.fields.Id),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSStateTemplateOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModificationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModificationTime() {
    return this.readOutput(
      "LastModificationTime",
      Schema.requiredKey(
        AWSStateTemplateOutputsSchema.fields.LastModificationTime,
      ),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSStateTemplateOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStateTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSStateTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStateTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStateTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStateTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStateTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStateTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStateTemplateResource(fields);
}

/**
 * The AWSStateTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStateTemplate = Effect.fn("AWSStateTemplate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStateTemplateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSStateTemplatePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStateTemplateResourceTypeSchema,
      {
        propsSchema: AWSStateTemplatePropsSchema,
        requestSchema: AWSStateTemplateRequestSchema,
        outputsSchema: AWSStateTemplateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStateTemplateResource =
      createAWSStateTemplateDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

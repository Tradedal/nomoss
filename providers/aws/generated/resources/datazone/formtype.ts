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
  new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?![0-9_])\\w+$|^_\\w*[a-zA-Z0-9]\\w*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?!\\.)[\\w\\.]*\\w$", "u"),
);

const Model = Schema.Struct({
  Smithy: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100000)),
  ),
}).annotate({
  description: "Indicates the smithy model of the API.",
  identifier: "Model",
});

const ResourceInputProperties = Schema.Struct({
  DomainIdentifier: Schema.String.annotate({
    description:
      "The ID of the Amazon DataZone domain in which this metadata form type is created.",
  }).check(resourcePattern_1),
  Model: Model,
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description of this Amazon DataZone metadata form type.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  Name: Schema.String.annotate({
    description: "The name of this Amazon DataZone metadata form type.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  OwningProjectIdentifier: Schema.String.annotate({
    description:
      "The ID of the Amazon DataZone project that owns this metadata form type.",
  }).check(resourcePattern_3),
  Status: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description: "The status of this Amazon DataZone metadata form type.",
    }),
  ),
});

export type AWSFormTypeProps = typeof AWSFormTypePropsSchema.Type;

export const AWSFormTypeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "datazone",
  resource: "formtype",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainIdentifier"], ["Name"]],
  },
  primaryIdentifier: [
    "/properties/DomainIdentifier",
    "/properties/FormTypeIdentifier",
  ],
});

export const AWSFormTypePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFormTypeResourceSchema,
);

export type AWSFormTypeOutputs = typeof AWSFormTypeOutputsSchema.Type;

export const AWSFormTypeOutputsSchema = Schema.Struct({
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon DataZone domain in which this metadata form type is created.",
    }).check(resourcePattern_1),
  ),
  OwningProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the project that owns this Amazon DataZone metadata form type.",
    }).check(resourcePattern_3),
  ),
  Revision: Schema.optionalKey(
    Schema.String.annotate({
      description: "The revision of this Amazon DataZone metadata form type.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  FormTypeIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of this Amazon DataZone metadata form type.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(385),
      resourcePattern_4,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp of when this Amazon DataZone metadata form type was created.",
      format: "date-time",
    }),
  ),
  CreatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user who created this Amazon DataZone metadata form type.",
    }).check(resourcePattern_3),
  ),
  DomainIdentifier: Schema.String.annotate({
    description:
      "The ID of the Amazon DataZone domain in which this metadata form type is created.",
  }).check(resourcePattern_1),
});

export type AWSFormTypeRequest = typeof AWSFormTypeRequestSchema.Type;

export const AWSFormTypeRequestSchema = ResourceInputProperties;

/**
 * The AWSFormTypeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFormTypeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("formtype"),
});

/**
 * The AWSFormTypeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFormTypeResource<
  Props = AWSFormTypeProps,
> extends ResourceDeclaration<
  typeof AWSFormTypeResourceTypeSchema.Type,
  Props
> {
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput(
      "DomainId",
      Schema.requiredKey(AWSFormTypeOutputsSchema.fields.DomainId),
    );
  }
  /**
   * The OwningProjectId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwningProjectId() {
    return this.readOutput(
      "OwningProjectId",
      Schema.requiredKey(AWSFormTypeOutputsSchema.fields.OwningProjectId),
    );
  }
  /**
   * The Revision getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Revision() {
    return this.readOutput(
      "Revision",
      Schema.requiredKey(AWSFormTypeOutputsSchema.fields.Revision),
    );
  }
  /**
   * The FormTypeIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FormTypeIdentifier() {
    return this.readOutput(
      "FormTypeIdentifier",
      Schema.requiredKey(AWSFormTypeOutputsSchema.fields.FormTypeIdentifier),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSFormTypeOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The CreatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedBy() {
    return this.readOutput(
      "CreatedBy",
      Schema.requiredKey(AWSFormTypeOutputsSchema.fields.CreatedBy),
    );
  }
  /**
   * The DomainIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainIdentifier() {
    return this.readOutput(
      "DomainIdentifier",
      AWSFormTypeOutputsSchema.fields.DomainIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFormTypeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFormTypeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFormTypeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFormTypeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFormTypeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFormTypeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFormTypeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFormTypeResource(fields);
}

/**
 * The AWSFormType function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFormType = Effect.fn("AWSFormType")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFormTypeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFormTypePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFormTypeResourceTypeSchema,
    {
      propsSchema: AWSFormTypePropsSchema,
      requestSchema: AWSFormTypeRequestSchema,
      outputsSchema: AWSFormTypeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFormTypeResource = createAWSFormTypeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

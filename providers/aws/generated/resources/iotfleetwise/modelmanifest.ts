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

const ManifestStatus = Schema.Literals(["ACTIVE", "DRAFT"]).annotate({
  identifier: "ManifestStatus",
});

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
  Nodes: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  SignalCatalogArn: Schema.String,
  Status: Schema.optionalKey(ManifestStatus),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
});

export type AWSModelManifestProps = typeof AWSModelManifestPropsSchema.Type;

export const AWSModelManifestResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotfleetwise",
    resource: "modelmanifest",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSModelManifestPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSModelManifestResourceSchema,
);

export type AWSModelManifestOutputs = typeof AWSModelManifestOutputsSchema.Type;

export const AWSModelManifestOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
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

export type AWSModelManifestRequest = typeof AWSModelManifestRequestSchema.Type;

export const AWSModelManifestRequestSchema = ResourceInputProperties;

/**
 * The AWSModelManifestResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSModelManifestResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotfleetwise"),
  resource: Schema.tag("modelmanifest"),
});

/**
 * The AWSModelManifestResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSModelManifestResource<
  Props = AWSModelManifestProps,
> extends ResourceDeclaration<
  typeof AWSModelManifestResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSModelManifestOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSModelManifestOutputsSchema.fields.CreationTime),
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
        AWSModelManifestOutputsSchema.fields.LastModificationTime,
      ),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSModelManifestOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSModelManifestOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSModelManifestOutputsSchema.fields, name);
  }
}

/**
 * The createAWSModelManifestDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSModelManifestDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSModelManifestResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSModelManifestResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSModelManifestResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSModelManifestResource(fields);
}

/**
 * The AWSModelManifest function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSModelManifest = Effect.fn("AWSModelManifest")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSModelManifestProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSModelManifestPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSModelManifestResourceTypeSchema,
      {
        propsSchema: AWSModelManifestPropsSchema,
        requestSchema: AWSModelManifestRequestSchema,
        outputsSchema: AWSModelManifestOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSModelManifestResource =
      createAWSModelManifestDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

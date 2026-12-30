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
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const ImportSource = Schema.Struct({
  SourceType: Schema.String.annotate({
    description:
      "The source type of the import source for the key value store.",
  }),
  SourceArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the import source for the key value store.",
  }),
}).annotate({
  description: "The import source for the key value store.",
  identifier: "ImportSource",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string that contains ``Tag`` key.\n The string length should be between 1 and 128 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "A string that contains an optional ``Tag`` value.\n The string length should be between 0 and 256 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({
  description: "A complex type that contains ``Tag`` key and ``Tag`` value.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the key value store.",
  }),
  Comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A comment to describe the Key Value Store. Omitting ``Comment`` from the template during updates will clear the existing comment (set to empty string). To preserve an existing comment, you must explicitly include it in the template.",
    }),
  ),
  ImportSource: Schema.optionalKey(ImportSource),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A complex type that contains zero or more ``Tag`` elements.",
    }),
  ),
});

export type AWSKeyValueStoreProps = typeof AWSKeyValueStorePropsSchema.Type;

export const AWSKeyValueStoreResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "keyvaluestore",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSKeyValueStorePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSKeyValueStoreResourceSchema,
);

export type AWSKeyValueStoreOutputs = typeof AWSKeyValueStoreOutputsSchema.Type;

export const AWSKeyValueStoreOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Status: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Name: Schema.String.annotate({
    description: "The name of the key value store.",
  }),
});

export type AWSKeyValueStoreRequest = typeof AWSKeyValueStoreRequestSchema.Type;

export const AWSKeyValueStoreRequestSchema = ResourceInputProperties;

/**
 * The AWSKeyValueStoreResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSKeyValueStoreResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("keyvaluestore"),
});

/**
 * The AWSKeyValueStoreResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSKeyValueStoreResource<
  Props = AWSKeyValueStoreProps,
> extends ResourceDeclaration<
  typeof AWSKeyValueStoreResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSKeyValueStoreOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSKeyValueStoreOutputsSchema.fields.Id),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSKeyValueStoreOutputsSchema.fields.Status),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSKeyValueStoreOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSKeyValueStoreOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSKeyValueStoreOutputsSchema.fields, name);
  }
}

/**
 * The createAWSKeyValueStoreDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSKeyValueStoreDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSKeyValueStoreResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSKeyValueStoreResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSKeyValueStoreResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSKeyValueStoreResource(fields);
}

/**
 * The AWSKeyValueStore function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSKeyValueStore = Effect.fn("AWSKeyValueStore")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSKeyValueStoreProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSKeyValueStorePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSKeyValueStoreResourceTypeSchema,
      {
        propsSchema: AWSKeyValueStorePropsSchema,
        requestSchema: AWSKeyValueStoreRequestSchema,
        outputsSchema: AWSKeyValueStoreOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSKeyValueStoreResource =
      createAWSKeyValueStoreDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

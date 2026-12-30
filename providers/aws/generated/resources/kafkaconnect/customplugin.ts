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
  new globalThis.RegExp("arn:(aws|aws-us-gov|aws-cn):kafkaconnect:.*", "u"),
);

const S3Location = Schema.Struct({
  BucketArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of an S3 bucket.",
  }),
  FileKey: Schema.String.annotate({
    description: "The file key for an object in an S3 bucket.",
  }),
  ObjectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version of an object in an S3 bucket.",
    }),
  ),
}).annotate({
  description:
    "The S3 bucket Amazon Resource Name (ARN), file key, and object version of the plugin file stored in Amazon S3.",
  identifier: "S3Location",
});

const CustomPluginLocation = Schema.Struct({ S3Location: S3Location }).annotate(
  {
    description: "Information about the location of a custom plugin.",
    identifier: "CustomPluginLocation",
  },
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the custom plugin.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A summary description of the custom plugin.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  ContentType: Schema.Literals(["JAR", "ZIP"]).annotate({
    description: "The type of the plugin file.",
  }),
  Location: CustomPluginLocation,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to this resource.",
    }),
  ),
});

const CustomPluginFileDescription = Schema.Struct({
  FileMd5: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The hex-encoded MD5 checksum of the custom plugin file. You can use it to validate the file.",
    }),
  ),
  FileSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The size in bytes of the custom plugin file. You can use it to validate the file.",
      format: "int64",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Details about the custom plugin file.",
  identifier: "CustomPluginFileDescription",
});

export type AWSCustomPluginProps = typeof AWSCustomPluginPropsSchema.Type;

export const AWSCustomPluginResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "kafkaconnect",
    resource: "customplugin",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["Description"], ["ContentType"], ["Location"]],
    },
    primaryIdentifier: ["/properties/CustomPluginArn"],
  });

export const AWSCustomPluginPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCustomPluginResourceSchema,
);

export type AWSCustomPluginOutputs = typeof AWSCustomPluginOutputsSchema.Type;

export const AWSCustomPluginOutputsSchema = Schema.Struct({
  CustomPluginArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the custom plugin to use.",
    }).check(resourcePattern_1),
  ),
  Revision: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The revision of the custom plugin.",
      format: "int64",
    }).check(Schema.isInt()),
  ),
  FileDescription: Schema.optionalKey(CustomPluginFileDescription),
});

export type AWSCustomPluginRequest = typeof AWSCustomPluginRequestSchema.Type;

export const AWSCustomPluginRequestSchema = ResourceInputProperties;

/**
 * The AWSCustomPluginResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCustomPluginResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kafkaconnect"),
  resource: Schema.tag("customplugin"),
});

/**
 * The AWSCustomPluginResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCustomPluginResource<
  Props = AWSCustomPluginProps,
> extends ResourceDeclaration<
  typeof AWSCustomPluginResourceTypeSchema.Type,
  Props
> {
  /**
   * The CustomPluginArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CustomPluginArn() {
    return this.readOutput(
      "CustomPluginArn",
      Schema.requiredKey(AWSCustomPluginOutputsSchema.fields.CustomPluginArn),
    );
  }
  /**
   * The Revision getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Revision() {
    return this.readOutput(
      "Revision",
      Schema.requiredKey(AWSCustomPluginOutputsSchema.fields.Revision),
    );
  }
  /**
   * The FileDescription getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FileDescription() {
    return this.readOutput(
      "FileDescription",
      Schema.requiredKey(AWSCustomPluginOutputsSchema.fields.FileDescription),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCustomPluginOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCustomPluginOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCustomPluginDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCustomPluginDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCustomPluginResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCustomPluginResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCustomPluginResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCustomPluginResource(fields);
}

/**
 * The AWSCustomPlugin function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCustomPlugin = Effect.fn("AWSCustomPlugin")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCustomPluginProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCustomPluginPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCustomPluginResourceTypeSchema,
    {
      propsSchema: AWSCustomPluginPropsSchema,
      requestSchema: AWSCustomPluginRequestSchema,
      outputsSchema: AWSCustomPluginOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCustomPluginResource = createAWSCustomPluginDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

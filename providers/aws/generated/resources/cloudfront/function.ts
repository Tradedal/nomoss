// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const KeyValueStoreAssociation = Schema.Struct({
  KeyValueStoreARN: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the key value store association.",
  }),
}).annotate({
  description: "The key value store association.",
  identifier: "KeyValueStoreAssociation",
});

const FunctionConfig = Schema.Struct({
  Comment: Schema.String.annotate({
    description:
      "A comment to describe the function. The comment cannot be longer than 128 characters.",
  }),
  Runtime: Schema.String.annotate({
    description: "The function's runtime environment version.",
  }),
  KeyValueStoreAssociations: Schema.optionalKey(
    Schema.Array(KeyValueStoreAssociation)
      .annotate({
        description: "The configuration for the key value store associations.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Contains configuration information about a CloudFront function.",
  identifier: "FunctionConfig",
});

const FunctionMetadata = Schema.Struct({
  FunctionARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the function. The ARN uniquely identifies the function.",
    }),
  ),
}).annotate({
  description: "Contains metadata about a CloudFront function.",
  identifier: "FunctionMetadata",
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
  AutoPublish: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A flag that determines whether to automatically publish the function to the ``LIVE`` stage when it’s created. To automatically publish to the ``LIVE`` stage, set this property to ``true``.",
    }),
  ),
  FunctionCode: Schema.String.annotate({
    description:
      "The function code. For more information about writing a CloudFront function, see [Writing function code for CloudFront Functions](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/writing-function-code.html) in the *Amazon CloudFront Developer Guide*.",
  }),
  FunctionConfig: FunctionConfig,
  FunctionMetadata: Schema.optionalKey(FunctionMetadata),
  Name: Schema.String.annotate({
    description: "A name to identify the function.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A complex type that contains zero or more ``Tag`` elements.",
    }),
  ),
});

export type AWSFunctionProps = typeof AWSFunctionPropsSchema.Type;

export const AWSFunctionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudfront",
  resource: "function",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/FunctionARN"],
});

export const AWSFunctionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFunctionResourceSchema,
);

export type AWSFunctionOutputs = typeof AWSFunctionOutputsSchema.Type;

export const AWSFunctionOutputsSchema = Schema.Struct({
  FunctionARN: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Stage: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSFunctionRequest = typeof AWSFunctionRequestSchema.Type;

export const AWSFunctionRequestSchema = ResourceInputProperties;

export const AWSFunctionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cloudfront"),
  resource: Schema.Literal("function"),
});

/**
 * The AWSFunctionResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSFunctionResource<
  Props = AWSFunctionProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cloudfront";
  readonly resource: "function";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "cloudfront",
        resource: "function",
      },
    });
  }
  /**
   * The FunctionARN getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get FunctionARN(): Required<AWSFunctionOutputs>["FunctionARN"] {
    const value: Required<AWSFunctionOutputs>["FunctionARN"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "FunctionARN",
        Schema.requiredKey(AWSFunctionOutputsSchema.fields.FunctionARN),
      );
    return value;
  }
  /**
   * The Stage getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Stage(): Required<AWSFunctionOutputs>["Stage"] {
    const value: Required<AWSFunctionOutputs>["Stage"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Stage",
        Schema.requiredKey(AWSFunctionOutputsSchema.fields.Stage),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSFunctionOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSFunctionOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSFunctionDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSFunctionDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFunctionResource<Props> {
  const resource: AWSFunctionResource<Props> = new AWSFunctionResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSFunction = Effect.fn("AWSFunction")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSFunctionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSFunctionPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSFunctionResourceTypeSchema, {
    propsSchema: AWSFunctionPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSFunctionRequestSchema,
    outputsSchema: AWSFunctionOutputsSchema,
    props,
  });
  const resource: AWSFunctionResource = createAWSFunctionDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});

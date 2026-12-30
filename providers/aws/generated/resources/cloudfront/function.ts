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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const KeyValueStoreAssociation = Schema.Struct({
  KeyValueStoreARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cloudfront"),
          resource: Schema.Literal("keyvaluestore"),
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
      description:
        "The Amazon Resource Name (ARN) of the key value store association.",
    }),
  ]),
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

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "A complex type that contains zero or more ``Tag`` elements.",
});

const KeyValueStoreAssociation_1 = Schema.Struct({
  KeyValueStoreARN: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the key value store association.",
  }),
}).annotate({
  description: "The key value store association.",
  identifier: "KeyValueStoreAssociation_1",
});

const FunctionConfig_1 = Schema.Struct({
  Comment: Schema.String.annotate({
    description:
      "A comment to describe the function. The comment cannot be longer than 128 characters.",
  }),
  Runtime: Schema.String.annotate({
    description: "The function's runtime environment version.",
  }),
  KeyValueStoreAssociations: Schema.optionalKey(
    Schema.Array(KeyValueStoreAssociation_1)
      .annotate({
        description: "The configuration for the key value store associations.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Contains configuration information about a CloudFront function.",
  identifier: "FunctionConfig_1",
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
  Schema.Struct({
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
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSFunctionResourceSchema,
);

export type AWSFunctionOutputs = typeof AWSFunctionOutputsSchema.Type;

export const AWSFunctionOutputsSchema = Schema.Struct({
  FunctionARN: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Stage: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSFunctionRequest = typeof AWSFunctionRequestSchema.Type;

export const AWSFunctionRequestSchema = Schema.Struct({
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
  FunctionConfig: FunctionConfig_1,
  FunctionMetadata: Schema.optionalKey(FunctionMetadata),
  Name: Schema.String.annotate({
    description: "A name to identify the function.",
  }),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSFunctionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFunctionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("function"),
});

/**
 * The AWSFunctionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFunctionResource<
  Props = AWSFunctionProps,
> extends ResourceDeclaration<
  typeof AWSFunctionResourceTypeSchema.Type,
  Props
> {
  /**
   * The FunctionARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FunctionARN() {
    return this.readOutput(
      "FunctionARN",
      Schema.requiredKey(AWSFunctionOutputsSchema.fields.FunctionARN),
    );
  }
  /**
   * The Stage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Stage() {
    return this.readOutput(
      "Stage",
      Schema.requiredKey(AWSFunctionOutputsSchema.fields.Stage),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFunctionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFunctionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFunctionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFunctionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFunctionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFunctionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFunctionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFunctionResource(fields);
}

/**
 * The AWSFunction function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFunction = Effect.fn("AWSFunction")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFunctionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFunctionPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFunctionResourceTypeSchema,
    {
      propsSchema: AWSFunctionPropsSchema,
      requestSchema: AWSFunctionRequestSchema,
      outputsSchema: AWSFunctionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFunctionResource = createAWSFunctionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

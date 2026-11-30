// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface KeyValueStoreAssociation {
  readonly KeyValueStoreARN: string;
}

const KeyValueStoreAssociation = Schema.Struct({
  KeyValueStoreARN: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the key value store association.",
  }),
}).annotate({
  description: "The key value store association.",
  identifier: "KeyValueStoreAssociation",
});

interface FunctionMetadata {
  readonly FunctionARN?: string;
}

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

interface Tag {
  readonly Key: string;
  readonly Value: string;
}

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string that contains ``Tag`` key.\n The string length should be between 1 and 128 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  Value: Schema.String.annotate({
    description:
      "A string that contains an optional ``Tag`` value.\n The string length should be between 0 and 256 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
}).annotate({
  description: "A complex type that contains ``Tag`` key and ``Tag`` value.",
  identifier: "Tag",
});

interface FunctionConfig {
  readonly Comment: string;
  readonly Runtime: string;
  readonly KeyValueStoreAssociations?: ReadonlyArray<KeyValueStoreAssociation>;
}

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
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({
  description:
    "Contains configuration information about a CloudFront function.",
  identifier: "FunctionConfig",
});

export interface AWSFunctionProps {
  readonly AutoPublish?: boolean;
  readonly FunctionCode: string;
  readonly FunctionConfig: FunctionConfig;
  readonly FunctionMetadata?: FunctionMetadata;
  readonly Name: string;
  readonly Tags?: ReadonlyArray<Tag>;
}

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
    Tags: Schema.optionalKey(
      Schema.Array(Tag).annotate({
        description:
          "A complex type that contains zero or more ``Tag`` elements.",
      }),
    ),
  }),
  AWSFunctionResourceSchema,
);

export interface AWSFunctionOutputs {
  readonly FunctionARN?: string;
  readonly Stage?: string;
}

export const AWSFunctionOutputsSchema = Schema.Struct({
  FunctionARN: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Stage: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export interface AWSFunctionRequest {
  readonly AutoPublish?: boolean;
  readonly FunctionCode: string;
  readonly FunctionConfig: FunctionConfig;
  readonly FunctionMetadata?: FunctionMetadata;
  readonly Name: string;
  readonly Tags?: ReadonlyArray<Tag>;
}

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

/**
 * The AWSFunctionRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSFunctionRelationshipIssues = [];

export const AWSFunctionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cloudfront"),
  resource: Schema.Literal("function"),
});

/**
 * The AWSFunctionResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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

/**
 * The AWSFunction resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSFunction = Effect.fn("AWSFunction")(function* (input: {
  logicalId: string;
  props: AWSFunctionProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSFunctionPropsSchema)(input.props);

  yield* declaration.registerEntity(AWSFunctionResourceTypeSchema, {
    propsSchema: AWSFunctionPropsSchema,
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

// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:((?!\\d+)[0-9a-zA-Z-_]+))?$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("((?!^[0-9]+$)([a-zA-Z0-9-_]+))", "u"),
);

const ResourceInputAlternatives = Schema.Literals(["AWS_IAM", "NONE"]).annotate(
  {
    description:
      "Can be either AWS_IAM if the requests are authorized via IAM, or NONE if no authorization is configured on the Function URL.",
  },
);

const ResourceInputAlternatives_1 = Schema.Literals([
  "BUFFERED",
  "RESPONSE_STREAM",
]).annotate({
  description:
    "The invocation mode for the function's URL. Set to BUFFERED if you want to buffer responses before returning them to the client. Set to RESPONSE_STREAM if you want to stream responses, allowing faster time to first byte and larger response payload sizes. If not set, defaults to BUFFERED.",
});

const AllowHeaders = Schema.Array(
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(100).annotate({
    expected: "a value with a length of at most 100",
    identifier: "AllowHeaders",
  }),
);

const AllowMethods = Schema.Array(
  Schema.Literals(["GET", "PUT", "HEAD", "POST", "PATCH", "DELETE", "*"]),
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(6).annotate({
    expected: "a value with a length of at most 6",
    identifier: "AllowMethods",
  }),
);

const AllowOrigins = Schema.Array(
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(253)),
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(100).annotate({
    expected: "a value with a length of at most 100",
    identifier: "AllowOrigins",
  }),
);

const ExposeHeaders = Schema.Array(
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(100).annotate({
    expected: "a value with a length of at most 100",
    identifier: "ExposeHeaders",
  }),
);

const Cors = Schema.Struct({
  AllowCredentials: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether credentials are included in the CORS request.",
    }),
  ),
  AllowHeaders: Schema.optionalKey(AllowHeaders),
  AllowMethods: Schema.optionalKey(AllowMethods),
  AllowOrigins: Schema.optionalKey(AllowOrigins),
  ExposeHeaders: Schema.optionalKey(ExposeHeaders),
  MaxAge: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(86400),
    ),
  ),
}).annotate({ identifier: "Cors" });

export type AWSUrlProps = typeof AWSUrlPropsSchema.Type;

export const AWSUrlResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lambda",
  resource: "url",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["TargetFunctionArn"], ["Qualifier"]],
  },
  primaryIdentifier: ["/properties/FunctionArn"],
});

export const AWSUrlPropsSchema = annotateResourceSchema(
  Schema.Struct({
    TargetFunctionArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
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
          "The Amazon Resource Name (ARN) of the function associated with the Function URL.",
      }).check(resourcePattern_1),
    ]),
    Qualifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The alias qualifier for the target function. If TargetFunctionArn is unqualified then Qualifier must be passed.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_2,
      ),
    ),
    AuthType: ResourceInputAlternatives,
    InvokeMode: Schema.optionalKey(ResourceInputAlternatives_1),
    Cors: Schema.optionalKey(Cors),
  }),
  AWSUrlResourceSchema,
);

export type AWSUrlOutputs = typeof AWSUrlOutputsSchema.Type;

export const AWSUrlOutputsSchema = Schema.Struct({
  FunctionUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The generated url for this resource.",
    }),
  ),
  FunctionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The full Amazon Resource Name (ARN) of the function associated with the Function URL.",
    }).check(resourcePattern_1),
  ),
});

export type AWSUrlRequest = typeof AWSUrlRequestSchema.Type;

export const AWSUrlRequestSchema = Schema.Struct({
  TargetFunctionArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the function associated with the Function URL.",
  }).check(resourcePattern_1),
  Qualifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The alias qualifier for the target function. If TargetFunctionArn is unqualified then Qualifier must be passed.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  AuthType: ResourceInputAlternatives,
  InvokeMode: Schema.optionalKey(ResourceInputAlternatives_1),
  Cors: Schema.optionalKey(Cors),
});

export const AWSUrlResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("lambda"),
  resource: Schema.Literal("url"),
});

/**
 * The AWSUrlResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSUrlResource<Props = AWSUrlProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "lambda";
  readonly resource: "url";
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
        service: "lambda",
        resource: "url",
      },
    });
  }
  /**
   * The FunctionUrl getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get FunctionUrl(): Required<AWSUrlOutputs>["FunctionUrl"] {
    const value: Required<AWSUrlOutputs>["FunctionUrl"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "FunctionUrl",
        Schema.requiredKey(AWSUrlOutputsSchema.fields.FunctionUrl),
      );
    return value;
  }
  /**
   * The FunctionArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get FunctionArn(): Required<AWSUrlOutputs>["FunctionArn"] {
    const value: Required<AWSUrlOutputs>["FunctionArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "FunctionArn",
        Schema.requiredKey(AWSUrlOutputsSchema.fields.FunctionArn),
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
  output<Name extends keyof typeof AWSUrlOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUrlOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSUrlDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSUrlDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUrlResource<Props> {
  const resource: AWSUrlResource<Props> = new AWSUrlResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSUrl = Effect.fn("AWSUrl")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSUrlProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSUrlPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSUrlResourceTypeSchema, {
    propsSchema: AWSUrlPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSUrlRequestSchema,
    outputsSchema: AWSUrlOutputsSchema,
    props,
  });
  const resource: AWSUrlResource = createAWSUrlDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});

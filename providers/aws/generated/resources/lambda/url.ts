// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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
type ResourceInputAlternatives = "AWS_IAM" | "NONE";
const ResourceInputAlternatives = Schema.Literals(["AWS_IAM", "NONE"]).annotate(
  {
    description:
      "Can be either AWS_IAM if the requests are authorized via IAM, or NONE if no authorization is configured on the Function URL.",
  },
);
type ResourceInputAlternatives_1 = "BUFFERED" | "RESPONSE_STREAM";
const ResourceInputAlternatives_1 = Schema.Literals([
  "BUFFERED",
  "RESPONSE_STREAM",
]).annotate({
  description:
    "The invocation mode for the function's URL. Set to BUFFERED if you want to buffer responses before returning them to the client. Set to RESPONSE_STREAM if you want to stream responses, allowing faster time to first byte and larger response payload sizes. If not set, defaults to BUFFERED.",
});
type AllowHeaders = globalThis.ReadonlyArray<string>;
const AllowHeaders = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
)
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxLength(100).annotate({
      expected: "a value with a length of at most 100",
      identifier: "AllowHeaders",
    }),
  );
type AllowMethods = globalThis.ReadonlyArray<
  "GET" | "PUT" | "HEAD" | "POST" | "PATCH" | "DELETE" | "*"
>;
const AllowMethods = Schema.Array(
  Schema.Literals(["GET", "PUT", "HEAD", "POST", "PATCH", "DELETE", "*"]),
)
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxLength(6).annotate({
      expected: "a value with a length of at most 6",
      identifier: "AllowMethods",
    }),
  );
type AllowOrigins = globalThis.ReadonlyArray<string>;
const AllowOrigins = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(253).annotate({
      expected: "a string with at most 253 code points",
    }),
  ),
)
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxLength(100).annotate({
      expected: "a value with a length of at most 100",
      identifier: "AllowOrigins",
    }),
  );
type ExposeHeaders = globalThis.ReadonlyArray<string>;
const ExposeHeaders = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
)
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxLength(100).annotate({
      expected: "a value with a length of at most 100",
      identifier: "ExposeHeaders",
    }),
  );
interface Cors {
  readonly AllowCredentials?: boolean;
  readonly AllowHeaders?: AllowHeaders;
  readonly AllowMethods?: AllowMethods;
  readonly AllowOrigins?: AllowOrigins;
  readonly ExposeHeaders?: ExposeHeaders;
  readonly MaxAge?: number;
}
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
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
  ),
}).annotate({ identifier: "Cors" });
export interface AWSUrlProps {
  readonly TargetFunctionArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | string;
  readonly Qualifier?: string;
  readonly AuthType: ResourceInputAlternatives;
  readonly InvokeMode?: ResourceInputAlternatives_1;
  readonly Cors?: Cors;
}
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
      }).check(
        resourcePattern_1.annotate({
          expected:
            "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:((?!\\d+)[0-9a-zA-Z-_]+))?$",
        }),
      ),
    ]),
    Qualifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The alias qualifier for the target function. If TargetFunctionArn is unqualified then Qualifier must be passed.",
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
          resourcePattern_2.annotate({
            expected:
              "a string matching the RegExp ((?!^[0-9]+$)([a-zA-Z0-9-_]+))",
          }),
        ),
    ),
    AuthType: ResourceInputAlternatives,
    InvokeMode: Schema.optionalKey(ResourceInputAlternatives_1),
    Cors: Schema.optionalKey(Cors),
  }),
  AWSUrlResourceSchema,
);
export interface AWSUrlOutputs {
  readonly FunctionUrl?: string;
  readonly FunctionArn?: string;
}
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
    }).check(
      resourcePattern_1.annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:((?!\\d+)[0-9a-zA-Z-_]+))?$",
      }),
    ),
  ),
});
export interface AWSUrlRequest {
  readonly TargetFunctionArn: string;
  readonly Qualifier?: string;
  readonly AuthType: ResourceInputAlternatives;
  readonly InvokeMode?: ResourceInputAlternatives_1;
  readonly Cors?: Cors;
}
export const AWSUrlRequestSchema = Schema.Struct({
  TargetFunctionArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the function associated with the Function URL.",
  }).check(
    resourcePattern_1.annotate({
      expected:
        "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:((?!\\d+)[0-9a-zA-Z-_]+))?$",
    }),
  ),
  Qualifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The alias qualifier for the target function. If TargetFunctionArn is unqualified then Qualifier must be passed.",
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
        resourcePattern_2.annotate({
          expected:
            "a string matching the RegExp ((?!^[0-9]+$)([a-zA-Z0-9-_]+))",
        }),
      ),
  ),
  AuthType: ResourceInputAlternatives,
  InvokeMode: Schema.optionalKey(ResourceInputAlternatives_1),
  Cors: Schema.optionalKey(Cors),
});
/**
 * The AWSUrlRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSUrlRelationshipIssues = [];
export const AWSUrlResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("lambda"),
  resource: Schema.Literal("url"),
});
/**
 * The AWSUrlResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSUrl resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSUrl = Effect.fn("AWSUrl")(function* (input: {
  logicalId: string;
  props: AWSUrlProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSUrlPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSUrlResourceTypeSchema, {
    propsSchema: AWSUrlPropsSchema,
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

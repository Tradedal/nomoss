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

/**
 * The AWSUrlResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUrlResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lambda"),
  resource: Schema.tag("url"),
});

/**
 * The AWSUrlResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUrlResource<Props = AWSUrlProps> extends ResourceDeclaration<
  typeof AWSUrlResourceTypeSchema.Type,
  Props
> {
  /**
   * The FunctionUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FunctionUrl() {
    return this.readOutput(
      "FunctionUrl",
      Schema.requiredKey(AWSUrlOutputsSchema.fields.FunctionUrl),
    );
  }
  /**
   * The FunctionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FunctionArn() {
    return this.readOutput(
      "FunctionArn",
      Schema.requiredKey(AWSUrlOutputsSchema.fields.FunctionArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUrlOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSUrlOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUrlDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUrlDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSUrlResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUrlResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUrlResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUrlResource(fields);
}

/**
 * The AWSUrl function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUrl = Effect.fn("AWSUrl")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUrlProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSUrlPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSUrlResourceTypeSchema, {
    propsSchema: AWSUrlPropsSchema,
    requestSchema: AWSUrlRequestSchema,
    outputsSchema: AWSUrlOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSUrlResource = createAWSUrlDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

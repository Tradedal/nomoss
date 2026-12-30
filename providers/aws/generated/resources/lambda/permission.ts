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
  new globalThis.RegExp("^(lambda:[*]|lambda:[a-zA-Z]+|[*])$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals(["AWS_IAM", "NONE"]).annotate(
  {
    description:
      "The type of authentication that your function URL uses. Set to ``AWS_IAM`` if you want to restrict access to authenticated users only. Set to ``NONE`` if you want to bypass IAM authentication to create a public endpoint. For more information, see [Control access to Lambda function URLs](https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html).",
  },
);

export type AWSPermissionProps = typeof AWSPermissionPropsSchema.Type;

export const AWSPermissionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lambda",
  resource: "permission",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["FunctionName"],
      ["FunctionUrlAuthType"],
      ["InvokedViaFunctionUrl"],
      ["SourceAccount"],
      ["SourceArn"],
      ["Principal"],
      ["PrincipalOrgID"],
      ["Action"],
      ["EventSourceToken"],
    ],
  },
  primaryIdentifier: ["/properties/FunctionName", "/properties/Id"],
});

export const AWSPermissionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Action: Schema.String.annotate({
      description:
        "The action that the principal can use on the function. For example, ``lambda:InvokeFunction`` or ``lambda:GetFunction``.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
    EventSourceToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "For Alexa Smart Home functions, a token that the invoker must supply.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_2,
      ),
    ),
    FunctionName: Schema.Union([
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("alias"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("version"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FunctionArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name or ARN of the Lambda function, version, or alias.\n  **Name formats**\n +  *Function name* – ``my-function`` (name-only), ``my-function:v1`` (with alias).\n  +  *Function ARN* – ``arn:aws:lambda:us-west-2:123456789012:function:my-function``.\n  +  *Partial ARN* – ``123456789012:function:my-function``.\n\n You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        resourcePattern_3,
      ),
    ]),
    FunctionUrlAuthType: Schema.optionalKey(ResourceInputAlternatives),
    InvokedViaFunctionUrl: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the permission applies when the function is invoked through a function URL.",
      }),
    ),
    Principal: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("user"),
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
          "The AWS-service, AWS-account, IAM user, or IAM role that invokes the function. If you specify a service, use ``SourceArn`` or ``SourceAccount`` to limit who can invoke the function through that service.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_4,
      ),
    ]),
    PrincipalOrgID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The identifier for your organization in AOlong. Use this to grant permissions to all the AWS-accounts under this organization.",
      }).check(
        Schema.isMinCodePoints(12),
        Schema.isMaxCodePoints(34),
        resourcePattern_5,
      ),
    ),
    SourceAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "For AWS-service, the ID of the AWS-account that owns the resource. Use this together with ``SourceArn`` to ensure that the specified account owns the resource. It is possible for an Amazon S3 bucket to be deleted by its owner and recreated by another account.",
      }).check(
        Schema.isMinCodePoints(12),
        Schema.isMaxCodePoints(12),
        resourcePattern_6,
      ),
    ),
    SourceArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("events"),
              resource: Schema.Literal("rule"),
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
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("s3"),
              resource: Schema.Literal("bucket"),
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
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("sqs"),
              resource: Schema.Literal("queue"),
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
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("sns"),
              resource: Schema.Literal("topic"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TopicArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iot"),
              resource: Schema.Literal("topicrule"),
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
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("logs"),
              resource: Schema.Literal("loggroup"),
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
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("cognito"),
              resource: Schema.Literal("userpool"),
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
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("kinesisfirehose"),
              resource: Schema.Literal("deliverystream"),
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
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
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
            "For AWS-services, the ARN of the AWS resource that invokes the function. For example, an Amazon S3 bucket or Amazon SNS topic.\n Note that Lambda configures the comparison using the ``StringLike`` operator.",
        }).check(
          Schema.isMinCodePoints(12),
          Schema.isMaxCodePoints(1024),
          resourcePattern_7,
        ),
      ]),
    ),
  }),
  AWSPermissionResourceSchema,
);

export type AWSPermissionOutputs = typeof AWSPermissionOutputsSchema.Type;

export const AWSPermissionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_4,
    ),
  ),
  FunctionName: Schema.String.annotate({
    description:
      "The name or ARN of the Lambda function, version, or alias.\n  **Name formats**\n +  *Function name* – ``my-function`` (name-only), ``my-function:v1`` (with alias).\n  +  *Function ARN* – ``arn:aws:lambda:us-west-2:123456789012:function:my-function``.\n  +  *Partial ARN* – ``123456789012:function:my-function``.\n\n You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(140),
    resourcePattern_3,
  ),
});

export type AWSPermissionRequest = typeof AWSPermissionRequestSchema.Type;

export const AWSPermissionRequestSchema = Schema.Struct({
  Action: Schema.String.annotate({
    description:
      "The action that the principal can use on the function. For example, ``lambda:InvokeFunction`` or ``lambda:GetFunction``.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  EventSourceToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For Alexa Smart Home functions, a token that the invoker must supply.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
  ),
  FunctionName: Schema.String.annotate({
    description:
      "The name or ARN of the Lambda function, version, or alias.\n  **Name formats**\n +  *Function name* – ``my-function`` (name-only), ``my-function:v1`` (with alias).\n  +  *Function ARN* – ``arn:aws:lambda:us-west-2:123456789012:function:my-function``.\n  +  *Partial ARN* – ``123456789012:function:my-function``.\n\n You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(140),
    resourcePattern_3,
  ),
  FunctionUrlAuthType: Schema.optionalKey(ResourceInputAlternatives),
  InvokedViaFunctionUrl: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the permission applies when the function is invoked through a function URL.",
    }),
  ),
  Principal: Schema.String.annotate({
    description:
      "The AWS-service, AWS-account, IAM user, or IAM role that invokes the function. If you specify a service, use ``SourceArn`` or ``SourceAccount`` to limit who can invoke the function through that service.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_4,
  ),
  PrincipalOrgID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier for your organization in AOlong. Use this to grant permissions to all the AWS-accounts under this organization.",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(34),
      resourcePattern_5,
    ),
  ),
  SourceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For AWS-service, the ID of the AWS-account that owns the resource. Use this together with ``SourceArn`` to ensure that the specified account owns the resource. It is possible for an Amazon S3 bucket to be deleted by its owner and recreated by another account.",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_6,
    ),
  ),
  SourceArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For AWS-services, the ARN of the AWS resource that invokes the function. For example, an Amazon S3 bucket or Amazon SNS topic.\n Note that Lambda configures the comparison using the ``StringLike`` operator.",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(1024),
      resourcePattern_7,
    ),
  ),
});

/**
 * The AWSPermissionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPermissionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lambda"),
  resource: Schema.tag("permission"),
});

/**
 * The AWSPermissionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPermissionResource<
  Props = AWSPermissionProps,
> extends ResourceDeclaration<
  typeof AWSPermissionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPermissionOutputsSchema.fields.Id),
    );
  }
  /**
   * The FunctionName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FunctionName() {
    return this.readOutput(
      "FunctionName",
      AWSPermissionOutputsSchema.fields.FunctionName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPermissionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPermissionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPermissionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPermissionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPermissionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPermissionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPermissionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPermissionResource(fields);
}

/**
 * The AWSPermission function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPermission = Effect.fn("AWSPermission")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPermissionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPermissionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPermissionResourceTypeSchema,
    {
      propsSchema: AWSPermissionPropsSchema,
      requestSchema: AWSPermissionRequestSchema,
      outputsSchema: AWSPermissionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPermissionResource = createAWSPermissionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const ThrottleSettings = Schema.Struct({
  BurstLimit: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
  ),
  RateLimit: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
  ),
}).annotate({
  description:
    "``ThrottleSettings`` is a property of the [AWS::ApiGateway::UsagePlan](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-usageplan.html) resource that specifies the overall request rate (average requests per second) and burst capacity when users call your REST APIs.",
  identifier: "ThrottleSettings",
});

const ResourceInputProperties = Schema.Record(
  Schema.String.check(resourcePattern_1),
  ThrottleSettings,
).annotate({ description: "" });

const ApiStage = Schema.Struct({
  ApiId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("restapi"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RestApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
  ),
  Stage: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("stage"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["StageName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
  ),
  Throttle: Schema.optionalKey(ResourceInputProperties),
}).annotate({ description: "", identifier: "ApiStage" });

const QuotaSettings = Schema.Struct({
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
  ),
  Offset: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
  ),
  Period: Schema.optionalKey(Schema.String.annotate({ description: "" })),
}).annotate({
  description:
    "``QuotaSettings`` is a property of the [AWS::ApiGateway::UsagePlan](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-usageplan.html) resource that specifies a target for the maximum number of requests users can make to your REST APIs.\n In some cases clients can exceed the targets that you set. Don’t rely on usage plans to control costs. Consider using [](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) to monitor costs and [](https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html) to manage API requests.",
  identifier: "QuotaSettings",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({ description: "" });

const ApiStage_1 = Schema.Struct({
  ApiId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Stage: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Throttle: Schema.optionalKey(ResourceInputProperties),
}).annotate({ description: "", identifier: "ApiStage_1" });

export type AWSUsagePlanProps = typeof AWSUsagePlanPropsSchema.Type;

export const AWSUsagePlanResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigateway",
  resource: "usageplan",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSUsagePlanPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApiStages: Schema.optionalKey(
      Schema.Array(ApiStage)
        .annotate({ description: "" })
        .check(Schema.isUnique()),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    Quota: Schema.optionalKey(QuotaSettings),
    Tags: Schema.optionalKey(ResourceInputItems),
    Throttle: Schema.optionalKey(ThrottleSettings),
    UsagePlanName: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
  }),
  AWSUsagePlanResourceSchema,
);

export type AWSUsagePlanOutputs = typeof AWSUsagePlanOutputsSchema.Type;

export const AWSUsagePlanOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSUsagePlanRequest = typeof AWSUsagePlanRequestSchema.Type;

export const AWSUsagePlanRequestSchema = Schema.Struct({
  ApiStages: Schema.optionalKey(
    Schema.Array(ApiStage_1)
      .annotate({ description: "" })
      .check(Schema.isUnique()),
  ),
  Description: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Quota: Schema.optionalKey(QuotaSettings),
  Tags: Schema.optionalKey(ResourceInputItems),
  Throttle: Schema.optionalKey(ThrottleSettings),
  UsagePlanName: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

/**
 * The AWSUsagePlanResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUsagePlanResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("usageplan"),
});

/**
 * The AWSUsagePlanResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUsagePlanResource<
  Props = AWSUsagePlanProps,
> extends ResourceDeclaration<
  typeof AWSUsagePlanResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSUsagePlanOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUsagePlanOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSUsagePlanOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUsagePlanDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUsagePlanDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUsagePlanResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUsagePlanResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUsagePlanResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUsagePlanResource(fields);
}

/**
 * The AWSUsagePlan function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUsagePlan = Effect.fn("AWSUsagePlan")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUsagePlanProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSUsagePlanPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUsagePlanResourceTypeSchema,
    {
      propsSchema: AWSUsagePlanPropsSchema,
      requestSchema: AWSUsagePlanRequestSchema,
      outputsSchema: AWSUsagePlanOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUsagePlanResource = createAWSUsagePlanDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

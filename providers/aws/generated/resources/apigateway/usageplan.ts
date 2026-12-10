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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));
interface ThrottleSettings {
  readonly BurstLimit?: number;
  readonly RateLimit?: number;
}
const ThrottleSettings = Schema.Struct({
  BurstLimit: Schema.optionalKey(
    Schema.Number.annotate({ description: "" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  RateLimit: Schema.optionalKey(
    Schema.Number.annotate({ description: "" })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({
  description:
    "``ThrottleSettings`` is a property of the [AWS::ApiGateway::UsagePlan](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-usageplan.html) resource that specifies the overall request rate (average requests per second) and burst capacity when users call your REST APIs.",
  identifier: "ThrottleSettings",
});
interface ResourceInputProperties {
  readonly [x: string]: ThrottleSettings;
}
const ResourceInputProperties = Schema.Record(
  Schema.String.check(
    resourcePattern_1.annotate({ expected: "a string matching the RegExp .*" }),
  ),
  ThrottleSettings,
).annotate({ description: "" });
interface ApiStage {
  readonly ApiId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "restapi";
      }>
    | string;
  readonly Stage?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "stage";
      }>
    | string;
  readonly Throttle?: ResourceInputProperties;
}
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
interface QuotaSettings {
  readonly Limit?: number;
  readonly Offset?: number;
  readonly Period?: string;
}
const QuotaSettings = Schema.Struct({
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ description: "" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  Offset: Schema.optionalKey(
    Schema.Number.annotate({ description: "" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  Period: Schema.optionalKey(Schema.String.annotate({ description: "" })),
}).annotate({
  description:
    "``QuotaSettings`` is a property of the [AWS::ApiGateway::UsagePlan](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-usageplan.html) resource that specifies a target for the maximum number of requests users can make to your REST APIs.\n In some cases clients can exceed the targets that you set. Don’t rely on usage plans to control costs. Consider using [](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) to monitor costs and [](https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html) to manage API requests.",
  identifier: "QuotaSettings",
});
interface Tag {
  readonly Key: string;
  readonly Value: string;
}
const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.",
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
    ),
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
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
    ),
}).annotate({
  description:
    "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});
type ResourceInputItems = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems = Schema.Array(Tag).annotate({ description: "" });
interface ApiStage_1 {
  readonly ApiId?: string;
  readonly Stage?: string;
  readonly Throttle?: ResourceInputProperties;
}
const ApiStage_1 = Schema.Struct({
  ApiId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Stage: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Throttle: Schema.optionalKey(ResourceInputProperties),
}).annotate({ description: "", identifier: "ApiStage_1" });
export interface AWSUsagePlanProps {
  readonly ApiStages?: globalThis.ReadonlyArray<ApiStage>;
  readonly Description?: string;
  readonly Quota?: QuotaSettings;
  readonly Tags?: ResourceInputItems;
  readonly Throttle?: ThrottleSettings;
  readonly UsagePlanName?: string;
}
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
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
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
export interface AWSUsagePlanOutputs {
  readonly Id?: string;
}
export const AWSUsagePlanOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSUsagePlanRequest {
  readonly ApiStages?: globalThis.ReadonlyArray<ApiStage_1>;
  readonly Description?: string;
  readonly Quota?: QuotaSettings;
  readonly Tags?: ResourceInputItems;
  readonly Throttle?: ThrottleSettings;
  readonly UsagePlanName?: string;
}
export const AWSUsagePlanRequestSchema = Schema.Struct({
  ApiStages: Schema.optionalKey(
    Schema.Array(ApiStage_1)
      .annotate({ description: "" })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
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
 * The AWSUsagePlanRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSUsagePlanRelationshipIssues = [];
export const AWSUsagePlanResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("usageplan"),
});
/**
 * The AWSUsagePlanResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSUsagePlanResource<
  Props = AWSUsagePlanProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "usageplan";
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
        service: "apigateway",
        resource: "usageplan",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSUsagePlanOutputs>["Id"] {
    const value: Required<AWSUsagePlanOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSUsagePlanOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSUsagePlanOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUsagePlanOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSUsagePlanDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUsagePlanResource<Props> {
  const resource: AWSUsagePlanResource<Props> = new AWSUsagePlanResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSUsagePlan resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSUsagePlan = Effect.fn("AWSUsagePlan")(function* (input: {
  logicalId: string;
  props: AWSUsagePlanProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSUsagePlanPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSUsagePlanResourceTypeSchema, {
    propsSchema: AWSUsagePlanPropsSchema,
    requestSchema: AWSUsagePlanRequestSchema,
    outputsSchema: AWSUsagePlanOutputsSchema,
    props,
  });
  const resource: AWSUsagePlanResource = createAWSUsagePlanDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});

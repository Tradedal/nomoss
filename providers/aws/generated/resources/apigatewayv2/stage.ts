// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const AccessLogSettings = Schema.Struct({
  Format: Schema.optionalKey(Schema.String),
  DestinationArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AccessLogSettings" });

const RouteSettings = Schema.Struct({
  LoggingLevel: Schema.optionalKey(Schema.String),
  DataTraceEnabled: Schema.optionalKey(Schema.Boolean),
  ThrottlingBurstLimit: Schema.optionalKey(Schema.Int),
  DetailedMetricsEnabled: Schema.optionalKey(Schema.Boolean),
  ThrottlingRateLimit: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "RouteSettings" });

export type AWSStageProps = typeof AWSStagePropsSchema.Type;

export const AWSStageResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigatewayv2",
  resource: "stage",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["StageName"], ["ApiId"]],
  },
  primaryIdentifier: ["/properties/ApiId", "/properties/StageName"],
});

export const AWSStagePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ClientCertificateId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.",
      }),
    ),
    DeploymentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The deployment identifier for the API stage. Can't be updated if autoDeploy is enabled.",
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description for the API stage.",
      }),
    ),
    AutoDeploy: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether updates to an API automatically trigger a new deployment. The default value is false.",
      }),
    ),
    AccessLogSettings: Schema.optionalKey(AccessLogSettings),
    RouteSettings: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description: "Route settings for the stage.",
      }),
    ),
    StageName: Schema.String.annotate({
      description:
        "The stage name. Stage names can contain only alphanumeric characters, hyphens, and underscores, or be $default. Maximum length is 128 characters.",
    }),
    StageVariables: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "A map that defines the stage variables for a Stage. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&=,]+.",
      }),
    ),
    ApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigatewayv2"),
            resource: Schema.Literal("api"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The API identifier." }),
    ]),
    DefaultRouteSettings: Schema.optionalKey(RouteSettings),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "The collection of tags. Each tag element is associated with a given resource.",
      }),
    ),
  }),
  AWSStageResourceSchema,
);

export type AWSStageOutputs = typeof AWSStageOutputsSchema.Type;

export const AWSStageOutputsSchema = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
  StageName: Schema.String.annotate({
    description:
      "The stage name. Stage names can contain only alphanumeric characters, hyphens, and underscores, or be $default. Maximum length is 128 characters.",
  }),
});

export type AWSStageRequest = typeof AWSStageRequestSchema.Type;

export const AWSStageRequestSchema = Schema.Struct({
  ClientCertificateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.",
    }),
  ),
  DeploymentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The deployment identifier for the API stage. Can't be updated if autoDeploy is enabled.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description for the API stage.",
    }),
  ),
  AutoDeploy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether updates to an API automatically trigger a new deployment. The default value is false.",
    }),
  ),
  AccessLogSettings: Schema.optionalKey(AccessLogSettings),
  RouteSettings: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "Route settings for the stage." }),
  ),
  StageName: Schema.String.annotate({
    description:
      "The stage name. Stage names can contain only alphanumeric characters, hyphens, and underscores, or be $default. Maximum length is 128 characters.",
  }),
  StageVariables: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "A map that defines the stage variables for a Stage. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&=,]+.",
    }),
  ),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
  DefaultRouteSettings: Schema.optionalKey(RouteSettings),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The collection of tags. Each tag element is associated with a given resource.",
    }),
  ),
});

export const AWSStageResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("stage"),
});

/**
 * The AWSStageResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSStageResource<Props = AWSStageProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "stage";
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
        service: "apigatewayv2",
        resource: "stage",
      },
    });
  }
  /**
   * The ApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ApiId(): Required<AWSStageOutputs>["ApiId"] {
    const value: Required<AWSStageOutputs>["ApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiId",
        AWSStageOutputsSchema.fields.ApiId,
      );
    return value;
  }
  /**
   * The StageName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get StageName(): Required<AWSStageOutputs>["StageName"] {
    const value: Required<AWSStageOutputs>["StageName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "StageName",
        AWSStageOutputsSchema.fields.StageName,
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
  output<Name extends keyof typeof AWSStageOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSStageOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSStageDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSStageDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStageResource<Props> {
  const resource: AWSStageResource<Props> = new AWSStageResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSStage = Effect.fn("AWSStage")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSStageProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSStagePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSStageResourceTypeSchema, {
    propsSchema: AWSStagePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSStageRequestSchema,
    outputsSchema: AWSStageOutputsSchema,
    props,
  });
  const resource: AWSStageResource = createAWSStageDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});

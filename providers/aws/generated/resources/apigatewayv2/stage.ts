// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

/**
 * The AWSStageResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStageResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigatewayv2"),
  resource: Schema.tag("stage"),
});

/**
 * The AWSStageResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStageResource<
  Props = AWSStageProps,
> extends ResourceDeclaration<typeof AWSStageResourceTypeSchema.Type, Props> {
  /**
   * The ApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApiId() {
    return this.readOutput("ApiId", AWSStageOutputsSchema.fields.ApiId);
  }
  /**
   * The StageName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StageName() {
    return this.readOutput("StageName", AWSStageOutputsSchema.fields.StageName);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStageOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSStageOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStageDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStageDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSStageResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStageResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStageResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStageResource(fields);
}

/**
 * The AWSStage function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStage = Effect.fn("AWSStage")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStageProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStagePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSStageResourceTypeSchema, {
    propsSchema: AWSStagePropsSchema,
    requestSchema: AWSStageRequestSchema,
    outputsSchema: AWSStageOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSStageResource = createAWSStageDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

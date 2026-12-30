// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const AppSyncRuntime = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name of the runtime to use. Currently, the only allowed value is APPSYNC_JS.",
  }),
  RuntimeVersion: Schema.String.annotate({
    description:
      "The version of the runtime to use. Currently, the only allowed version is 1.0.0.",
  }),
}).annotate({
  description:
    "Describes a runtime used by an AWS AppSync pipeline resolver or AWS AppSync function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.",
  identifier: "AppSyncRuntime",
});

const LambdaConflictHandlerConfig = Schema.Struct({
  LambdaConflictHandlerArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the Lambda function to use as the Conflict Handler.",
    }),
  ),
}).annotate({
  description:
    "The LambdaConflictHandlerConfig when configuring LAMBDA as the Conflict Handler.",
  identifier: "LambdaConflictHandlerConfig",
});

const SyncConfig = Schema.Struct({
  ConflictDetection: Schema.String.annotate({
    description: "The Conflict Detection strategy to use.",
  }),
  ConflictHandler: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Conflict Resolution strategy to perform in the event of a conflict.",
    }),
  ),
  LambdaConflictHandlerConfig: Schema.optionalKey(LambdaConflictHandlerConfig),
}).annotate({
  description:
    "Describes a Sync configuration for a resolver. Specifies which Conflict Detection strategy and Resolution strategy to use when the resolver is invoked.",
  identifier: "SyncConfig",
});

export type AWSFunctionConfigurationProps =
  typeof AWSFunctionConfigurationPropsSchema.Type;

export const AWSFunctionConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appsync",
    resource: "functionconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApiId"]],
    },
    stableOutputsOnUpdate: ["FunctionId", "FunctionArn"],
    primaryIdentifier: ["/properties/FunctionArn"],
  });

export const AWSFunctionConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("graphqlapi"),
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
      Schema.String.annotate({
        description:
          "The AWS AppSync GraphQL API that you want to attach using this function.",
      }),
    ]),
    Code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The resolver code that contains the request and response functions. When code is used, the runtime is required. The runtime value must be APPSYNC_JS.",
      }),
    ),
    CodeS3Location: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Amazon S3 endpoint (where the code is located??).",
      }),
    ),
    DataSourceName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("datasource"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Name"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The name of data source this function will attach.",
      }),
    ]),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "The function description." }),
    ),
    FunctionVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The version of the request mapping template. Currently, only the 2018-05-29 version of the template is supported.",
      }),
    ),
    MaxBatchSize: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum number of resolver request inputs that will be sent to a single AWS Lambda function in a BatchInvoke operation.",
      }).check(Schema.isInt()),
    ),
    Name: Schema.String.annotate({ description: "The name of the function." }),
    RequestMappingTemplate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Function request mapping template. Functions support only the 2018-05-29 version of the request mapping template.",
      }),
    ),
    RequestMappingTemplateS3Location: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Describes a Sync configuration for a resolver. Contains information on which Conflict Detection, as well as Resolution strategy, should be performed when the resolver is invoked.",
      }),
    ),
    ResponseMappingTemplate: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Function response mapping template.",
      }),
    ),
    ResponseMappingTemplateS3Location: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The location of a response mapping template in an Amazon S3 bucket. Use this if you want to provision with a template file in Amazon S3 rather than embedding it in your CloudFormation template.",
      }),
    ),
    Runtime: Schema.optionalKey(AppSyncRuntime),
    SyncConfig: Schema.optionalKey(SyncConfig),
  }),
  AWSFunctionConfigurationResourceSchema,
);

export type AWSFunctionConfigurationOutputs =
  typeof AWSFunctionConfigurationOutputsSchema.Type;

export const AWSFunctionConfigurationOutputsSchema = Schema.Struct({
  FunctionArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN for the function generated by the service",
    }),
  ),
  FunctionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier for the function generated by the service",
    }),
  ),
});

export type AWSFunctionConfigurationRequest =
  typeof AWSFunctionConfigurationRequestSchema.Type;

export const AWSFunctionConfigurationRequestSchema = Schema.Struct({
  ApiId: Schema.String.annotate({
    description:
      "The AWS AppSync GraphQL API that you want to attach using this function.",
  }),
  Code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The resolver code that contains the request and response functions. When code is used, the runtime is required. The runtime value must be APPSYNC_JS.",
    }),
  ),
  CodeS3Location: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon S3 endpoint (where the code is located??).",
    }),
  ),
  DataSourceName: Schema.String.annotate({
    description: "The name of data source this function will attach.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The function description." }),
  ),
  FunctionVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of the request mapping template. Currently, only the 2018-05-29 version of the template is supported.",
    }),
  ),
  MaxBatchSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of resolver request inputs that will be sent to a single AWS Lambda function in a BatchInvoke operation.",
    }).check(Schema.isInt()),
  ),
  Name: Schema.String.annotate({ description: "The name of the function." }),
  RequestMappingTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Function request mapping template. Functions support only the 2018-05-29 version of the request mapping template.",
    }),
  ),
  RequestMappingTemplateS3Location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Describes a Sync configuration for a resolver. Contains information on which Conflict Detection, as well as Resolution strategy, should be performed when the resolver is invoked.",
    }),
  ),
  ResponseMappingTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Function response mapping template.",
    }),
  ),
  ResponseMappingTemplateS3Location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The location of a response mapping template in an Amazon S3 bucket. Use this if you want to provision with a template file in Amazon S3 rather than embedding it in your CloudFormation template.",
    }),
  ),
  Runtime: Schema.optionalKey(AppSyncRuntime),
  SyncConfig: Schema.optionalKey(SyncConfig),
});

/**
 * The AWSFunctionConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFunctionConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appsync"),
  resource: Schema.tag("functionconfiguration"),
});

/**
 * The AWSFunctionConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFunctionConfigurationResource<
  Props = AWSFunctionConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSFunctionConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The FunctionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FunctionArn() {
    return this.readOutput(
      "FunctionArn",
      Schema.requiredKey(
        AWSFunctionConfigurationOutputsSchema.fields.FunctionArn,
      ),
    );
  }
  /**
   * The FunctionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FunctionId() {
    return this.readOutput(
      "FunctionId",
      Schema.requiredKey(
        AWSFunctionConfigurationOutputsSchema.fields.FunctionId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSFunctionConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSFunctionConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSFunctionConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFunctionConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFunctionConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFunctionConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFunctionConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFunctionConfigurationResource(fields);
}

/**
 * The AWSFunctionConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFunctionConfiguration = Effect.fn("AWSFunctionConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSFunctionConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSFunctionConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSFunctionConfigurationResourceTypeSchema,
      {
        propsSchema: AWSFunctionConfigurationPropsSchema,
        requestSchema: AWSFunctionConfigurationRequestSchema,
        outputsSchema: AWSFunctionConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSFunctionConfigurationResource =
      createAWSFunctionConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

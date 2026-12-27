import * as Api from "@nomoss/aws-sdk/appsync/schemas";
import { makeS3Client } from "@nomoss/aws-sdk/s3";
import {
  Effect,
  Option,
  Predicate,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { resourceRequest } from "../resourceRequest.js";
import { AppSyncFailure } from "./resource.js";

// The registry capitalizes each nested member. Keep provider map keys
// such as environment variable names unchanged.
// See refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json
// (CreateGraphqlApiRequest, EventConfig) and refs/effect/packages/effect/src/Schema.ts (encodeKeys).
const authorizers = {
  openIDConnectConfig: Schema.optionalKey(
    resourceRequest(Api.OpenIDConnectConfig),
  ),
  lambdaAuthorizerConfig: Schema.optionalKey(
    resourceRequest(Api.LambdaAuthorizerConfig),
  ),
};
const additional = resourceRequest(
  Api.AdditionalAuthenticationProvider.mapFields(
    Struct.assign({
      ...authorizers,
      userPoolConfig: Schema.optionalKey(
        resourceRequest(Api.CognitoUserPoolConfig),
      ),
    }),
  ),
);
export const graphql = resourceRequest(
  Api.CreateGraphqlApiRequest.mapFields(
    Struct.assign({
      ...authorizers,
      userPoolConfig: Schema.optionalKey(resourceRequest(Api.UserPoolConfig)),
      logConfig: Schema.optionalKey(resourceRequest(Api.LogConfig)),
      enhancedMetricsConfig: Schema.optionalKey(
        resourceRequest(Api.EnhancedMetricsConfig),
      ),
      additionalAuthenticationProviders: Schema.optionalKey(
        Schema.Array(additional),
      ),
    }),
  ),
);

const provider = resourceRequest(
  Api.AuthProvider.mapFields(
    Struct.assign({
      ...authorizers,
      cognitoConfig: Schema.optionalKey(resourceRequest(Api.CognitoConfig)),
    }),
  ),
);
const modes = Schema.Array(resourceRequest(Api.AuthMode));
const eventConfig = resourceRequest(
  Api.EventConfig.mapFields(
    Struct.assign({
      authProviders: Schema.Array(provider),
      connectionAuthModes: modes,
      defaultPublishAuthModes: modes,
      defaultSubscribeAuthModes: modes,
      logConfig: Schema.optionalKey(resourceRequest(Api.EventLogConfig)),
    }),
  ),
);
export const events = resourceRequest(
  Api.CreateApiRequest.mapFields(Struct.assign({ eventConfig })),
);

const integration = resourceRequest(
  Api.Integration.mapFields(
    Struct.assign({
      lambdaConfig: Schema.optionalKey(resourceRequest(Api.LambdaConfig)),
    }),
  ),
);
const handler = Schema.optionalKey(
  resourceRequest(Api.HandlerConfig.mapFields(Struct.assign({ integration }))),
);
const handlers = resourceRequest(
  Api.HandlerConfigs.mapFields(
    Struct.assign({
      onPublish: handler,
      onSubscribe: handler,
    }),
  ),
);
export const channel = resourceRequest(
  Api.CreateChannelNamespaceRequest.mapFields(
    Struct.assign({
      publishAuthModes: Schema.optionalKey(modes),
      subscribeAuthModes: Schema.optionalKey(modes),
      handlerConfigs: Schema.optionalKey(handlers),
    }),
  ),
);

const authorization = resourceRequest(
  Api.AuthorizationConfig.mapFields(
    Struct.assign({
      awsIamConfig: Schema.optionalKey(resourceRequest(Api.AwsIamConfig)),
    }),
  ),
);

// CloudFormation expresses both retention periods as strings. AppSync accepts
// whole minutes and defaults both versioning and caller credentials to false.
// Sending those defaults also turns either option off when the stack drops it.
// See refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-appsync-datasource.json
// (DeltaSyncConfig), refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json
// (DynamodbDataSourceConfig) and refs/effect/packages/effect/src/Schema.ts
// (NumberFromString and withDecodingDefaultKey).
const minutes = Schema.NumberFromString.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
);
const deltaSync = resourceRequest(
  Api.DeltaSyncConfig.mapFields(
    Struct.assign({ baseTableTTL: minutes, deltaSyncTableTTL: minutes }),
  ),
);
const disabled = Schema.withDecodingDefaultKey<typeof Schema.Boolean>(
  Effect.succeed(false),
)(Schema.Boolean);
const dynamodb = resourceRequest(
  Api.DynamodbDataSourceConfig.mapFields(
    Struct.assign({
      deltaSyncConfig: Schema.optionalKey(deltaSync),
      useCallerCredentials: disabled,
      versioned: disabled,
    }),
  ),
);

export const dataSource = resourceRequest(
  Api.CreateDataSourceRequest.mapFields(
    Struct.assign({
      dynamodbConfig: Schema.optionalKey(dynamodb),
      httpConfig: Schema.optionalKey(
        resourceRequest(
          Api.HttpDataSourceConfig.mapFields(
            Struct.assign({
              authorizationConfig: Schema.optionalKey(authorization),
            }),
          ),
        ),
      ),
      relationalDatabaseConfig: Schema.optionalKey(
        resourceRequest(
          Api.RelationalDatabaseDataSourceConfig.mapFields(
            Struct.assign({
              rdsHttpEndpointConfig: Schema.optionalKey(
                resourceRequest(Api.RdsHttpEndpointConfig),
              ),
            }),
          ),
        ),
      ),
      lambdaConfig: Schema.optionalKey(
        resourceRequest(Api.LambdaDataSourceConfig),
      ),
      elasticsearchConfig: Schema.optionalKey(
        resourceRequest(Api.ElasticsearchDataSourceConfig),
      ),
      openSearchServiceConfig: Schema.optionalKey(
        resourceRequest(Api.OpenSearchServiceDataSourceConfig),
      ),
      eventBridgeConfig: Schema.optionalKey(
        resourceRequest(Api.EventBridgeDataSourceConfig),
      ),
    }),
  ),
  { dynamodbConfig: "DynamoDBConfig" },
);

const program = {
  runtime: Schema.optionalKey(resourceRequest(Api.AppSyncRuntime)),
  syncConfig: Schema.optionalKey(
    resourceRequest(
      Api.SyncConfig.mapFields(
        Struct.assign({
          lambdaConflictHandlerConfig: Schema.optionalKey(
            resourceRequest(Api.LambdaConflictHandlerConfig),
          ),
        }),
      ),
    ),
  ),
};
export const resolver = resourceRequest(
  Api.CreateResolverRequest.mapFields(
    Struct.assign({
      ...program,
      cachingConfig: Schema.optionalKey(resourceRequest(Api.CachingConfig)),
      pipelineConfig: Schema.optionalKey(resourceRequest(Api.PipelineConfig)),
    }),
  ),
);
export const functionConfiguration = resourceRequest(
  Api.CreateFunctionRequest.mapFields(Struct.assign(program)),
);

export const sourceApi = resourceRequest(
  Api.AssociateSourceGraphqlApiRequest.mapFields(
    Struct.assign({
      sourceApiAssociationConfig: Schema.optionalKey(
        resourceRequest(Api.SourceApiAssociationConfig),
      ),
    }),
  ),
);

/**
 * AppSync accepts inline text for a schema, JavaScript handler or mapping
 * template. Resolve an S3 declaration before the write so the same text
 * can confirm the provider's response.
 *
 * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (StartSchemaCreationRequest, CreateResolverRequest)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (decodeText and mkString)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (URLFromString and StringFromUriComponent)
 */
export const appSyncText = Effect.gen(function* () {
  const s3 = yield* makeS3Client;
  const download = Effect.fnUntraced(function* (url: string, inline?: string) {
    const uri = yield* Schema.decodeEffect(Schema.URLFromString)(url).pipe(
      Effect.filterOrFail(
        (uri) =>
          inline === undefined &&
          uri.protocol === "s3:" &&
          uri.hostname.length > 0 &&
          uri.pathname.length > 1,
        () =>
          new AppSyncFailure({
            message: "Choose inline text or one s3://bucket/key location.",
          }),
      ),
    );
    const Key = yield* Schema.decodeEffect(Schema.StringFromUriComponent)(
      uri.pathname.substring(1),
    );
    const { Body } = yield* s3.getObject({ Bucket: uri.hostname, Key });

    return yield* Body.pipe(Stream.decodeText(), Stream.mkString);
  }, Effect.scoped);

  const source = (inline?: string, location?: string) =>
    Option.match(Option.fromUndefinedOr(location), {
      onNone: () => Effect.succeed(inline),
      onSome: (url) => download(url, inline),
    });

  const templates = Effect.fnUntraced(function* (props: {
    readonly Code?: string;
    readonly CodeS3Location?: string;
    readonly RequestMappingTemplate?: string;
    readonly RequestMappingTemplateS3Location?: string;
    readonly ResponseMappingTemplate?: string;
    readonly ResponseMappingTemplateS3Location?: string;
  }) {
    const Code = yield* source(props.Code, props.CodeS3Location);
    const RequestMappingTemplate = yield* source(
      props.RequestMappingTemplate,
      props.RequestMappingTemplateS3Location,
    );
    const ResponseMappingTemplate = yield* source(
      props.ResponseMappingTemplate,
      props.ResponseMappingTemplateS3Location,
    );

    return Struct.assign(
      props,
      Record.filter(
        { Code, RequestMappingTemplate, ResponseMappingTemplate },
        Predicate.isNotUndefined,
      ),
    );
  });

  return { source, templates };
});

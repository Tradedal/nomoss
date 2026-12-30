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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[^/][^\\u0000-\\u001f]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[-a-z0-9]*:quicksight:[-a-z0-9]*:[0-9]{12}:oauthclientapplication\\/.+",
    "u",
  ),
);

const IdentityProviderVpcConnectionProperties = Schema.Struct({
  VpcConnectionArn: Schema.String,
}).annotate({ identifier: "IdentityProviderVpcConnectionProperties" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  OAuthClientApplicationId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  OAuthClientAuthenticationType: Schema.Literal("TOKEN"),
  ClientId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  OAuthTokenEndpointUrl: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  OAuthAuthorizationEndpointUrl: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  OAuthScopes: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ),
  DataSourceType: Schema.optionalKey(
    Schema.Literals([
      "ADOBE_ANALYTICS",
      "AMAZON_ELASTICSEARCH",
      "AMAZON_OPENSEARCH",
      "ATHENA",
      "AURORA",
      "AURORA_POSTGRESQL",
      "AWS_IOT_ANALYTICS",
      "BIGQUERY",
      "CONFLUENCE",
      "DATABRICKS",
      "EXASOL",
      "GITHUB",
      "GOOGLESHEETS",
      "GOOGLE_DRIVE",
      "JIRA",
      "MARIADB",
      "MYSQL",
      "ONE_DRIVE",
      "ORACLE",
      "POSTGRESQL",
      "PRESTO",
      "QBUSINESS",
      "REDSHIFT",
      "S3",
      "S3_KNOWLEDGE_BASE",
      "S3_TABLES",
      "SALESFORCE",
      "SERVICENOW",
      "SHAREPOINT",
      "SNOWFLAKE",
      "SPARK",
      "SQLSERVER",
      "STARBURST",
      "TERADATA",
      "TIMESTREAM",
      "TRINO",
      "TWITTER",
      "WEB_CRAWLER",
    ]),
  ),
  IdentityProviderVpcConnectionProperties: Schema.optionalKey(
    IdentityProviderVpcConnectionProperties,
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isMaxLength(200))),
});

export type AWSOAuthClientApplicationProps =
  typeof AWSOAuthClientApplicationPropsSchema.Type;

export const AWSOAuthClientApplicationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "quicksight",
    resource: "oauthclientapplication",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["OAuthClientApplicationId"],
        ["OAuthClientAuthenticationType"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSOAuthClientApplicationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOAuthClientApplicationResourceSchema,
);

export type AWSOAuthClientApplicationOutputs =
  typeof AWSOAuthClientApplicationOutputsSchema.Type;

export const AWSOAuthClientApplicationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
});

export type AWSOAuthClientApplicationRequest =
  typeof AWSOAuthClientApplicationRequestSchema.Type;

export const AWSOAuthClientApplicationRequestSchema = ResourceInputProperties;

/**
 * The AWSOAuthClientApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOAuthClientApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("quicksight"),
  resource: Schema.tag("oauthclientapplication"),
});

/**
 * The AWSOAuthClientApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOAuthClientApplicationResource<
  Props = AWSOAuthClientApplicationProps,
> extends ResourceDeclaration<
  typeof AWSOAuthClientApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSOAuthClientApplicationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(
        AWSOAuthClientApplicationOutputsSchema.fields.CreatedTime,
      ),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(
        AWSOAuthClientApplicationOutputsSchema.fields.LastUpdatedTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSOAuthClientApplicationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSOAuthClientApplicationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSOAuthClientApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOAuthClientApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOAuthClientApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOAuthClientApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOAuthClientApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOAuthClientApplicationResource(fields);
}

/**
 * The AWSOAuthClientApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOAuthClientApplication = Effect.fn("AWSOAuthClientApplication")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSOAuthClientApplicationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSOAuthClientApplicationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSOAuthClientApplicationResourceTypeSchema,
      {
        propsSchema: AWSOAuthClientApplicationPropsSchema,
        requestSchema: AWSOAuthClientApplicationRequestSchema,
        outputsSchema: AWSOAuthClientApplicationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSOAuthClientApplicationResource =
      createAWSOAuthClientApplicationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

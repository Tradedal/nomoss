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
  new globalThis.RegExp("^https:\\/\\/.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\w.%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9 _.,!?-]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9](?:[\\w\\- ]*[A-Za-z0-9])?$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[\\w@:_.,!?+-/]+$", "u"),
);

const ConnectionAuthType = Schema.Literals([
  "BASIC",
  "API_KEY",
  "OAUTH2_CLIENT_CREDENTIALS",
  "NONE",
  "IAM",
  "OAUTH2_AUTHORIZATION_CODE",
]).annotate({ identifier: "ConnectionAuthType" });

const AuthorizationCodeGrantCredentialsSource = Schema.Literal(
  "PLAIN_CREDENTIALS",
).annotate({ identifier: "AuthorizationCodeGrantCredentialsSource" });

const AuthorizationCodeGrantDetails = Schema.Struct({
  ClientId: Schema.String.check(Schema.isMaxCodePoints(1024)),
  ClientSecret: Schema.String.check(Schema.isMaxCodePoints(2048)),
  TokenEndpoint: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(8192),
    resourcePattern_1,
  ),
  AuthorizationEndpoint: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(8192),
    resourcePattern_1,
  ),
}).annotate({ identifier: "AuthorizationCodeGrantDetails" });

const AuthorizationCodeGrantCredentialsDetails = Schema.Union(
  [
    Schema.Struct({
      AuthorizationCodeGrantDetails: AuthorizationCodeGrantDetails,
    }).annotate({ title: "AuthorizationCodeGrantDetails" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AuthorizationCodeGrantCredentialsDetails" });

const AuthorizationCodeGrantMetadata = Schema.Struct({
  BaseEndpoint: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(8192),
    resourcePattern_1,
  ),
  RedirectUrl: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(8192),
    resourcePattern_1,
  ),
  AuthorizationCodeGrantCredentialsSource: Schema.optionalKey(
    AuthorizationCodeGrantCredentialsSource,
  ),
  AuthorizationCodeGrantCredentialsDetails: Schema.optionalKey(
    AuthorizationCodeGrantCredentialsDetails,
  ),
}).annotate({ identifier: "AuthorizationCodeGrantMetadata" });

const ClientCredentialsSource = Schema.Literal("PLAIN_CREDENTIALS").annotate({
  identifier: "ClientCredentialsSource",
});

const ClientCredentialsGrantDetails = Schema.Struct({
  ClientId: Schema.String.check(Schema.isMaxCodePoints(1024)),
  ClientSecret: Schema.String.check(Schema.isMaxCodePoints(2048)),
  TokenEndpoint: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(8192),
    resourcePattern_1,
  ),
}).annotate({ identifier: "ClientCredentialsGrantDetails" });

const ClientCredentialsDetails = Schema.Union(
  [
    Schema.Struct({
      ClientCredentialsGrantDetails: ClientCredentialsGrantDetails,
    }).annotate({ title: "ClientCredentialsGrantDetails" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ClientCredentialsDetails" });

const ClientCredentialsGrantMetadata = Schema.Struct({
  BaseEndpoint: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(8192),
    resourcePattern_1,
  ),
  ClientCredentialsSource: Schema.optionalKey(ClientCredentialsSource),
  ClientCredentialsDetails: Schema.optionalKey(ClientCredentialsDetails),
}).annotate({ identifier: "ClientCredentialsGrantMetadata" });

const BasicAuthConnectionMetadata = Schema.Struct({
  BaseEndpoint: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(8192),
    resourcePattern_1,
  ),
  Username: Schema.String,
  Password: Schema.String,
}).annotate({ identifier: "BasicAuthConnectionMetadata" });

const APIKeyConnectionMetadata = Schema.Struct({
  BaseEndpoint: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(8192),
    resourcePattern_1,
  ),
  ApiKey: Schema.String,
  Email: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
}).annotate({ identifier: "APIKeyConnectionMetadata" });

const NoneConnectionMetadata = Schema.Struct({
  BaseEndpoint: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(8192),
    resourcePattern_1,
  ),
}).annotate({ identifier: "NoneConnectionMetadata" });

const IAMConnectionMetadata = Schema.Struct({
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
  ),
}).annotate({ identifier: "IAMConnectionMetadata" });

const AuthenticationMetadata = Schema.Union(
  [
    Schema.Struct({
      AuthorizationCodeGrantMetadata: AuthorizationCodeGrantMetadata,
    }).annotate({ title: "AuthorizationCodeGrantMetadata" }),
    Schema.Struct({
      ClientCredentialsGrantMetadata: ClientCredentialsGrantMetadata,
    }).annotate({ title: "ClientCredentialsGrantMetadata" }),
    Schema.Struct({
      BasicAuthConnectionMetadata: BasicAuthConnectionMetadata,
    }).annotate({ title: "BasicAuthConnectionMetadata" }),
    Schema.Struct({
      ApiKeyConnectionMetadata: APIKeyConnectionMetadata,
    }).annotate({ title: "ApiKeyConnectionMetadata" }),
    Schema.Struct({ NoneConnectionMetadata: NoneConnectionMetadata }).annotate({
      title: "NoneConnectionMetadata",
    }),
    Schema.Struct({ IamConnectionMetadata: IAMConnectionMetadata }).annotate({
      title: "IamConnectionMetadata",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AuthenticationMetadata" });

const AuthConfig = Schema.Struct({
  AuthenticationType: ConnectionAuthType,
  AuthenticationMetadata: AuthenticationMetadata,
}).annotate({ identifier: "AuthConfig" });

const ResourcePermission = Schema.Struct({
  Principal: Schema.String.annotate({
    description:
      "<p>The Amazon Resource Name (ARN) of the principal. This can be one of the\n            following:</p>\n         <ul>\n            <li>\n               <p>The ARN of an Amazon QuickSight user or group associated with a data source or dataset. (This is common.)</p>\n            </li>\n            <li>\n               <p>The ARN of an Amazon QuickSight user, group, or namespace associated with an analysis, dashboard, template, or theme. (This is common.)</p>\n            </li>\n            <li>\n               <p>The ARN of an Amazon Web Services account root: This is an IAM ARN rather than a QuickSight\n                    ARN. Use this option only to share resources (templates) across Amazon Web Services accounts.\n                    (This is less common.) </p>\n            </li>\n         </ul>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Actions: Schema.Array(Schema.String)
    .annotate({
      description: "<p>The IAM action to grant or revoke permissions on.</p>",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(30)),
}).annotate({
  description: "<p>Permission for the resource.</p>",
  identifier: "ResourcePermission",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "<p>Tag key.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "<p>Tag value.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description:
    "<p>The key or keys of the key-value pairs for the resource tag or tags assigned to the\n            resource.</p>",
  identifier: "Tag",
});

const ActionConnectorType = Schema.Literals([
  "GENERIC_HTTP",
  "SERVICENOW_NOW_PLATFORM",
  "SALESFORCE_CRM",
  "MICROSOFT_OUTLOOK",
  "PAGERDUTY_ADVANCE",
  "JIRA_CLOUD",
  "ATLASSIAN_CONFLUENCE",
  "AMAZON_S3",
  "AMAZON_BEDROCK_AGENT_RUNTIME",
  "AMAZON_BEDROCK_RUNTIME",
  "AMAZON_BEDROCK_DATA_AUTOMATION_RUNTIME",
  "AMAZON_TEXTRACT",
  "AMAZON_COMPREHEND",
  "AMAZON_COMPREHEND_MEDICAL",
  "MICROSOFT_ONEDRIVE",
  "MICROSOFT_SHAREPOINT",
  "MICROSOFT_TEAMS",
  "SAP_BUSINESSPARTNER",
  "SAP_PRODUCTMASTERDATA",
  "SAP_PHYSICALINVENTORY",
  "SAP_BILLOFMATERIALS",
  "SAP_MATERIALSTOCK",
  "ZENDESK_SUITE",
  "SMARTSHEET",
  "SLACK",
  "ASANA",
  "BAMBOO_HR",
]).annotate({ identifier: "ActionConnectorType" });

const ResourceInputProperties = Schema.Struct({
  ActionConnectorId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_3,
  ),
  AuthenticationConfig: AuthConfig,
  AwsAccountId: Schema.String.check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(12),
    resourcePattern_4,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_6,
  ),
  Permissions: Schema.optionalKey(
    Schema.Array(ResourcePermission).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(64),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(1), Schema.isMaxLength(200)),
  ),
  Type: ActionConnectorType,
  VpcConnectionArn: Schema.optionalKey(Schema.String),
});

const ResourceStatus = Schema.Literals([
  "CREATION_IN_PROGRESS",
  "CREATION_SUCCESSFUL",
  "CREATION_FAILED",
  "UPDATE_IN_PROGRESS",
  "UPDATE_SUCCESSFUL",
  "UPDATE_FAILED",
  "PENDING_UPDATE",
  "DELETED",
]).annotate({ identifier: "ResourceStatus" });

export type AWSActionConnectorProps = typeof AWSActionConnectorPropsSchema.Type;

export const AWSActionConnectorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "quicksight",
    resource: "actionconnector",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ActionConnectorId"], ["AwsAccountId"], ["Type"]],
    },
    primaryIdentifier: [
      "/properties/ActionConnectorId",
      "/properties/AwsAccountId",
    ],
  });

export const AWSActionConnectorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSActionConnectorResourceSchema,
);

export type AWSActionConnectorOutputs =
  typeof AWSActionConnectorOutputsSchema.Type;

export const AWSActionConnectorOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  EnabledActions: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_7)).check(
      Schema.isMaxLength(100),
    ),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Status: Schema.optionalKey(ResourceStatus),
  ActionConnectorId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_3,
  ),
  AwsAccountId: Schema.String.check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(12),
    resourcePattern_4,
  ),
});

export type AWSActionConnectorRequest =
  typeof AWSActionConnectorRequestSchema.Type;

export const AWSActionConnectorRequestSchema = ResourceInputProperties;

/**
 * The AWSActionConnectorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSActionConnectorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("quicksight"),
  resource: Schema.tag("actionconnector"),
});

/**
 * The AWSActionConnectorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSActionConnectorResource<
  Props = AWSActionConnectorProps,
> extends ResourceDeclaration<
  typeof AWSActionConnectorResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSActionConnectorOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSActionConnectorOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The EnabledActions getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnabledActions() {
    return this.readOutput(
      "EnabledActions",
      Schema.requiredKey(AWSActionConnectorOutputsSchema.fields.EnabledActions),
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
        AWSActionConnectorOutputsSchema.fields.LastUpdatedTime,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSActionConnectorOutputsSchema.fields.Status),
    );
  }
  /**
   * The ActionConnectorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ActionConnectorId() {
    return this.readOutput(
      "ActionConnectorId",
      AWSActionConnectorOutputsSchema.fields.ActionConnectorId,
    );
  }
  /**
   * The AwsAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsAccountId() {
    return this.readOutput(
      "AwsAccountId",
      AWSActionConnectorOutputsSchema.fields.AwsAccountId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSActionConnectorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSActionConnectorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSActionConnectorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSActionConnectorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSActionConnectorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSActionConnectorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSActionConnectorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSActionConnectorResource(fields);
}

/**
 * The AWSActionConnector function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSActionConnector = Effect.fn("AWSActionConnector")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSActionConnectorProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSActionConnectorPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSActionConnectorResourceTypeSchema,
      {
        propsSchema: AWSActionConnectorPropsSchema,
        requestSchema: AWSActionConnectorRequestSchema,
        outputsSchema: AWSActionConnectorOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSActionConnectorResource =
      createAWSActionConnectorDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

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
  new globalThis.RegExp("^[!-~]{1,64}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-._~]{1,255}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^g-[0-9a-f]{10}$", "u"),
);

const AuthenticationProviderTypes = Schema.Literals([
  "AWS_SSO",
  "SAML",
]).annotate({
  description: "Valid workspace authentication providers.",
  identifier: "AuthenticationProviderTypes",
});

const ResourceInputItems = Schema.Array(AuthenticationProviderTypes)
  .annotate({ description: "List of authentication providers to enable." })
  .check(Schema.isMinLength(1), Schema.isUnique());

const IdpMetadata = Schema.Struct({
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL that vends the IdPs metadata.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  Xml: Schema.optionalKey(
    Schema.String.annotate({ description: "XML blob of the IdPs metadata." }),
  ),
}).annotate({
  description: "IdP Metadata used to configure SAML authentication in Grafana.",
  identifier: "IdpMetadata",
});

const AssertionAttributes = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the attribute within the SAML assert to use as the users name in Grafana.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Login: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the attribute within the SAML assert to use as the users login handle in Grafana.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the attribute within the SAML assert to use as the users email in Grafana.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Groups: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the attribute within the SAML assert to use as the users groups in Grafana.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the attribute within the SAML assert to use as the users roles in Grafana.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Org: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the attribute within the SAML assert to use as the users organizations in Grafana.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "Maps Grafana friendly names to the IdPs SAML attributes.",
  identifier: "AssertionAttributes",
});

const RoleValues = Schema.Struct({
  Editor: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: "A single SAML role." }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
      ),
    ).annotate({
      description:
        "List of SAML roles which will be mapped into the Grafana Editor role.",
    }),
  ),
  Admin: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: "A single SAML role." }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
      ),
    ).annotate({
      description:
        "List of SAML roles which will be mapped into the Grafana Admin role.",
    }),
  ),
}).annotate({
  description: "Maps SAML roles to the Grafana Editor and Admin roles.",
  identifier: "RoleValues",
});

const SamlConfiguration = Schema.Struct({
  IdpMetadata: IdpMetadata,
  AssertionAttributes: Schema.optionalKey(AssertionAttributes),
  RoleValues: Schema.optionalKey(RoleValues),
  AllowedOrganizations: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "A single SAML organization.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ).annotate({
      description: "List of SAML organizations allowed to access Grafana.",
    }),
  ),
  LoginValidityDuration: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum lifetime an authenticated user can be logged in (in minutes) before being required to re-authenticate.",
    }).check(Schema.isFinite()),
  ),
}).annotate({
  description: "SAML configuration data associated with an AMG workspace.",
  identifier: "SamlConfiguration",
});

const NetworkAccessControl = Schema.Struct({
  PrefixListIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: "Prefix List Ids" }).check(
        Schema.isMinLength(1),
      ),
    )
      .annotate({
        description:
          "The list of prefix list IDs. A prefix list is a list of CIDR ranges of IP addresses. The IP addresses specified are allowed to access your workspace. If the list is not included in the configuration then no IP addresses will be allowed to access the workspace.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(5), Schema.isUnique()),
  ),
  VpceIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: "VPCE Ids" }).check(
        Schema.isMinLength(1),
      ),
    )
      .annotate({
        description:
          "The list of Amazon VPC endpoint IDs for the workspace. If a NetworkAccessConfiguration is specified then only VPC endpoints specified here will be allowed to access the workspace.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(5), Schema.isUnique()),
  ),
}).annotate({
  description: "The configuration settings for Network Access Control.",
  identifier: "NetworkAccessControl",
});

const VpcConfiguration = Schema.Struct({
  SecurityGroupIds: Schema.Array(
    Schema.String.annotate({ description: "VPC Security Group Id" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
  )
    .annotate({
      description:
        "The list of Amazon EC2 security group IDs attached to the Amazon VPC for your Grafana workspace to connect.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
  SubnetIds: Schema.Array(
    Schema.String.annotate({ description: "VPC Subnet Id" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
  )
    .annotate({
      description:
        "The list of Amazon EC2 subnet IDs created in the Amazon VPC for your Grafana workspace to connect.",
    })
    .check(Schema.isMinLength(2), Schema.isMaxLength(6), Schema.isUnique()),
}).annotate({
  description:
    "The configuration settings for an Amazon VPC that contains data sources for your Grafana workspace to connect to.",
  identifier: "VpcConfiguration",
});

const AccountAccessType = Schema.Literals([
  "CURRENT_ACCOUNT",
  "ORGANIZATION",
]).annotate({
  description:
    "These enums represent valid account access types. Specifically these enums determine whether the workspace can access AWS resources in the AWS account only, or whether it can also access resources in other accounts in the same organization. If the value CURRENT_ACCOUNT is used, a workspace role ARN must be provided. If the value is ORGANIZATION, a list of organizational units must be provided.",
  identifier: "AccountAccessType",
});

const PermissionType = Schema.Literals([
  "CUSTOMER_MANAGED",
  "SERVICE_MANAGED",
]).annotate({
  description:
    "These enums represent valid permission types to use when creating or configuring a Grafana workspace. The SERVICE_MANAGED permission type means the Managed Grafana service will create a workspace IAM role on your behalf. The CUSTOMER_MANAGED permission type means that the customer is expected to provide an IAM role that the Grafana workspace can use to query data sources.",
  identifier: "PermissionType",
});

const DataSourceType = Schema.Literals([
  "AMAZON_OPENSEARCH_SERVICE",
  "CLOUDWATCH",
  "PROMETHEUS",
  "XRAY",
  "TIMESTREAM",
  "SITEWISE",
  "ATHENA",
  "REDSHIFT",
]).annotate({
  description:
    "These enums represent valid AWS data sources that can be queried via the Grafana workspace. These data sources are primarily used to help customers visualize which data sources have been added to a service managed workspace IAM role.",
  identifier: "DataSourceType",
});

const ResourceInputItems_1 = Schema.Array(DataSourceType).annotate({
  description: "List of data sources on the service managed IAM role.",
});

const NotificationDestinationType = Schema.Literal("SNS").annotate({
  description:
    "These enums represent valid AWS notification destinations that the Grafana workspace has permission to use. These notification destinations are primarily used to help customers visualize which destinations have been added to a service managed IAM role.",
  identifier: "NotificationDestinationType",
});

const ResourceInputItems_2 = Schema.Array(NotificationDestinationType).annotate(
  {
    description:
      "List of notification destinations on the customers service managed IAM role that the Grafana workspace can query.",
  },
);

const ResourceInputItems_3 = Schema.Array(
  Schema.String.annotate({ description: "Id of an organizational unit." }),
).annotate({
  description:
    "List of Organizational Units containing AWS accounts the Grafana workspace can pull data from.",
});

const SamlConfigurationStatus = Schema.Literals([
  "CONFIGURED",
  "NOT_CONFIGURED",
]).annotate({
  description: "Valid SAML configuration statuses.",
  identifier: "SamlConfigurationStatus",
});

const WorkspaceStatus = Schema.Literals([
  "ACTIVE",
  "CREATING",
  "DELETING",
  "FAILED",
  "UPDATING",
  "UPGRADING",
  "VERSION_UPDATING",
  "DELETION_FAILED",
  "CREATION_FAILED",
  "UPDATE_FAILED",
  "UPGRADE_FAILED",
  "LICENSE_REMOVAL_FAILED",
  "VERSION_UPDATE_FAILED",
]).annotate({
  description: "These enums represent the status of a workspace.",
  identifier: "WorkspaceStatus",
});

export type AWSWorkspaceProps = typeof AWSWorkspacePropsSchema.Type;

export const AWSWorkspaceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "grafana",
  resource: "workspace",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ClientToken"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSWorkspacePropsSchema = annotateResourceSchema(
  Schema.Struct({
    AuthenticationProviders: ResourceInputItems,
    SamlConfiguration: Schema.optionalKey(SamlConfiguration),
    NetworkAccessControl: Schema.optionalKey(NetworkAccessControl),
    VpcConfiguration: Schema.optionalKey(VpcConfiguration),
    ClientToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.",
      }).check(resourcePattern_1),
    ),
    GrafanaVersion: Schema.optionalKey(
      Schema.String.annotate({
        description: "The version of Grafana to support in your workspace.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ),
    AccountAccessType: AccountAccessType,
    OrganizationRoleName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of an IAM role that already exists to use with AWS Organizations to access AWS data sources and notification channels in other accounts in an organization.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ),
    PermissionType: PermissionType,
    StackSetName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the AWS CloudFormation stack set to use to generate IAM roles to be used for this workspace.",
      }),
    ),
    DataSources: Schema.optionalKey(ResourceInputItems_1),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description of a workspace.",
      }).check(Schema.isMaxCodePoints(2048)),
    ),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The user friendly name of a workspace.",
      }).check(resourcePattern_2),
    ),
    NotificationDestinations: Schema.optionalKey(ResourceInputItems_2),
    OrganizationalUnits: Schema.optionalKey(ResourceInputItems_3),
    RoleArn: Schema.optionalKey(
      Schema.Union([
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
        ]),
        Schema.String.annotate({
          description:
            "IAM Role that will be used to grant the Grafana workspace access to a customers AWS resources.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
      ]),
    ),
    PluginAdminEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Allow workspace admins to install plugins",
      }),
    ),
  }),
  AWSWorkspaceResourceSchema,
);

export type AWSWorkspaceOutputs = typeof AWSWorkspaceOutputsSchema.Type;

export const AWSWorkspaceOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The id that uniquely identifies a Grafana workspace.",
    }).check(resourcePattern_3),
  ),
  SsoClientId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The client ID of the AWS SSO Managed Application.",
    }),
  ),
  SamlConfigurationStatus: Schema.optionalKey(SamlConfigurationStatus),
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: "Endpoint for the Grafana workspace.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  Status: Schema.optionalKey(WorkspaceStatus),
  CreationTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp when the workspace was created.",
      format: "date-time",
    }),
  ),
  ModificationTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp when the workspace was last modified",
      format: "date-time",
    }),
  ),
});

export type AWSWorkspaceRequest = typeof AWSWorkspaceRequestSchema.Type;

export const AWSWorkspaceRequestSchema = Schema.Struct({
  AuthenticationProviders: ResourceInputItems,
  SamlConfiguration: Schema.optionalKey(SamlConfiguration),
  NetworkAccessControl: Schema.optionalKey(NetworkAccessControl),
  VpcConfiguration: Schema.optionalKey(VpcConfiguration),
  ClientToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.",
    }).check(resourcePattern_1),
  ),
  GrafanaVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version of Grafana to support in your workspace.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  AccountAccessType: AccountAccessType,
  OrganizationRoleName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of an IAM role that already exists to use with AWS Organizations to access AWS data sources and notification channels in other accounts in an organization.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  PermissionType: PermissionType,
  StackSetName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the AWS CloudFormation stack set to use to generate IAM roles to be used for this workspace.",
    }),
  ),
  DataSources: Schema.optionalKey(ResourceInputItems_1),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of a workspace.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user friendly name of a workspace.",
    }).check(resourcePattern_2),
  ),
  NotificationDestinations: Schema.optionalKey(ResourceInputItems_2),
  OrganizationalUnits: Schema.optionalKey(ResourceInputItems_3),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "IAM Role that will be used to grant the Grafana workspace access to a customers AWS resources.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  PluginAdminEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Allow workspace admins to install plugins",
    }),
  ),
});

/**
 * The AWSWorkspaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkspaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("grafana"),
  resource: Schema.tag("workspace"),
});

/**
 * The AWSWorkspaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkspaceResource<
  Props = AWSWorkspaceProps,
> extends ResourceDeclaration<
  typeof AWSWorkspaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.Id),
    );
  }
  /**
   * The SsoClientId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SsoClientId() {
    return this.readOutput(
      "SsoClientId",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.SsoClientId),
    );
  }
  /**
   * The SamlConfigurationStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SamlConfigurationStatus() {
    return this.readOutput(
      "SamlConfigurationStatus",
      Schema.requiredKey(
        AWSWorkspaceOutputsSchema.fields.SamlConfigurationStatus,
      ),
    );
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreationTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTimestamp() {
    return this.readOutput(
      "CreationTimestamp",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.CreationTimestamp),
    );
  }
  /**
   * The ModificationTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModificationTimestamp() {
    return this.readOutput(
      "ModificationTimestamp",
      Schema.requiredKey(
        AWSWorkspaceOutputsSchema.fields.ModificationTimestamp,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkspaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkspaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkspaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkspaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkspaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkspaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkspaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkspaceResource(fields);
}

/**
 * The AWSWorkspace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkspace = Effect.fn("AWSWorkspace")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWorkspaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWorkspacePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWorkspaceResourceTypeSchema,
    {
      propsSchema: AWSWorkspacePropsSchema,
      requestSchema: AWSWorkspaceRequestSchema,
      outputsSchema: AWSWorkspaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWorkspaceResource = createAWSWorkspaceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

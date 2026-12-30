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
  new globalThis.RegExp("^[Mm][Oo][Nn][Dd][Aa][Yy]$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[Tt][Uu][Ee][Ss][Dd][Aa][Yy]$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[Ww][Ee][Dd][Nn][Ee][Ss][Dd][Aa][Yy]$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[Tt][Hh][Uu][Rr][Ss][Dd][Aa][Yy]$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[Ff][Rr][Ii][Dd][Aa][Yy]$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[Ss][Aa][Tt][Uu][Rr][Dd][Aa][Yy]$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[Ss][Uu][Nn][Dd][Aa][Yy]$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{1,2}:[0-9]{2}(:[0-9]{2})?$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_.~-]{2,100}$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9._~-]{2,100}$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[^,:=]+$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z_-]{1,50}$", "u"),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^[Aa][Cc][Tt][Ii][Vv][Ee][Mm][Qq]$", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp("^[Rr][Aa][Bb][Bb][Ii][Tt][Mm][Qq]$", "u"),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp(
    "^[Ss][Ii][Nn][Gg][Ll][Ee]_[Ii][Nn][Ss][Tt][Aa][Nn][Cc][Ee]$",
    "u",
  ),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp(
    "^[Aa][Cc][Tt][Ii][Vv][Ee]_[Ss][Tt][Aa][Nn][Dd][Bb][Yy][__][Mm][Uu][Ll][Tt][Ii]_[Aa][Zz]$",
    "u",
  ),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp(
    "^[Cc][Ll][Uu][Ss][Tt][Ee][Rr]_[Mm][Uu][Ll][Tt][Ii][__][Aa][Zz]$",
    "u",
  ),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp("^[Ee]([Bb]|[Ff])[Ss]$", "u"),
);

const resourcePattern_19 = Schema.isPattern(
  new globalThis.RegExp("^[Nn][Oo][Nn][Ee]$", "u"),
);

const resourcePattern_20 = Schema.isPattern(
  new globalThis.RegExp("^[Cc][Rr][Dd][Rr]$", "u"),
);

const resourcePattern_21 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*", "u"),
);

const LdapServerMetadata = Schema.Struct({
  Hosts: Schema.Array(Schema.String),
  UserRoleName: Schema.optionalKey(Schema.String),
  UserSearchMatching: Schema.String,
  RoleName: Schema.optionalKey(Schema.String),
  UserBase: Schema.String,
  UserSearchSubtree: Schema.optionalKey(Schema.Boolean),
  RoleSearchMatching: Schema.String,
  ServiceAccountUsername: Schema.String,
  RoleBase: Schema.String,
  ServiceAccountPassword: Schema.optionalKey(Schema.String),
  RoleSearchSubtree: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "LdapServerMetadata" });

const EncryptionOptions = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer master key (CMK) to use for the A KMS (KMS).\nThis key is used to encrypt your data at rest. If not provided, Amazon MQ will use a default CMK to encrypt your data.\nThe Key ARN is recommended so that drift can be detected,\nbut a key ID or key alias will also be accepted for API compatibility reasons.\n",
    }),
  ),
  UseAwsOwnedKey: Schema.Boolean,
}).annotate({ identifier: "EncryptionOptions" });

const ConfigurationId = Schema.Struct({
  Revision: Schema.Int,
  Id: Schema.String,
}).annotate({ identifier: "ConfigurationId" });

const MaintenanceWindow = Schema.Struct({
  DayOfWeek: Schema.Union([
    Schema.Union([
      Schema.Literal("MONDAY").annotate({
        description:
          "_Allowed Values_: <code>MONDAY</code> | <code>TUESDAY</code> | <code>WEDNESDAY</code> | <code>THURSDAY</code> | <code>FRIDAY</code> | <code>SATURDAY</code> | <code>SUNDAY</code>\n",
      }),
      Schema.Literal("TUESDAY").annotate({
        description:
          "_Allowed Values_: <code>MONDAY</code> | <code>TUESDAY</code> | <code>WEDNESDAY</code> | <code>THURSDAY</code> | <code>FRIDAY</code> | <code>SATURDAY</code> | <code>SUNDAY</code>\n",
      }),
      Schema.Literal("WEDNESDAY").annotate({
        description:
          "_Allowed Values_: <code>MONDAY</code> | <code>TUESDAY</code> | <code>WEDNESDAY</code> | <code>THURSDAY</code> | <code>FRIDAY</code> | <code>SATURDAY</code> | <code>SUNDAY</code>\n",
      }),
      Schema.Literal("THURSDAY").annotate({
        description:
          "_Allowed Values_: <code>MONDAY</code> | <code>TUESDAY</code> | <code>WEDNESDAY</code> | <code>THURSDAY</code> | <code>FRIDAY</code> | <code>SATURDAY</code> | <code>SUNDAY</code>\n",
      }),
      Schema.Literal("FRIDAY").annotate({
        description:
          "_Allowed Values_: <code>MONDAY</code> | <code>TUESDAY</code> | <code>WEDNESDAY</code> | <code>THURSDAY</code> | <code>FRIDAY</code> | <code>SATURDAY</code> | <code>SUNDAY</code>\n",
      }),
      Schema.Literal("SATURDAY").annotate({
        description:
          "_Allowed Values_: <code>MONDAY</code> | <code>TUESDAY</code> | <code>WEDNESDAY</code> | <code>THURSDAY</code> | <code>FRIDAY</code> | <code>SATURDAY</code> | <code>SUNDAY</code>\n",
      }),
      Schema.Literal("SUNDAY").annotate({
        description:
          "_Allowed Values_: <code>MONDAY</code> | <code>TUESDAY</code> | <code>WEDNESDAY</code> | <code>THURSDAY</code> | <code>FRIDAY</code> | <code>SATURDAY</code> | <code>SUNDAY</code>\n",
      }),
    ]),
    Schema.String.annotate({
      description:
        "_Allowed Values_: <code>MONDAY</code> | <code>TUESDAY</code> | <code>WEDNESDAY</code> | <code>THURSDAY</code> | <code>FRIDAY</code> | <code>SATURDAY</code> | <code>SUNDAY</code>\n",
    }).check(resourcePattern_1),
    Schema.String.annotate({
      description:
        "_Allowed Values_: <code>MONDAY</code> | <code>TUESDAY</code> | <code>WEDNESDAY</code> | <code>THURSDAY</code> | <code>FRIDAY</code> | <code>SATURDAY</code> | <code>SUNDAY</code>\n",
    }).check(resourcePattern_2),
    Schema.String.annotate({
      description:
        "_Allowed Values_: <code>MONDAY</code> | <code>TUESDAY</code> | <code>WEDNESDAY</code> | <code>THURSDAY</code> | <code>FRIDAY</code> | <code>SATURDAY</code> | <code>SUNDAY</code>\n",
    }).check(resourcePattern_3),
    Schema.String.annotate({
      description:
        "_Allowed Values_: <code>MONDAY</code> | <code>TUESDAY</code> | <code>WEDNESDAY</code> | <code>THURSDAY</code> | <code>FRIDAY</code> | <code>SATURDAY</code> | <code>SUNDAY</code>\n",
    }).check(resourcePattern_4),
    Schema.String.annotate({
      description:
        "_Allowed Values_: <code>MONDAY</code> | <code>TUESDAY</code> | <code>WEDNESDAY</code> | <code>THURSDAY</code> | <code>FRIDAY</code> | <code>SATURDAY</code> | <code>SUNDAY</code>\n",
    }).check(resourcePattern_5),
    Schema.String.annotate({
      description:
        "_Allowed Values_: <code>MONDAY</code> | <code>TUESDAY</code> | <code>WEDNESDAY</code> | <code>THURSDAY</code> | <code>FRIDAY</code> | <code>SATURDAY</code> | <code>SUNDAY</code>\n",
    }).check(resourcePattern_6),
    Schema.String.annotate({
      description:
        "_Allowed Values_: <code>MONDAY</code> | <code>TUESDAY</code> | <code>WEDNESDAY</code> | <code>THURSDAY</code> | <code>FRIDAY</code> | <code>SATURDAY</code> | <code>SUNDAY</code>\n",
    }).check(resourcePattern_7),
  ]),
  TimeOfDay: Schema.String.annotate({
    description:
      "The time, in 24-hour format, and use only numbers separated by a colon, HH:MM or HH:MM:SS. Example: 13:05.\nWhen writing YAML this may need to be quoted to prevent a timestamp being read and converted to a number of minutes or seconds.\n",
  }).check(resourcePattern_8),
  TimeZone: Schema.String.annotate({
    description:
      "The time zone, UTC by default, in either the Country/City format, or the UTC offset format.",
  }),
}).annotate({ identifier: "MaintenanceWindow" });

const User = Schema.Struct({
  ReplicationUser: Schema.optionalKey(Schema.Boolean),
  ConsoleAccess: Schema.optionalKey(Schema.Boolean),
  Username: Schema.String.check(resourcePattern_9),
  Groups: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_10)).check(
      Schema.isMaxLength(20),
    ),
  ),
  Password: Schema.String.check(Schema.isMinCodePoints(12), resourcePattern_11),
}).annotate({ identifier: "User" });

const LogList = Schema.Struct({
  Audit: Schema.optionalKey(Schema.Boolean),
  General: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "LogList" });

const TagsEntry = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "TagsEntry" });

const ResourceInputProperties = Schema.Struct({
  BrokerName: Schema.String.check(resourcePattern_12),
  EngineType: Schema.Union([
    Schema.Literals(["ACTIVEMQ", "RABBITMQ"]),
    Schema.String.check(resourcePattern_13),
    Schema.String.check(resourcePattern_14),
  ]),
  EngineVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version specified to use. See also EngineVersionCurrent.",
    }),
  ),
  DeploymentMode: Schema.Union([
    Schema.Literals([
      "SINGLE_INSTANCE",
      "ACTIVE_STANDBY_MULTI_AZ",
      "CLUSTER_MULTI_AZ",
    ]),
    Schema.String.check(resourcePattern_15),
    Schema.String.check(resourcePattern_16),
    Schema.String.check(resourcePattern_17),
  ]),
  HostInstanceType: Schema.String,
  PubliclyAccessible: Schema.Boolean,
  AuthenticationStrategy: Schema.optionalKey(Schema.String),
  LdapServerMetadata: Schema.optionalKey(LdapServerMetadata),
  StorageType: Schema.optionalKey(
    Schema.Union([
      Schema.Literals(["EBS", "EFS"]),
      Schema.String.check(resourcePattern_18),
    ]),
  ),
  EncryptionOptions: Schema.optionalKey(EncryptionOptions),
  Configuration: Schema.optionalKey(ConfigurationId),
  DataReplicationMode: Schema.optionalKey(
    Schema.Union([
      Schema.Literals(["NONE", "CRDR"]),
      Schema.String.check(resourcePattern_19),
      Schema.String.check(resourcePattern_20),
    ]),
  ),
  DataReplicationPrimaryBrokerArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the primary broker that is used to replicate data from in a data replication pair when creating a replica.\nThis field is only used at creation-time. Changes to it subsequently are ignored by CloudFormation.\nInformation on the current primary is available on the DataReplicationMetadata object returned by the API.\n",
    }).check(resourcePattern_21),
  ),
  MaintenanceWindowStartTime: Schema.optionalKey(MaintenanceWindow),
  AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  Users: Schema.optionalKey(
    Schema.Array(User).annotate({
      description:
        "Users to configure on the broker.\nFor RabbitMQ, this should be one user, created when the broker is created, and changes thereafter are ignored.\nFor ActiveMQ, changes to anything but Password are detected and will trigger an update,\nbut changes to Password cannot be detected so updates to Password may not take effect unless there is some other change.\n",
    }),
  ),
  Logs: Schema.optionalKey(LogList),
  SecurityGroups: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(5),
    ),
  ),
  SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
  Tags: Schema.optionalKey(Schema.Array(TagsEntry)),
  ResourceShareArns: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_21))
      .annotate({
        description:
          "The ARNs of the resource shares to be associated with the broker.\n",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSBrokerProps = typeof AWSBrokerPropsSchema.Type;

export const AWSBrokerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "amazonmq",
  resource: "broker",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["BrokerName"],
      ["StorageType"],
      ["DeploymentMode"],
      ["EngineType"],
      ["SubnetIds"],
      ["AuthenticationStrategy"],
      ["EncryptionOptions"],
      ["PubliclyAccessible"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSBrokerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBrokerResourceSchema,
);

export type AWSBrokerOutputs = typeof AWSBrokerOutputsSchema.Type;

export const AWSBrokerOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_21)),
  EngineVersionCurrent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version in use. This may have more precision than the specified EngineVersion.",
    }),
  ),
  IpAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
  MqttEndpoints: Schema.optionalKey(Schema.Array(Schema.String)),
  OpenWireEndpoints: Schema.optionalKey(Schema.Array(Schema.String)),
  ConfigurationId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the current actual configuration.",
    }),
  ),
  ConfigurationRevision: Schema.optionalKey(
    Schema.String.annotate({
      description: "The revision of the current actual configuration.",
    }),
  ),
  StompEndpoints: Schema.optionalKey(Schema.Array(Schema.String)),
  WssEndpoints: Schema.optionalKey(Schema.Array(Schema.String)),
  AmqpEndpoints: Schema.optionalKey(Schema.Array(Schema.String)),
  ConsoleURLs: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type AWSBrokerRequest = typeof AWSBrokerRequestSchema.Type;

export const AWSBrokerRequestSchema = ResourceInputProperties;

/**
 * The AWSBrokerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBrokerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("amazonmq"),
  resource: Schema.tag("broker"),
});

/**
 * The AWSBrokerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBrokerResource<
  Props = AWSBrokerProps,
> extends ResourceDeclaration<typeof AWSBrokerResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSBrokerOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSBrokerOutputsSchema.fields.Arn),
    );
  }
  /**
   * The EngineVersionCurrent getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EngineVersionCurrent() {
    return this.readOutput(
      "EngineVersionCurrent",
      Schema.requiredKey(AWSBrokerOutputsSchema.fields.EngineVersionCurrent),
    );
  }
  /**
   * The IpAddresses getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpAddresses() {
    return this.readOutput(
      "IpAddresses",
      Schema.requiredKey(AWSBrokerOutputsSchema.fields.IpAddresses),
    );
  }
  /**
   * The MqttEndpoints getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MqttEndpoints() {
    return this.readOutput(
      "MqttEndpoints",
      Schema.requiredKey(AWSBrokerOutputsSchema.fields.MqttEndpoints),
    );
  }
  /**
   * The OpenWireEndpoints getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OpenWireEndpoints() {
    return this.readOutput(
      "OpenWireEndpoints",
      Schema.requiredKey(AWSBrokerOutputsSchema.fields.OpenWireEndpoints),
    );
  }
  /**
   * The ConfigurationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigurationId() {
    return this.readOutput(
      "ConfigurationId",
      Schema.requiredKey(AWSBrokerOutputsSchema.fields.ConfigurationId),
    );
  }
  /**
   * The ConfigurationRevision getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigurationRevision() {
    return this.readOutput(
      "ConfigurationRevision",
      Schema.requiredKey(AWSBrokerOutputsSchema.fields.ConfigurationRevision),
    );
  }
  /**
   * The StompEndpoints getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StompEndpoints() {
    return this.readOutput(
      "StompEndpoints",
      Schema.requiredKey(AWSBrokerOutputsSchema.fields.StompEndpoints),
    );
  }
  /**
   * The WssEndpoints getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WssEndpoints() {
    return this.readOutput(
      "WssEndpoints",
      Schema.requiredKey(AWSBrokerOutputsSchema.fields.WssEndpoints),
    );
  }
  /**
   * The AmqpEndpoints getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AmqpEndpoints() {
    return this.readOutput(
      "AmqpEndpoints",
      Schema.requiredKey(AWSBrokerOutputsSchema.fields.AmqpEndpoints),
    );
  }
  /**
   * The ConsoleURLs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConsoleURLs() {
    return this.readOutput(
      "ConsoleURLs",
      Schema.requiredKey(AWSBrokerOutputsSchema.fields.ConsoleURLs),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBrokerOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSBrokerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBrokerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBrokerDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSBrokerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBrokerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBrokerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBrokerResource(fields);
}

/**
 * The AWSBroker function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBroker = Effect.fn("AWSBroker")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBrokerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBrokerPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBrokerResourceTypeSchema,
    {
      propsSchema: AWSBrokerPropsSchema,
      requestSchema: AWSBrokerRequestSchema,
      outputsSchema: AWSBrokerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBrokerResource = createAWSBrokerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

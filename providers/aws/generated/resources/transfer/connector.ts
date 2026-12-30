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
  new globalThis.RegExp("^s-([0-9a-f]{17})$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("arn:.*role\\/.*", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^p-([0-9a-f]{17})$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[\\u0020-\\u007E\\t]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "TransferSFTPConnectorSecurityPolicy-[A-Za-z0-9-]+",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("arn:.*", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^c-([0-9a-f]{17})$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$", "u"),
);

const ServerId = Schema.String.annotate({
  description: "A unique identifier for the server.",
}).check(
  Schema.isMinCodePoints(19),
  Schema.isMaxCodePoints(19),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^s-([0-9a-f]{17})$",
    identifier: "ServerId",
  }),
);

const ConnectorAsyncMdnConfig = Schema.Struct({
  Url: Schema.String.annotate({
    description: "URL of the server to receive the MDN response on",
  }),
  ServerIds: Schema.Array(ServerId).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
    Schema.isUnique(),
  ),
}).annotate({ identifier: "ConnectorAsyncMdnConfig" });

const ConnectorEgressType = Schema.Literals([
  "SERVICE_MANAGED",
  "VPC_LATTICE",
]).annotate({ identifier: "ConnectorEgressType" });

const ConnectorVpcLatticeEgressConfig = Schema.Struct({
  ResourceConfigurationArn: Schema.String.annotate({
    description: "ARN of the VPC Lattice resource configuration",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  PortNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Port to connect to on the target VPC Lattice resource",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
}).annotate({ identifier: "ConnectorVpcLatticeEgressConfig" });

const ConnectorEgressConfig = Schema.Struct({
  VpcLattice: ConnectorVpcLatticeEgressConfig,
}).annotate({ identifier: "ConnectorEgressConfig" });

const SftpConnectorTrustedHostKey = Schema.String.annotate({
  description:
    "The public host key for the external server to which you are connecting.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "SftpConnectorTrustedHostKey",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The name assigned to the tag that you create.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "Contains one or more values that you assigned to the key name you create.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "Creates a key-value pair for a specific resource.",
  identifier: "Tag",
});

const IpAddressType = Schema.Literals(["IPV4", "DUALSTACK"]).annotate({
  description: "IP address type for Connector",
  identifier: "IpAddressType",
});

const ResourceInputProperties = Schema.Struct({
  AccessRole: Schema.String.annotate({
    description: "Specifies the access role for the connector.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
  As2Config: Schema.optionalKey(
    Schema.Struct({
      LocalProfileId: Schema.optionalKey(
        Schema.String.annotate({
          description: "A unique identifier for the local profile.",
        }).check(
          Schema.isMinCodePoints(19),
          Schema.isMaxCodePoints(19),
          resourcePattern_4,
        ),
      ),
      PartnerProfileId: Schema.optionalKey(
        Schema.String.annotate({
          description: "A unique identifier for the partner profile.",
        }).check(
          Schema.isMinCodePoints(19),
          Schema.isMaxCodePoints(19),
          resourcePattern_4,
        ),
      ),
      MessageSubject: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The message subject for this AS2 connector configuration.",
        }).check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          resourcePattern_5,
        ),
      ),
      Compression: Schema.optionalKey(
        Schema.Literals(["ZLIB", "DISABLED"]).annotate({
          description:
            "Compression setting for this AS2 connector configuration.",
        }),
      ),
      EncryptionAlgorithm: Schema.optionalKey(
        Schema.Literals([
          "AES128_CBC",
          "AES192_CBC",
          "AES256_CBC",
          "NONE",
          "DES_EDE3_CBC",
        ]).annotate({
          description:
            "Encryption algorithm for this AS2 connector configuration.",
        }),
      ),
      SigningAlgorithm: Schema.optionalKey(
        Schema.Literals([
          "SHA256",
          "SHA384",
          "SHA512",
          "SHA1",
          "NONE",
        ]).annotate({
          description:
            "Signing algorithm for this AS2 connector configuration.",
        }),
      ),
      MdnSigningAlgorithm: Schema.optionalKey(
        Schema.Literals([
          "SHA256",
          "SHA384",
          "SHA512",
          "SHA1",
          "NONE",
          "DEFAULT",
        ]).annotate({
          description:
            "MDN Signing algorithm for this AS2 connector configuration.",
        }),
      ),
      MdnResponse: Schema.optionalKey(
        Schema.Literals(["SYNC", "ASYNC", "NONE"]).annotate({
          description:
            "MDN Response setting for this AS2 connector configuration.",
        }),
      ),
      BasicAuthSecretId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ARN or name of the secret in AWS Secrets Manager which contains the credentials for Basic authentication. If empty, Basic authentication is disabled for the AS2 connector",
        }).check(Schema.isMaxCodePoints(2048)),
      ),
      PreserveContentType: Schema.optionalKey(
        Schema.Literals(["ENABLED", "DISABLED"]).annotate({
          description:
            "Specifies whether to use the AWS S3 object content-type as the content-type for the AS2 message.",
        }),
      ),
      AsyncMdnConfig: Schema.optionalKey(ConnectorAsyncMdnConfig),
    }).annotate({ description: "Configuration for an AS2 connector." }),
  ),
  EgressType: Schema.optionalKey(ConnectorEgressType),
  EgressConfig: Schema.optionalKey(ConnectorEgressConfig),
  SftpConfig: Schema.optionalKey(
    Schema.Struct({
      UserSecretId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ARN or name of the secret in AWS Secrets Manager which contains the SFTP user's private keys or passwords.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
      ),
      TrustedHostKeys: Schema.optionalKey(
        Schema.Array(SftpConnectorTrustedHostKey)
          .annotate({
            description:
              "List of public host keys, for the external server to which you are connecting.",
          })
          .check(Schema.isMaxLength(10)),
      ),
      MaxConcurrentConnections: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "Specifies the number of active connections that your connector can establish with the remote server at the same time.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(5),
        ),
      ),
    }).annotate({ description: "Configuration for an SFTP connector." }),
  ),
  LoggingRole: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the logging role for the connector.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Key-value pairs that can be used to group and search for connectors. Tags are metadata attached to connectors for any purpose.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({ description: "URL for Connector" }).check(
      Schema.isMaxCodePoints(255),
    ),
  ),
  SecurityPolicyName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Security policy for SFTP Connector",
    }).check(Schema.isMaxCodePoints(50), resourcePattern_6),
  ),
  IpAddressType: Schema.optionalKey(IpAddressType),
});

const ConnectorStatus = Schema.Literals([
  "ACTIVE",
  "PENDING",
  "ERRORED",
]).annotate({ identifier: "ConnectorStatus" });

export type AWSConnectorProps = typeof AWSConnectorPropsSchema.Type;

export const AWSConnectorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "transfer",
  resource: "connector",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/ConnectorId"],
});

export const AWSConnectorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConnectorResourceSchema,
);

export type AWSConnectorOutputs = typeof AWSConnectorOutputsSchema.Type;

export const AWSConnectorOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the unique Amazon Resource Name (ARN) for the connector.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(1600),
      resourcePattern_7,
    ),
  ),
  ConnectorId: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the connector.",
    }).check(
      Schema.isMinCodePoints(19),
      Schema.isMaxCodePoints(19),
      resourcePattern_8,
    ),
  ),
  ServiceManagedEgressIpAddresses: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_9)).annotate({
      description:
        "The list of egress IP addresses of this connector. These IP addresses are assigned automatically when you create the connector.",
    }),
  ),
  Status: Schema.optionalKey(ConnectorStatus),
  ErrorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: "Detailed error message when Connector in ERRORED status",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
});

export type AWSConnectorRequest = typeof AWSConnectorRequestSchema.Type;

export const AWSConnectorRequestSchema = ResourceInputProperties;

/**
 * The AWSConnectorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("transfer"),
  resource: Schema.tag("connector"),
});

/**
 * The AWSConnectorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectorResource<
  Props = AWSConnectorProps,
> extends ResourceDeclaration<
  typeof AWSConnectorResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ConnectorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorId() {
    return this.readOutput(
      "ConnectorId",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.ConnectorId),
    );
  }
  /**
   * The ServiceManagedEgressIpAddresses getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceManagedEgressIpAddresses() {
    return this.readOutput(
      "ServiceManagedEgressIpAddresses",
      Schema.requiredKey(
        AWSConnectorOutputsSchema.fields.ServiceManagedEgressIpAddresses,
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
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.Status),
    );
  }
  /**
   * The ErrorMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ErrorMessage() {
    return this.readOutput(
      "ErrorMessage",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.ErrorMessage),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectorResource(fields);
}

/**
 * The AWSConnector function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnector = Effect.fn("AWSConnector")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConnectorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSConnectorPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConnectorResourceTypeSchema,
    {
      propsSchema: AWSConnectorPropsSchema,
      requestSchema: AWSConnectorRequestSchema,
      outputsSchema: AWSConnectorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConnectorResource = createAWSConnectorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

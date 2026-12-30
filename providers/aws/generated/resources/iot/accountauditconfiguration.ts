// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const AuditCheckConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "True if the check is enabled." }),
  ),
}).annotate({
  description: "The configuration for a specific audit check.",
  identifier: "AuditCheckConfiguration",
});

const ConfigValue = Schema.String.annotate({
  description: "The configValue for configuring audit checks.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "ConfigValue",
  }),
);

const CertExpirationCheckCustomConfiguration = Schema.Struct({
  CertExpirationThresholdInDays: Schema.optionalKey(ConfigValue),
}).annotate({
  description:
    "A structure containing the configName and corresponding configValue for configuring audit checks.",
  identifier: "CertExpirationCheckCustomConfiguration",
});

const DeviceCertExpirationAuditCheckConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "True if the check is enabled." }),
  ),
  Configuration: Schema.optionalKey(CertExpirationCheckCustomConfiguration),
}).annotate({
  description:
    "A structure containing the configName and corresponding configValue for configuring DeviceCertExpirationCheck.",
  identifier: "DeviceCertExpirationAuditCheckConfiguration",
});

const CertAgeCheckCustomConfiguration = Schema.Struct({
  CertAgeThresholdInDays: Schema.optionalKey(ConfigValue),
}).annotate({
  description:
    "A structure containing the configName and corresponding configValue for configuring audit checks.",
  identifier: "CertAgeCheckCustomConfiguration",
});

const DeviceCertAgeAuditCheckConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "True if the check is enabled." }),
  ),
  Configuration: Schema.optionalKey(CertAgeCheckCustomConfiguration),
}).annotate({
  description:
    "A structure containing the configName and corresponding configValue for configuring DeviceCertAgeCheck.",
  identifier: "DeviceCertAgeAuditCheckConfiguration",
});

const AuditCheckConfigurations = Schema.Struct({
  AuthenticatedCognitoRoleOverlyPermissiveCheck: Schema.optionalKey(
    AuditCheckConfiguration,
  ),
  CaCertificateExpiringCheck: Schema.optionalKey(AuditCheckConfiguration),
  CaCertificateKeyQualityCheck: Schema.optionalKey(AuditCheckConfiguration),
  ConflictingClientIdsCheck: Schema.optionalKey(AuditCheckConfiguration),
  DeviceCertificateExpiringCheck: Schema.optionalKey(
    DeviceCertExpirationAuditCheckConfiguration,
  ),
  DeviceCertificateKeyQualityCheck: Schema.optionalKey(AuditCheckConfiguration),
  DeviceCertificateSharedCheck: Schema.optionalKey(AuditCheckConfiguration),
  IotPolicyOverlyPermissiveCheck: Schema.optionalKey(AuditCheckConfiguration),
  IotRoleAliasAllowsAccessToUnusedServicesCheck: Schema.optionalKey(
    AuditCheckConfiguration,
  ),
  IotRoleAliasOverlyPermissiveCheck: Schema.optionalKey(
    AuditCheckConfiguration,
  ),
  LoggingDisabledCheck: Schema.optionalKey(AuditCheckConfiguration),
  RevokedCaCertificateStillActiveCheck: Schema.optionalKey(
    AuditCheckConfiguration,
  ),
  RevokedDeviceCertificateStillActiveCheck: Schema.optionalKey(
    AuditCheckConfiguration,
  ),
  UnauthenticatedCognitoRoleOverlyPermissiveCheck: Schema.optionalKey(
    AuditCheckConfiguration,
  ),
  IntermediateCaRevokedForActiveDeviceCertificatesCheck: Schema.optionalKey(
    AuditCheckConfiguration,
  ),
  IoTPolicyPotentialMisConfigurationCheck: Schema.optionalKey(
    AuditCheckConfiguration,
  ),
  DeviceCertificateAgeCheck: Schema.optionalKey(
    DeviceCertAgeAuditCheckConfiguration,
  ),
}).annotate({
  description:
    "Specifies which audit checks are enabled and disabled for this account.",
  identifier: "AuditCheckConfigurations",
});

const AuditNotificationTarget = Schema.Struct({
  TargetArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the target (SNS topic) to which audit notifications are sent.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the role that grants permission to send notifications to the target.",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "True if notifications to the target are enabled.",
    }),
  ),
}).annotate({ identifier: "AuditNotificationTarget" });

const AuditNotificationTargetConfigurations = Schema.Struct({
  Sns: Schema.optionalKey(AuditNotificationTarget),
}).annotate({
  description:
    "Information about the targets to which audit notifications are sent.",
  identifier: "AuditNotificationTargetConfigurations",
});

const ResourceInputProperties = Schema.Struct({
  AccountId: Schema.String.annotate({
    description:
      "Your 12-digit account ID (used as the primary identifier for the CloudFormation resource).",
  }).check(Schema.isMinCodePoints(12), Schema.isMaxCodePoints(12)),
  AuditCheckConfigurations: AuditCheckConfigurations,
  AuditNotificationTargetConfigurations: Schema.optionalKey(
    AuditNotificationTargetConfigurations,
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of the role that grants permission to AWS IoT to access information about your devices, policies, certificates and other items as required when performing an audit.",
  }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
});

export type AWSAccountAuditConfigurationProps =
  typeof AWSAccountAuditConfigurationPropsSchema.Type;

export const AWSAccountAuditConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "accountauditconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AccountId"]],
    },
    primaryIdentifier: ["/properties/AccountId"],
  });

export const AWSAccountAuditConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccountAuditConfigurationResourceSchema,
);

export type AWSAccountAuditConfigurationOutputs =
  typeof AWSAccountAuditConfigurationOutputsSchema.Type;

export const AWSAccountAuditConfigurationOutputsSchema = Schema.Struct({
  AccountId: Schema.String.annotate({
    description:
      "Your 12-digit account ID (used as the primary identifier for the CloudFormation resource).",
  }).check(Schema.isMinCodePoints(12), Schema.isMaxCodePoints(12)),
});

export type AWSAccountAuditConfigurationRequest =
  typeof AWSAccountAuditConfigurationRequestSchema.Type;

export const AWSAccountAuditConfigurationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSAccountAuditConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccountAuditConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("accountauditconfiguration"),
});

/**
 * The AWSAccountAuditConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccountAuditConfigurationResource<
  Props = AWSAccountAuditConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSAccountAuditConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      AWSAccountAuditConfigurationOutputsSchema.fields.AccountId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSAccountAuditConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSAccountAuditConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAccountAuditConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccountAuditConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSAccountAuditConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccountAuditConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccountAuditConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccountAuditConfigurationResource(fields);
}

/**
 * The AWSAccountAuditConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccountAuditConfiguration = Effect.fn(
  "AWSAccountAuditConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccountAuditConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSAccountAuditConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccountAuditConfigurationResourceTypeSchema,
    {
      propsSchema: AWSAccountAuditConfigurationPropsSchema,
      requestSchema: AWSAccountAuditConfigurationRequestSchema,
      outputsSchema: AWSAccountAuditConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccountAuditConfigurationResource =
    createAWSAccountAuditConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

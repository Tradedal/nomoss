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
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:iam::[0-9]+:role\\/[a-zA-Z0-9+=,.@_-]+$",
    "u",
  ),
);

const AwsIdc = Schema.Struct({
  IdcInstanceArn: Schema.String.annotate({
    description:
      "The ARN of the IAM Identity Center instance to use for authentication.",
  }),
  IdcRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Region where your IAM Identity Center instance is located.",
    }),
  ),
  IdcManagedApplicationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the managed application created in IAM Identity Center for this Argo CD capability. This application is automatically created and managed by EKS.",
    }),
  ),
}).annotate({
  description:
    "Configuration for integrating Argo CD with IAM Identity Center. This allows you to use your organization's identity provider for authentication to Argo CD.",
  identifier: "AwsIdc",
});

const SsoIdentity = Schema.Struct({
  Id: Schema.String.annotate({
    description:
      "The unique identifier of the IAM Identity Center user or group.",
  }),
  Type: Schema.Literals(["SSO_USER", "SSO_GROUP"]).annotate({
    description:
      "The type of identity. Valid values are SSO_USER or SSO_GROUP.",
  }),
}).annotate({
  description:
    "An IAM Identity Center identity (user or group) that can be assigned permissions in a capability.",
  identifier: "SsoIdentity",
});

const ArgoCdRoleMapping = Schema.Struct({
  Role: Schema.Literals(["ADMIN", "EDITOR", "VIEWER"]).annotate({
    description:
      "The Argo CD role to assign. Valid values are: ADMIN (full administrative access to Argo CD), EDITOR (edit access to Argo CD resources), or VIEWER (read-only access to Argo CD resources).",
  }),
  Identities: Schema.Array(SsoIdentity).annotate({
    description:
      "A list of IAM Identity Center identities (users or groups) that should be assigned this Argo CD role.",
  }),
}).annotate({
  description:
    "A mapping between an Argo CD role and IAM Identity Center identities. This defines which users or groups have specific permissions in Argo CD.",
  identifier: "ArgoCdRoleMapping",
});

const NetworkAccess = Schema.Struct({
  VpceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of VPC endpoint IDs to associate with the managed Argo CD API server endpoint. Each VPC endpoint provides private connectivity from a specific VPC to the Argo CD server. You can specify multiple VPC endpoint IDs to enable access from multiple VPCs.",
    }),
  ),
}).annotate({
  description:
    "Configuration for network access to the Argo CD capability's managed API server endpoint. By default, the Argo CD server is accessible via a public endpoint. You can optionally specify one or more VPC endpoint IDs to enable private connectivity from your VPCs.",
  identifier: "NetworkAccess",
});

const ArgoCd = Schema.Struct({
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Kubernetes namespace where Argo CD resources will be created. If not specified, the default namespace is used.",
    }),
  ),
  AwsIdc: AwsIdc,
  RbacRoleMappings: Schema.optionalKey(
    Schema.Array(ArgoCdRoleMapping).annotate({
      description:
        "A list of role mappings that define which IAM Identity Center users or groups have which Argo CD roles. Each mapping associates an Argo CD role (ADMIN, EDITOR, or VIEWER) with one or more IAM Identity Center identities.",
    }),
  ),
  NetworkAccess: Schema.optionalKey(NetworkAccess),
  ServerUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL of the Argo CD server. Use this URL to access the Argo CD web interface and API.",
    }),
  ),
}).annotate({
  description:
    "Configuration settings for an Argo CD capability. This includes the Kubernetes namespace, IAM Identity Center integration, RBAC role mappings, and network access configuration.",
  identifier: "ArgoCd",
});

const CapabilityConfiguration = Schema.Struct({
  ArgoCd: Schema.optionalKey(ArgoCd),
}).annotate({
  description:
    "Configuration settings for a capability. The structure of this object varies depending on the capability type.",
  identifier: "CapabilityConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ClusterName: Schema.String.annotate({
    description:
      "The name of the EKS cluster where you want to create the capability.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  CapabilityName: Schema.String.annotate({
    description:
      "A unique name for the capability. The name must be unique within your cluster and can contain alphanumeric characters, hyphens, and underscores.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  Type: Schema.Literals(["ARGOCD", "ACK", "KRO"]).annotate({
    description:
      "The type of capability to create. Valid values are: ACK (AWS Controllers for Kubernetes, which lets you manage AWS resources directly from Kubernetes), ARGOCD (Argo CD for GitOps-based continuous delivery), or KRO (Kube Resource Orchestrator for composing and managing custom Kubernetes resources).",
  }),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the IAM role that the capability uses to interact with AWS services. This role must have a trust policy that allows the EKS service principal to assume it, and it must have the necessary permissions for the capability type you're creating.",
  }).check(resourcePattern_1),
  DeletePropagationPolicy: Schema.Literal("RETAIN").annotate({
    description:
      "Specifies how Kubernetes resources managed by the capability should be handled when the capability is deleted. Currently, the only supported value is RETAIN which retains all Kubernetes resources managed by the capability when the capability is deleted.",
  }),
  Configuration: Schema.optionalKey(CapabilityConfiguration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSCapabilityProps = typeof AWSCapabilityPropsSchema.Type;

export const AWSCapabilityResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "eks",
  resource: "capability",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [
      ["ClusterName"],
      ["CapabilityName"],
      ["Type"],
      ["Configuration", "ArgoCd", "Namespace"],
      ["Configuration", "ArgoCd", "AwsIdc"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSCapabilityPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCapabilityResourceSchema,
);

export type AWSCapabilityOutputs = typeof AWSCapabilityOutputsSchema.Type;

export const AWSCapabilityOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the capability.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The current status of the capability. Valid values include: CREATING (the capability is being created), ACTIVE (the capability is running and available), UPDATING (the capability is being updated), DELETING (the capability is being deleted), CREATE_FAILED (the capability creation failed), UPDATE_FAILED (the capability update failed), or DELETE_FAILED (the capability deletion failed).",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Unix epoch timestamp in seconds for when the capability was created.",
    }),
  ),
  ModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Unix epoch timestamp in seconds for when the capability was last modified.",
    }),
  ),
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of the capability software that is currently running.",
    }),
  ),
});

export type AWSCapabilityRequest = typeof AWSCapabilityRequestSchema.Type;

export const AWSCapabilityRequestSchema = ResourceInputProperties;

/**
 * The AWSCapabilityResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCapabilityResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("eks"),
  resource: Schema.tag("capability"),
});

/**
 * The AWSCapabilityResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCapabilityResource<
  Props = AWSCapabilityProps,
> extends ResourceDeclaration<
  typeof AWSCapabilityResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCapabilityOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSCapabilityOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSCapabilityOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(AWSCapabilityOutputsSchema.fields.ModifiedAt),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSCapabilityOutputsSchema.fields.Version),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCapabilityOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCapabilityOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCapabilityDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCapabilityDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCapabilityResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCapabilityResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCapabilityResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCapabilityResource(fields);
}

/**
 * The AWSCapability function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCapability = Effect.fn("AWSCapability")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCapabilityProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCapabilityPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCapabilityResourceTypeSchema,
    {
      propsSchema: AWSCapabilityPropsSchema,
      requestSchema: AWSCapabilityRequestSchema,
      outputsSchema: AWSCapabilityOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCapabilityResource = createAWSCapabilityDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

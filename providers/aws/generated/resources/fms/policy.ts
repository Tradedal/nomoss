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
  new globalThis.RegExp("^([0-9]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([^\\s]*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9A-Z]{22}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])(\\/([0-9]|[1-2][0-9]|3[0-2]))$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))(\\/(1[0-2]|[0-9]))?$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^(tcp|udp|icmp|-1|([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5]))$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^([a-zA-Z0-9_.:/=+\\-@\\s]+)$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9A-Z-]{36}$", "u"),
);

const AccountId = Schema.String.annotate({
  description: "An AWS account ID.",
}).check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^([0-9]*)$",
    identifier: "AccountId",
  }),
);

const OrganizationalUnitId = Schema.String.annotate({
  description: "An Organizational Unit ID.",
}).check(
  Schema.isMinCodePoints(16),
  Schema.isMaxCodePoints(68),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
    identifier: "OrganizationalUnitId",
  }),
);

const IEMap = Schema.Struct({
  ACCOUNT: Schema.optionalKey(Schema.Array(AccountId)),
  ORGUNIT: Schema.optionalKey(Schema.Array(OrganizationalUnitId)),
}).annotate({
  description: "An FMS includeMap or excludeMap.",
  identifier: "IEMap",
});

const ResourceTag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ description: "A resource tag.", identifier: "ResourceTag" });

const ResourceType = Schema.String.annotate({
  description: "An AWS resource type",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^([^\\s]*)$",
    identifier: "ResourceType",
  }),
);

const Base62Id = Schema.String.annotate({ description: "A Base62 ID" }).check(
  Schema.isMinCodePoints(22),
  Schema.isMaxCodePoints(22),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^[a-z0-9A-Z]{22}$",
    identifier: "Base62Id",
  }),
);

const ManagedServiceData = Schema.String.annotate({
  description: "Firewall managed service data.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(30000).annotate({
    expected: "a string with at most 30000 code points",
    identifier: "ManagedServiceData",
  }),
);

const PolicyType = Schema.Literals([
  "WAF",
  "WAFV2",
  "SHIELD_ADVANCED",
  "SECURITY_GROUPS_COMMON",
  "SECURITY_GROUPS_CONTENT_AUDIT",
  "SECURITY_GROUPS_USAGE_AUDIT",
  "NETWORK_FIREWALL",
  "THIRD_PARTY_FIREWALL",
  "DNS_FIREWALL",
  "IMPORT_NETWORK_FIREWALL",
  "NETWORK_ACL_COMMON",
]).annotate({ description: "Firewall policy type.", identifier: "PolicyType" });

const FirewallDeploymentModel = Schema.Literals([
  "DISTRIBUTED",
  "CENTRALIZED",
]).annotate({
  description: "Firewall deployment mode.",
  identifier: "FirewallDeploymentModel",
});

const NetworkFirewallPolicy = Schema.Struct({
  FirewallDeploymentModel: FirewallDeploymentModel,
}).annotate({
  description: "Network firewall policy.",
  identifier: "NetworkFirewallPolicy",
});

const ThirdPartyFirewallPolicy = Schema.Struct({
  FirewallDeploymentModel: FirewallDeploymentModel,
}).annotate({
  description: "Third party firewall policy.",
  identifier: "ThirdPartyFirewallPolicy",
});

const NetworkAclEntry = Schema.Struct({
  CidrBlock: Schema.optionalKey(
    Schema.String.annotate({ description: "CIDR block." }).check(
      resourcePattern_5,
    ),
  ),
  Egress: Schema.Boolean.annotate({
    description: "Whether the entry is an egress entry.",
  }),
  IcmpTypeCode: Schema.optionalKey(
    Schema.Struct({
      Code: Schema.Number.annotate({ description: "Code." }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ),
      Type: Schema.Number.annotate({ description: "Type." }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ),
    }).annotate({ description: "ICMP type and code." }),
  ),
  Ipv6CidrBlock: Schema.optionalKey(
    Schema.String.annotate({ description: "IPv6 CIDR block." }).check(
      resourcePattern_6,
    ),
  ),
  PortRange: Schema.optionalKey(
    Schema.Struct({
      From: Schema.Number.annotate({ description: "From Port." }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(65535),
      ),
      To: Schema.Number.annotate({ description: "To Port." }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(65535),
      ),
    }).annotate({ description: "Port range." }),
  ),
  Protocol: Schema.String.annotate({ description: "Protocol." }).check(
    resourcePattern_7,
  ),
  RuleAction: Schema.Literals(["allow", "deny"]).annotate({
    description: "Rule Action.",
  }),
}).annotate({
  description: "Network ACL entry.",
  identifier: "NetworkAclEntry",
});

const NetworkAclEntryList = Schema.Array(NetworkAclEntry).annotate({
  description: "NetworkAcl entry list.",
  identifier: "NetworkAclEntryList",
});

const NetworkAclEntrySet = Schema.Union([
  Schema.Struct({
    FirstEntries: NetworkAclEntryList,
    ForceRemediateForFirstEntries: Schema.Boolean,
    LastEntries: Schema.optionalKey(NetworkAclEntryList),
    ForceRemediateForLastEntries: Schema.Boolean,
  }).annotate({ description: "Network ACL entry set." }),
  Schema.Struct({
    FirstEntries: Schema.optionalKey(NetworkAclEntryList),
    ForceRemediateForFirstEntries: Schema.Boolean,
    LastEntries: NetworkAclEntryList,
    ForceRemediateForLastEntries: Schema.Boolean,
  }).annotate({ description: "Network ACL entry set." }),
]).annotate({ identifier: "NetworkAclEntrySet" });

const NetworkAclCommonPolicy = Schema.Struct({
  NetworkAclEntrySet: NetworkAclEntrySet,
}).annotate({
  description: "Network ACL common policy.",
  identifier: "NetworkAclCommonPolicy",
});

const PolicyOption = Schema.Union(
  [
    Schema.Struct({
      NetworkFirewallPolicy: NetworkFirewallPolicy,
      ThirdPartyFirewallPolicy: Schema.optionalKey(ThirdPartyFirewallPolicy),
      NetworkAclCommonPolicy: Schema.optionalKey(NetworkAclCommonPolicy),
    }).annotate({ description: "Firewall policy option." }),
    Schema.Struct({
      NetworkFirewallPolicy: Schema.optionalKey(NetworkFirewallPolicy),
      ThirdPartyFirewallPolicy: ThirdPartyFirewallPolicy,
      NetworkAclCommonPolicy: Schema.optionalKey(NetworkAclCommonPolicy),
    }).annotate({ description: "Firewall policy option." }),
    Schema.Struct({
      NetworkFirewallPolicy: Schema.optionalKey(NetworkFirewallPolicy),
      ThirdPartyFirewallPolicy: Schema.optionalKey(ThirdPartyFirewallPolicy),
      NetworkAclCommonPolicy: NetworkAclCommonPolicy,
    }).annotate({ description: "Firewall policy option." }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "PolicyOption" });

const SecurityServicePolicyData = Schema.Struct({
  ManagedServiceData: Schema.optionalKey(ManagedServiceData),
  Type: PolicyType,
  PolicyOption: Schema.optionalKey(PolicyOption),
}).annotate({
  description: "Firewall security service policy data.",
  identifier: "SecurityServicePolicyData",
});

const PolicyTag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
}).annotate({ description: "A policy tag.", identifier: "PolicyTag" });

const ResourceInputProperties = Schema.Struct({
  ExcludeMap: Schema.optionalKey(IEMap),
  ExcludeResourceTags: Schema.Boolean,
  IncludeMap: Schema.optionalKey(IEMap),
  PolicyName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_8,
  ),
  PolicyDescription: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_8),
  ),
  RemediationEnabled: Schema.Boolean,
  ResourceTags: Schema.optionalKey(
    Schema.Array(ResourceTag).check(Schema.isMaxLength(50)),
  ),
  ResourceTagLogicalOperator: Schema.optionalKey(
    Schema.Literals(["AND", "OR"]),
  ),
  ResourceType: Schema.optionalKey(ResourceType),
  ResourceTypeList: Schema.optionalKey(Schema.Array(ResourceType)),
  ResourceSetIds: Schema.optionalKey(
    Schema.Array(Base62Id).check(Schema.isUnique()),
  ),
  SecurityServicePolicyData: SecurityServicePolicyData,
  DeleteAllPolicyResources: Schema.optionalKey(Schema.Boolean),
  ResourcesCleanUp: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(Schema.Array(PolicyTag)),
});

const ResourceArn = Schema.String.annotate({
  description: "A resource ARN.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^([^\\s]*)$",
    identifier: "ResourceArn",
  }),
);

export type AWSPolicyProps = typeof AWSPolicyPropsSchema.Type;

export const AWSPolicyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "fms",
  resource: "policy",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSPolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPolicyResourceSchema,
);

export type AWSPolicyOutputs = typeof AWSPolicyOutputsSchema.Type;

export const AWSPolicyOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(ResourceArn),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_9,
    ),
  ),
});

export type AWSPolicyRequest = typeof AWSPolicyRequestSchema.Type;

export const AWSPolicyRequestSchema = ResourceInputProperties;

/**
 * The AWSPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("fms"),
  resource: Schema.tag("policy"),
});

/**
 * The AWSPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPolicyResource<
  Props = AWSPolicyProps,
> extends ResourceDeclaration<typeof AWSPolicyResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPolicyOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPolicyDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPolicyResource(fields);
}

/**
 * The AWSPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPolicy = Effect.fn("AWSPolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPolicyPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPolicyResourceTypeSchema,
    {
      propsSchema: AWSPolicyPropsSchema,
      requestSchema: AWSPolicyRequestSchema,
      outputsSchema: AWSPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPolicyResource = createAWSPolicyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

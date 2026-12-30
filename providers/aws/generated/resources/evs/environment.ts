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
    "^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\/(3[0-2]|[1-2][0-9]|[0-9])$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^acl-[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([a-zA-Z0-9\\-]*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^pg-[a-f0-9]{8}([a-f0-9]{9})?$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^h-[a-f0-9]{8}([a-f0-9]{9})?$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,100}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^vpc-[a-f0-9]{8}([a-f0-9]{9})?$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[a-f0-9]{8}([a-f0-9]{9})?$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9]{5}-[a-zA-Z0-9]{5}-[a-zA-Z0-9]{5}-[a-zA-Z0-9]{5}-[a-zA-Z0-9]{5}$",
    "u",
  ),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^(env-[a-zA-Z0-9]{10})$", "u"),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov):evs:[a-z]{2}-[a-z]+-[0-9]:[0-9]{12}:environment\\/[a-zA-Z0-9_-]+$",
    "u",
  ),
);

const InitialVlanInfo = Schema.Struct({
  Cidr: Schema.String.check(resourcePattern_1),
}).annotate({ identifier: "InitialVlanInfo" });

const NetworkAclId = Schema.String.check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^acl-[a-zA-Z0-9_-]+$",
    identifier: "NetworkAclId",
  }),
);

const HostName = Schema.String.check(
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^([a-zA-Z0-9\\-]*)$",
    identifier: "HostName",
  }),
);

const HostInfoForCreate = Schema.Struct({
  HostName: HostName,
  KeyName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_4,
  ),
  InstanceType: Schema.Literals(["i4i.metal", "i7i.metal-24xl"]),
  PlacementGroupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(25),
      resourcePattern_5,
    ),
  ),
  DedicatedHostId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(25),
      resourcePattern_6,
    ),
  ),
})
  .check(
    Schema.makeFilter(
      (input: object) =>
        !Object.hasOwn(input, "PlacementGroupId") ||
        !Object.hasOwn(input, "DedicatedHostId"),
    ),
  )
  .annotate({ identifier: "HostInfoForCreate" });

const RouteServerPeering = Schema.String.check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(21).annotate({
    expected: "a string with at most 21 code points",
    identifier: "RouteServerPeering",
  }),
);

const SecurityGroupId = Schema.String.check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(25),
  resourcePattern_7.annotate({
    expected: "a string matching the RegExp ^sg-[0-9a-zA-Z]*$",
    identifier: "SecurityGroupId",
  }),
);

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
  EnvironmentName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of an EVS environment",
    }).check(resourcePattern_8),
  ),
  KmsKeyId: Schema.optionalKey(Schema.String),
  VpcId: Schema.String.check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(21),
    resourcePattern_9,
  ),
  ServiceAccessSubnetId: Schema.String.check(
    Schema.isMinCodePoints(15),
    Schema.isMaxCodePoints(24),
    resourcePattern_10,
  ),
  VcfVersion: Schema.Literals(["VCF-5.2.1", "VCF-5.2.2", "SELF_DEPLOYED"]),
  TermsAccepted: Schema.Boolean,
  LicenseInfo: Schema.optionalKey(
    Schema.Struct({
      SolutionKey: Schema.String.check(resourcePattern_11),
      VsanKey: Schema.String.check(resourcePattern_11),
    }).annotate({
      description: "The license information for an EVS environment",
    }),
  ),
  InitialVlans: Schema.optionalKey(
    Schema.Struct({
      VmkManagement: InitialVlanInfo,
      VmManagement: InitialVlanInfo,
      VMotion: InitialVlanInfo,
      VSan: InitialVlanInfo,
      VTep: InitialVlanInfo,
      EdgeVTep: InitialVlanInfo,
      NsxUpLink: InitialVlanInfo,
      Hcx: InitialVlanInfo,
      IsHcxPublic: Schema.optionalKey(Schema.Boolean),
      HcxNetworkAclId: Schema.optionalKey(NetworkAclId),
      ExpansionVlan1: InitialVlanInfo,
      ExpansionVlan2: InitialVlanInfo,
    }).annotate({
      description:
        "The initial Vlan configuration only required upon creation. Modification after creation will have no effect",
    }),
  ),
  Hosts: Schema.optionalKey(
    Schema.Array(HostInfoForCreate)
      .annotate({
        description:
          "The initial hosts for environment only required upon creation. Modification after creation will have no effect",
      })
      .check(Schema.isMinLength(4), Schema.isMaxLength(4)),
  ),
  ConnectivityInfo: Schema.optionalKey(
    Schema.Struct({
      PrivateRouteServerPeerings: Schema.Array(RouteServerPeering).check(
        Schema.isMinLength(2),
        Schema.isMaxLength(2),
      ),
    }),
  ),
  VcfHostnames: Schema.optionalKey(
    Schema.Struct({
      VCenter: HostName,
      Nsx: HostName,
      NsxManager1: HostName,
      NsxManager2: HostName,
      NsxManager3: HostName,
      NsxEdge1: HostName,
      NsxEdge2: HostName,
      SddcManager: HostName,
      CloudBuilder: HostName,
    }),
  ),
  SiteId: Schema.optionalKey(Schema.String),
  ServiceAccessSecurityGroups: Schema.optionalKey(
    Schema.Struct({
      SecurityGroups: Schema.optionalKey(Schema.Array(SecurityGroupId)),
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

const CheckResult = Schema.Literals(["PASSED", "FAILED", "UNKNOWN"]).annotate({
  identifier: "CheckResult",
});

const Check = Schema.Struct({
  Type: Schema.Literals([
    "KEY_REUSE",
    "KEY_COVERAGE",
    "REACHABILITY",
    "VCF_VERSION",
    "HOST_COUNT",
  ]),
  Result: CheckResult,
  ImpairedSince: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Check" });

const Secret = Schema.Struct({
  SecretArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Secret" });

const EnvironmentState = Schema.Literals([
  "CREATING",
  "CREATED",
  "DELETING",
  "DELETED",
  "CREATE_FAILED",
]).annotate({ identifier: "EnvironmentState" });

const Timestamp = Schema.String.annotate({ identifier: "Timestamp" });

export type AWSEnvironmentProps = typeof AWSEnvironmentPropsSchema.Type;

export const AWSEnvironmentResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "evs",
    resource: "environment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["EnvironmentName"],
        ["VpcId"],
        ["ServiceAccessSubnetId"],
        ["VcfVersion"],
        ["TermsAccepted"],
        ["LicenseInfo"],
        ["ConnectivityInfo"],
        ["VcfHostnames"],
        ["SiteId"],
        ["KmsKeyId"],
        ["ServiceAccessSecurityGroups"],
      ],
    },
    primaryIdentifier: ["/properties/EnvironmentId"],
  },
);

export const AWSEnvironmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEnvironmentResourceSchema,
);

export type AWSEnvironmentOutputs = typeof AWSEnvironmentOutputsSchema.Type;

export const AWSEnvironmentOutputsSchema = Schema.Struct({
  EnvironmentId: Schema.optionalKey(Schema.String.check(resourcePattern_12)),
  Checks: Schema.optionalKey(Schema.Array(Check)),
  EnvironmentArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_13,
    ),
  ),
  Credentials: Schema.optionalKey(Schema.Array(Secret)),
  EnvironmentState: Schema.optionalKey(EnvironmentState),
  StateDetails: Schema.optionalKey(Schema.String),
  CreatedAt: Schema.optionalKey(Timestamp),
  ModifiedAt: Schema.optionalKey(Timestamp),
});

export type AWSEnvironmentRequest = typeof AWSEnvironmentRequestSchema.Type;

export const AWSEnvironmentRequestSchema = ResourceInputProperties;

/**
 * The AWSEnvironmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnvironmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("evs"),
  resource: Schema.tag("environment"),
});

/**
 * The AWSEnvironmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnvironmentResource<
  Props = AWSEnvironmentProps,
> extends ResourceDeclaration<
  typeof AWSEnvironmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The EnvironmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentId() {
    return this.readOutput(
      "EnvironmentId",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.EnvironmentId),
    );
  }
  /**
   * The Checks getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Checks() {
    return this.readOutput(
      "Checks",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.Checks),
    );
  }
  /**
   * The EnvironmentArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentArn() {
    return this.readOutput(
      "EnvironmentArn",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.EnvironmentArn),
    );
  }
  /**
   * The Credentials getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Credentials() {
    return this.readOutput(
      "Credentials",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.Credentials),
    );
  }
  /**
   * The EnvironmentState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentState() {
    return this.readOutput(
      "EnvironmentState",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.EnvironmentState),
    );
  }
  /**
   * The StateDetails getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StateDetails() {
    return this.readOutput(
      "StateDetails",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.StateDetails),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.ModifiedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEnvironmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEnvironmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEnvironmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnvironmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEnvironmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnvironmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnvironmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnvironmentResource(fields);
}

/**
 * The AWSEnvironment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnvironment = Effect.fn("AWSEnvironment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEnvironmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEnvironmentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEnvironmentResourceTypeSchema,
    {
      propsSchema: AWSEnvironmentPropsSchema,
      requestSchema: AWSEnvironmentRequestSchema,
      outputsSchema: AWSEnvironmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEnvironmentResource = createAWSEnvironmentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

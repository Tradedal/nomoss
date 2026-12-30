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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-zA-Z]{8,17}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-zA-Z]{8,17}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):secretsmanager:[a-z0-9-]+:\\d{12}:secret:[a-zA-Z0-9/_+=.@-]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):iam::[0-9]{12}:role\\/.+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^(aws\\.browser\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):browser(-custom)?\\/(aws\\.browser\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
    "u",
  ),
);

const BrowserNetworkMode = Schema.Literals(["PUBLIC", "VPC"]).annotate({
  description: "Network modes supported by browser",
  identifier: "BrowserNetworkMode",
});

const SecurityGroupId = Schema.String.annotate({
  description: "Security group id",
}).check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^sg-[0-9a-zA-Z]{8,17}$",
    identifier: "SecurityGroupId",
  }),
);

const SecurityGroups = Schema.Array(SecurityGroupId)
  .annotate({ description: "Security groups for VPC" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(16).annotate({
      expected: "a value with a length of at most 16",
      identifier: "SecurityGroups",
    }),
  );

const SubnetId = Schema.String.annotate({ description: "Subnet id" }).check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^subnet-[0-9a-zA-Z]{8,17}$",
    identifier: "SubnetId",
  }),
);

const Subnets = Schema.Array(SubnetId)
  .annotate({ description: "Subnets for VPC" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(16).annotate({
      expected: "a value with a length of at most 16",
      identifier: "Subnets",
    }),
  );

const VpcConfig = Schema.Struct({
  SecurityGroups: SecurityGroups,
  Subnets: Subnets,
}).annotate({
  description: "Network mode configuration for VPC",
  identifier: "VpcConfig",
});

const BrowserNetworkConfiguration = Schema.Struct({
  NetworkMode: BrowserNetworkMode,
  VpcConfig: Schema.optionalKey(VpcConfig),
}).annotate({
  description: "Network configuration for browser",
  identifier: "BrowserNetworkConfiguration",
});

const S3Location = Schema.Struct({
  Bucket: Schema.String.check(resourcePattern_3),
  Prefix: Schema.String.check(Schema.isMinLength(1)),
}).annotate({
  description: "S3 Location Configuration",
  identifier: "S3Location",
});

const RecordingConfig = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  S3Location: Schema.optionalKey(S3Location),
}).annotate({
  description: "Recording configuration for browser",
  identifier: "RecordingConfig",
});

const BrowserSigning = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: "Browser signing configuration",
  identifier: "BrowserSigning",
});

const CertificateLocation = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description: "Secrets Manager secret ARN.",
  }).check(resourcePattern_4),
}).annotate({
  description: "Certificate location in Secrets Manager.",
  identifier: "CertificateLocation",
});

const Certificate = Schema.Struct({
  CertificateLocation: CertificateLocation,
}).annotate({
  description: "A root CA certificate configuration.",
  identifier: "Certificate",
});

const CertificateList = Schema.Array(Certificate)
  .annotate({ description: "List of root CA certificates." })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(10).annotate({
      expected: "a value with a length of at most 10",
      identifier: "CertificateList",
    }),
  );

const BrowserEnterprisePolicyType = Schema.Literals([
  "MANAGED",
  "RECOMMENDED",
]).annotate({
  description: "The type of browser enterprise policy.",
  identifier: "BrowserEnterprisePolicyType",
});

const BrowserEnterprisePolicy = Schema.Struct({
  Location: S3Location,
  Type: BrowserEnterprisePolicyType,
}).annotate({
  description: "Browser enterprise policy configuration.",
  identifier: "BrowserEnterprisePolicy",
});

const BrowserEnterprisePolicies = Schema.Array(BrowserEnterprisePolicy)
  .annotate({ description: "List of browser enterprise policies." })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(10).annotate({
      expected: "a value with a length of at most 10",
      identifier: "BrowserEnterprisePolicies",
    }),
  );

const RoleArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the IAM role.",
}).check(
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):iam::[0-9]{12}:role\\/.+$",
    identifier: "RoleArn",
  }),
);

const TagsMap = Schema.Record(
  Schema.String.check(resourcePattern_6),
  Schema.Union([
    Schema.String.annotate({ description: "Value of a tag" }).check(
      Schema.isMaxCodePoints(256),
      resourcePattern_6,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Value of a tag" }).check(
        Schema.isMaxCodePoints(256),
        resourcePattern_6,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap",
});

const BrowserId = Schema.String.annotate({
  description: "The id of the browser.",
}).check(
  resourcePattern_7.annotate({
    expected:
      "a string matching the RegExp ^(aws\\.browser\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
    identifier: "BrowserId",
  }),
);

const BrowserArn = Schema.String.annotate({
  description: "The ARN of a Browser resource.",
}).check(
  resourcePattern_8.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):browser(-custom)?\\/(aws\\.browser\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
    identifier: "BrowserArn",
  }),
);

const BrowserStatus = Schema.Literals([
  "CREATING",
  "CREATE_FAILED",
  "READY",
  "DELETING",
  "DELETE_FAILED",
  "DELETED",
]).annotate({ description: "Status of browser", identifier: "BrowserStatus" });

const TagsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_6),
  Schema.String.annotate({ description: "Value of a tag" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_6,
  ),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap_1",
});

export type AWSBrowserCustomProps = typeof AWSBrowserCustomPropsSchema.Type;

export const AWSBrowserCustomResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "browsercustom",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["Description"],
        ["NetworkConfiguration"],
        ["RecordingConfig"],
        ["BrowserSigning"],
        ["Certificates"],
        ["EnterprisePolicies"],
        ["ExecutionRoleArn"],
      ],
    },
    primaryIdentifier: ["/properties/BrowserId"],
  });

export const AWSBrowserCustomPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({ description: "The name of the browser." }),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the browser.",
      }),
    ),
    NetworkConfiguration: BrowserNetworkConfiguration,
    RecordingConfig: Schema.optionalKey(RecordingConfig),
    BrowserSigning: Schema.optionalKey(BrowserSigning),
    Certificates: Schema.optionalKey(CertificateList),
    EnterprisePolicies: Schema.optionalKey(BrowserEnterprisePolicies),
    ExecutionRoleArn: Schema.optionalKey(RoleArn),
    Tags: Schema.optionalKey(TagsMap),
  }),
  AWSBrowserCustomResourceSchema,
);

export type AWSBrowserCustomOutputs = typeof AWSBrowserCustomOutputsSchema.Type;

export const AWSBrowserCustomOutputsSchema = Schema.Struct({
  BrowserId: Schema.optionalKey(BrowserId),
  BrowserArn: Schema.optionalKey(BrowserArn),
  Status: Schema.optionalKey(BrowserStatus),
  FailureReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reason for failure if the browser creation or operation failed.",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp when the browser was created.",
      format: "date-time",
    }),
  ),
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp when the browser was last updated.",
      format: "date-time",
    }),
  ),
});

export type AWSBrowserCustomRequest = typeof AWSBrowserCustomRequestSchema.Type;

export const AWSBrowserCustomRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the browser." }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the browser." }),
  ),
  NetworkConfiguration: BrowserNetworkConfiguration,
  RecordingConfig: Schema.optionalKey(RecordingConfig),
  BrowserSigning: Schema.optionalKey(BrowserSigning),
  Certificates: Schema.optionalKey(CertificateList),
  EnterprisePolicies: Schema.optionalKey(BrowserEnterprisePolicies),
  ExecutionRoleArn: Schema.optionalKey(RoleArn),
  Tags: Schema.optionalKey(TagsMap_1),
});

/**
 * The AWSBrowserCustomResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBrowserCustomResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("browsercustom"),
});

/**
 * The AWSBrowserCustomResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBrowserCustomResource<
  Props = AWSBrowserCustomProps,
> extends ResourceDeclaration<
  typeof AWSBrowserCustomResourceTypeSchema.Type,
  Props
> {
  /**
   * The BrowserId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BrowserId() {
    return this.readOutput(
      "BrowserId",
      Schema.requiredKey(AWSBrowserCustomOutputsSchema.fields.BrowserId),
    );
  }
  /**
   * The BrowserArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BrowserArn() {
    return this.readOutput(
      "BrowserArn",
      Schema.requiredKey(AWSBrowserCustomOutputsSchema.fields.BrowserArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSBrowserCustomOutputsSchema.fields.Status),
    );
  }
  /**
   * The FailureReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureReason() {
    return this.readOutput(
      "FailureReason",
      Schema.requiredKey(AWSBrowserCustomOutputsSchema.fields.FailureReason),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSBrowserCustomOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSBrowserCustomOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBrowserCustomOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBrowserCustomOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBrowserCustomDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBrowserCustomDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBrowserCustomResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBrowserCustomResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBrowserCustomResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBrowserCustomResource(fields);
}

/**
 * The AWSBrowserCustom function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBrowserCustom = Effect.fn("AWSBrowserCustom")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSBrowserCustomProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSBrowserCustomPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSBrowserCustomResourceTypeSchema,
      {
        propsSchema: AWSBrowserCustomPropsSchema,
        requestSchema: AWSBrowserCustomRequestSchema,
        outputsSchema: AWSBrowserCustomOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSBrowserCustomResource =
      createAWSBrowserCustomDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

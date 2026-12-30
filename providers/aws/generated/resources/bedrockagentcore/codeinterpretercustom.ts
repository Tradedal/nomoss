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
  new globalThis.RegExp(
    "^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):iam::[0-9]{12}:role\\/.+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-zA-Z]{8,17}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-zA-Z]{8,17}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):secretsmanager:[a-z0-9-]+:\\d{12}:secret:[a-zA-Z0-9/_+=.@-]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(aws\\.codeinterpreter\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):code-interpreter(-custom)?\\/(aws\\.codeinterpreter\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
    "u",
  ),
);

const SandboxName = Schema.String.annotate({
  description: "The name of the sandbox.",
  identifier: "SandboxName",
});

const Description = Schema.String.annotate({
  description: "Description of the code interpreter.",
  identifier: "Description",
});

const RoleArn = Schema.String.annotate({
  description: "The ARN of the IAM role.",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):iam::[0-9]{12}:role\\/.+$",
    identifier: "RoleArn",
  }),
);

const CodeInterpreterNetworkMode = Schema.Literals([
  "PUBLIC",
  "SANDBOX",
  "VPC",
]).annotate({
  description: "Network modes supported by code interpreter",
  identifier: "CodeInterpreterNetworkMode",
});

const SecurityGroupId = Schema.String.annotate({
  description: "Security group id",
}).check(
  resourcePattern_2.annotate({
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
  resourcePattern_3.annotate({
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

const CodeInterpreterNetworkConfiguration = Schema.Struct({
  NetworkMode: CodeInterpreterNetworkMode,
  VpcConfig: Schema.optionalKey(VpcConfig),
}).annotate({
  description: "Network configuration for code interpreter",
  identifier: "CodeInterpreterNetworkConfiguration",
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

const TagsMap = Schema.Record(
  Schema.String.check(resourcePattern_5),
  Schema.Union([
    Schema.String.annotate({ description: "Value of a tag" }).check(
      Schema.isMaxCodePoints(256),
      resourcePattern_5,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Value of a tag" }).check(
        Schema.isMaxCodePoints(256),
        resourcePattern_5,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap",
});

const CodeInterpreterId = Schema.String.annotate({
  description: "The id of the code interpreter.",
}).check(
  resourcePattern_6.annotate({
    expected:
      "a string matching the RegExp ^(aws\\.codeinterpreter\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
    identifier: "CodeInterpreterId",
  }),
);

const CodeInterpreterArn = Schema.String.annotate({
  description: "The ARN of a CodeInterpreter resource.",
}).check(
  resourcePattern_7.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):code-interpreter(-custom)?\\/(aws\\.codeinterpreter\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
    identifier: "CodeInterpreterArn",
  }),
);

const CodeInterpreterStatus = Schema.Literals([
  "CREATING",
  "CREATE_FAILED",
  "READY",
  "DELETING",
  "DELETE_FAILED",
  "DELETED",
]).annotate({
  description: "Status of Code interpreter",
  identifier: "CodeInterpreterStatus",
});

const TagsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_5),
  Schema.String.annotate({ description: "Value of a tag" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_5,
  ),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap_1",
});

export type AWSCodeInterpreterCustomProps =
  typeof AWSCodeInterpreterCustomPropsSchema.Type;

export const AWSCodeInterpreterCustomResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "codeinterpretercustom",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["Description"],
        ["NetworkConfiguration"],
        ["Certificates"],
        ["ExecutionRoleArn"],
      ],
    },
    primaryIdentifier: ["/properties/CodeInterpreterId"],
  });

export const AWSCodeInterpreterCustomPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: SandboxName,
    Description: Schema.optionalKey(Description),
    ExecutionRoleArn: Schema.optionalKey(RoleArn),
    NetworkConfiguration: CodeInterpreterNetworkConfiguration,
    Certificates: Schema.optionalKey(CertificateList),
    Tags: Schema.optionalKey(TagsMap),
  }),
  AWSCodeInterpreterCustomResourceSchema,
);

export type AWSCodeInterpreterCustomOutputs =
  typeof AWSCodeInterpreterCustomOutputsSchema.Type;

export const AWSCodeInterpreterCustomOutputsSchema = Schema.Struct({
  CodeInterpreterId: Schema.optionalKey(CodeInterpreterId),
  CodeInterpreterArn: Schema.optionalKey(CodeInterpreterArn),
  Status: Schema.optionalKey(CodeInterpreterStatus),
  FailureReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reason for failure if the code interpreter creation or operation failed.",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp when the code interpreter was created.",
      format: "date-time",
    }),
  ),
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp when the code interpreter was last updated.",
      format: "date-time",
    }),
  ),
});

export type AWSCodeInterpreterCustomRequest =
  typeof AWSCodeInterpreterCustomRequestSchema.Type;

export const AWSCodeInterpreterCustomRequestSchema = Schema.Struct({
  Name: SandboxName,
  Description: Schema.optionalKey(Description),
  ExecutionRoleArn: Schema.optionalKey(RoleArn),
  NetworkConfiguration: CodeInterpreterNetworkConfiguration,
  Certificates: Schema.optionalKey(CertificateList),
  Tags: Schema.optionalKey(TagsMap_1),
});

/**
 * The AWSCodeInterpreterCustomResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCodeInterpreterCustomResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("codeinterpretercustom"),
});

/**
 * The AWSCodeInterpreterCustomResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCodeInterpreterCustomResource<
  Props = AWSCodeInterpreterCustomProps,
> extends ResourceDeclaration<
  typeof AWSCodeInterpreterCustomResourceTypeSchema.Type,
  Props
> {
  /**
   * The CodeInterpreterId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CodeInterpreterId() {
    return this.readOutput(
      "CodeInterpreterId",
      Schema.requiredKey(
        AWSCodeInterpreterCustomOutputsSchema.fields.CodeInterpreterId,
      ),
    );
  }
  /**
   * The CodeInterpreterArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CodeInterpreterArn() {
    return this.readOutput(
      "CodeInterpreterArn",
      Schema.requiredKey(
        AWSCodeInterpreterCustomOutputsSchema.fields.CodeInterpreterArn,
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
      Schema.requiredKey(AWSCodeInterpreterCustomOutputsSchema.fields.Status),
    );
  }
  /**
   * The FailureReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureReason() {
    return this.readOutput(
      "FailureReason",
      Schema.requiredKey(
        AWSCodeInterpreterCustomOutputsSchema.fields.FailureReason,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSCodeInterpreterCustomOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(
        AWSCodeInterpreterCustomOutputsSchema.fields.LastUpdatedAt,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSCodeInterpreterCustomOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCodeInterpreterCustomOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCodeInterpreterCustomDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCodeInterpreterCustomDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCodeInterpreterCustomResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCodeInterpreterCustomResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCodeInterpreterCustomResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCodeInterpreterCustomResource(fields);
}

/**
 * The AWSCodeInterpreterCustom function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCodeInterpreterCustom = Effect.fn("AWSCodeInterpreterCustom")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCodeInterpreterCustomProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSCodeInterpreterCustomPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCodeInterpreterCustomResourceTypeSchema,
      {
        propsSchema: AWSCodeInterpreterCustomPropsSchema,
        requestSchema: AWSCodeInterpreterCustomRequestSchema,
        outputsSchema: AWSCodeInterpreterCustomOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCodeInterpreterCustomResource =
      createAWSCodeInterpreterCustomDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

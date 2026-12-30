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
    "^([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|.*\\S.*)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^.*@.*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\u0020-\\u007E]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\W\\s\\S]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*:*:.*", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*:iam:.*", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_\\.]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*:auditmanager:.*", "u"),
);

const FrameworkId = Schema.String.annotate({
  description: "The identifier for the specified framework.",
}).check(
  Schema.isMinCodePoints(32),
  Schema.isMaxCodePoints(36),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|.*\\S.*)$",
    identifier: "FrameworkId",
  }),
);

const AccountId = Schema.String.annotate({
  description: "The identifier for the specified AWS account.",
}).check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[0-9]{12}$",
    identifier: "AccountId",
  }),
);

const EmailAddress = Schema.String.annotate({
  description: "The unique identifier for the email account.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(320),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^.*@.*$",
    identifier: "EmailAddress",
  }),
);

const AccountName = Schema.String.annotate({
  description: "The name of the specified AWS account.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(50),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^[\\u0020-\\u007E]+$",
    identifier: "AccountName",
  }),
);

const AWSAccount = Schema.Struct({
  Id: Schema.optionalKey(AccountId),
  EmailAddress: Schema.optionalKey(EmailAddress),
  Name: Schema.optionalKey(AccountName),
}).annotate({
  description: "The AWS account associated with the assessment.",
  identifier: "AWSAccount",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const Timestamp = Schema.Number.annotate({
  description:
    "The sequence of characters that identifies when the event occurred.",
}).check(
  Schema.isFinite().annotate({
    expected: "a finite number",
    identifier: "Timestamp",
  }),
);

const ControlSetId = Schema.String.annotate({
  description: "The identifier for the specified control set.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(300),
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp ^[\\w\\W\\s\\S]*$",
    identifier: "ControlSetId",
  }),
);

const CreatedBy = Schema.String.annotate({
  description: "The IAM user or role that performed the action.",
}).check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048),
  resourcePattern_6.annotate({
    expected: "a string matching the RegExp ^arn:.*:*:.*",
    identifier: "CreatedBy",
  }),
);

const IamArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the IAM user or role.",
}).check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048),
  resourcePattern_7.annotate({
    expected: "a string matching the RegExp ^arn:.*:iam:.*",
    identifier: "IamArn",
  }),
);

const AssessmentName = Schema.String.annotate({
  description: "The name of the related assessment.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(127),
  resourcePattern_8.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9-_\\.]+$",
    identifier: "AssessmentName",
  }),
);

const DelegationComment = Schema.String.annotate({
  description: "The comment related to the delegation.",
}).check(
  Schema.isMaxCodePoints(350),
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp ^[\\w\\W\\s\\S]*$",
    identifier: "DelegationComment",
  }),
);

const UUID = Schema.String.check(
  Schema.isMinCodePoints(36),
  Schema.isMaxCodePoints(36),
  resourcePattern_9.annotate({
    expected:
      "a string matching the RegExp ^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    identifier: "UUID",
  }),
);

const RoleType = Schema.Literals(["PROCESS_OWNER", "RESOURCE_OWNER"]).annotate({
  description: " The IAM role type.",
  identifier: "RoleType",
});

const DelegationStatus = Schema.Literals([
  "IN_PROGRESS",
  "UNDER_REVIEW",
  "COMPLETE",
]).annotate({
  description: "The status of the delegation.",
  identifier: "DelegationStatus",
});

const Delegation = Schema.Struct({
  LastUpdated: Schema.optionalKey(Timestamp),
  ControlSetId: Schema.optionalKey(ControlSetId),
  CreationTime: Schema.optionalKey(Timestamp),
  CreatedBy: Schema.optionalKey(CreatedBy),
  RoleArn: Schema.optionalKey(IamArn),
  AssessmentName: Schema.optionalKey(AssessmentName),
  Comment: Schema.optionalKey(DelegationComment),
  Id: Schema.optionalKey(UUID),
  RoleType: Schema.optionalKey(RoleType),
  AssessmentId: Schema.optionalKey(UUID),
  Status: Schema.optionalKey(DelegationStatus),
}).annotate({
  description: "The assignment of a control set to a delegate for review.",
  identifier: "Delegation",
});

const Role = Schema.Struct({
  RoleArn: Schema.optionalKey(IamArn),
  RoleType: Schema.optionalKey(RoleType),
}).annotate({
  description:
    "The wrapper that contains AWS Audit Manager role information, such as the role type and IAM ARN.",
  identifier: "Role",
});

const AWSServiceName = Schema.String.annotate({
  description: "The name of the AWS service.",
  identifier: "AWSServiceName",
});

const AWSService = Schema.Struct({
  ServiceName: Schema.optionalKey(AWSServiceName),
}).annotate({
  description: "An AWS service such as Amazon S3, AWS CloudTrail, and so on.",
  identifier: "AWSService",
});

const Scope = Schema.Struct({
  AwsAccounts: Schema.optionalKey(
    Schema.Array(AWSAccount).annotate({
      description: "The AWS accounts included in scope.",
    }),
  ),
  AwsServices: Schema.optionalKey(
    Schema.Array(AWSService).annotate({
      description: "The AWS services included in scope.",
    }),
  ),
}).annotate({
  description:
    "The wrapper that contains the AWS accounts and AWS services in scope for the assessment.",
  identifier: "Scope",
});

const S3Url = Schema.String.annotate({
  description: "The URL of the specified Amazon S3 bucket.",
  identifier: "S3Url",
});

const AssessmentReportDestinationType = Schema.Literal("S3").annotate({
  description: "The destination type, such as Amazon S3.",
  identifier: "AssessmentReportDestinationType",
});

const AssessmentReportsDestination = Schema.Struct({
  Destination: Schema.optionalKey(S3Url),
  DestinationType: Schema.optionalKey(AssessmentReportDestinationType),
}).annotate({
  description:
    "The destination in which evidence reports are stored for the specified assessment.",
  identifier: "AssessmentReportsDestination",
});

const AssessmentStatus = Schema.Literals(["ACTIVE", "INACTIVE"]).annotate({
  description: "The status of the specified assessment. ",
  identifier: "AssessmentStatus",
});

const AssessmentDescription = Schema.String.annotate({
  description: "The description of the specified assessment.",
  identifier: "AssessmentDescription",
});

const ResourceInputProperties = Schema.Struct({
  FrameworkId: Schema.optionalKey(FrameworkId),
  AwsAccount: Schema.optionalKey(AWSAccount),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags associated with the assessment.",
    }),
  ),
  Delegations: Schema.optionalKey(
    Schema.Array(Delegation).annotate({
      description: "The list of delegations.",
    }),
  ),
  Roles: Schema.optionalKey(
    Schema.Array(Role).annotate({
      description: "The list of roles for the specified assessment.",
    }),
  ),
  Scope: Schema.optionalKey(Scope),
  AssessmentReportsDestination: Schema.optionalKey(
    AssessmentReportsDestination,
  ),
  Status: Schema.optionalKey(AssessmentStatus),
  Name: Schema.optionalKey(AssessmentName),
  Description: Schema.optionalKey(AssessmentDescription),
});

const AssessmentArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the assessment.",
}).check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048),
  resourcePattern_10.annotate({
    expected: "a string matching the RegExp ^arn:.*:auditmanager:.*",
    identifier: "AssessmentArn",
  }),
);

export type AWSAssessmentProps = typeof AWSAssessmentPropsSchema.Type;

export const AWSAssessmentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "auditmanager",
  resource: "assessment",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["FrameworkId"], ["AwsAccount"]],
  },
  primaryIdentifier: ["/properties/AssessmentId"],
});

export const AWSAssessmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAssessmentResourceSchema,
);

export type AWSAssessmentOutputs = typeof AWSAssessmentOutputsSchema.Type;

export const AWSAssessmentOutputsSchema = Schema.Struct({
  AssessmentId: Schema.optionalKey(UUID),
  Arn: Schema.optionalKey(AssessmentArn),
  CreationTime: Schema.optionalKey(Timestamp),
});

export type AWSAssessmentRequest = typeof AWSAssessmentRequestSchema.Type;

export const AWSAssessmentRequestSchema = ResourceInputProperties;

/**
 * The AWSAssessmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAssessmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("auditmanager"),
  resource: Schema.tag("assessment"),
});

/**
 * The AWSAssessmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAssessmentResource<
  Props = AWSAssessmentProps,
> extends ResourceDeclaration<
  typeof AWSAssessmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssessmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssessmentId() {
    return this.readOutput(
      "AssessmentId",
      Schema.requiredKey(AWSAssessmentOutputsSchema.fields.AssessmentId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAssessmentOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSAssessmentOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAssessmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAssessmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAssessmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAssessmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAssessmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAssessmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAssessmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAssessmentResource(fields);
}

/**
 * The AWSAssessment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAssessment = Effect.fn("AWSAssessment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAssessmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAssessmentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAssessmentResourceTypeSchema,
    {
      propsSchema: AWSAssessmentPropsSchema,
      requestSchema: AWSAssessmentRequestSchema,
      outputsSchema: AWSAssessmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAssessmentResource = createAWSAssessmentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

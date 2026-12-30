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
  new globalThis.RegExp("^[a-zA-Z0-9:_/+=,@.#-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(addon\\.)?[\\sa-zA-Z0-9_]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^X-[a-zA-Z0-9-]{1,256}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(([0-9]|.|:|\\/)*)$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9!_.*'()/-]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-:/]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[xX]-[a-zA-Z0-9\\-]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z@+.-]+$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9-]+$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc):sns:[a-z]{2}-[a-z]+-\\d{1}:\\d{12}:[\\w\\-]{1,256}$",
    "u",
  ),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^[45]\\.[0-9]{1,3}\\.[0-9]{1,3}$", "u"),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^[45][0-9][0-9]$", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp("^[\\x20-\\x7e]+$", "u"),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp("^[\\r\\n\\x20-\\x7e]+$", "u"),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]+$", "u"),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]*$", "u"),
);

const RuleBooleanEmailAttribute = Schema.Literals([
  "READ_RECEIPT_REQUESTED",
  "TLS",
  "TLS_WRAPPED",
]).annotate({ identifier: "RuleBooleanEmailAttribute" });

const Analysis = Schema.Struct({
  Analyzer: Schema.String.check(resourcePattern_1),
  ResultField: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
}).annotate({ identifier: "Analysis" });

const RuleAddressListEmailAttribute = Schema.Literals([
  "RECIPIENT",
  "MAIL_FROM",
  "SENDER",
  "FROM",
  "TO",
  "CC",
]).annotate({ identifier: "RuleAddressListEmailAttribute" });

const RuleIsInAddressList = Schema.Struct({
  Attribute: RuleAddressListEmailAttribute,
  AddressLists: Schema.Array(Schema.String).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique(),
  ),
}).annotate({ identifier: "RuleIsInAddressList" });

const RuleBooleanToEvaluate = Schema.Union(
  [
    Schema.Struct({ Attribute: RuleBooleanEmailAttribute }).annotate({
      title: "Attribute",
    }),
    Schema.Struct({ Analysis: Analysis }).annotate({ title: "Analysis" }),
    Schema.Struct({ IsInAddressList: RuleIsInAddressList }).annotate({
      title: "IsInAddressList",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RuleBooleanToEvaluate" });

const RuleBooleanOperator = Schema.Literals(["IS_TRUE", "IS_FALSE"]).annotate({
  identifier: "RuleBooleanOperator",
});

const RuleBooleanExpression = Schema.Struct({
  Evaluate: RuleBooleanToEvaluate,
  Operator: RuleBooleanOperator,
}).annotate({ identifier: "RuleBooleanExpression" });

const RuleStringEmailAttribute = Schema.Literals([
  "MAIL_FROM",
  "HELO",
  "RECIPIENT",
  "SENDER",
  "FROM",
  "SUBJECT",
  "TO",
  "CC",
]).annotate({ identifier: "RuleStringEmailAttribute" });

const RuleClientCertificateAttribute = Schema.Literals([
  "CN",
  "SAN_RFC822_NAME",
  "SAN_DNS_NAME",
  "SAN_DIRECTORY_NAME",
  "SAN_UNIFORM_RESOURCE_IDENTIFIER",
  "SAN_IP_ADDRESS",
  "SAN_REGISTERED_ID",
  "SERIAL_NUMBER",
]).annotate({ identifier: "RuleClientCertificateAttribute" });

const RuleStringToEvaluate = Schema.Union(
  [
    Schema.Struct({ Attribute: RuleStringEmailAttribute }).annotate({
      title: "Attribute",
    }),
    Schema.Struct({
      MimeHeaderAttribute: Schema.String.check(resourcePattern_3),
    }).annotate({ title: "MimeHeaderAttribute" }),
    Schema.Struct({ Analysis: Analysis }).annotate({ title: "Analysis" }),
    Schema.Struct({
      ClientCertificateAttribute: RuleClientCertificateAttribute,
    }).annotate({ title: "ClientCertificateAttribute" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RuleStringToEvaluate" });

const RuleStringOperator = Schema.Literals([
  "EQUALS",
  "NOT_EQUALS",
  "STARTS_WITH",
  "ENDS_WITH",
  "CONTAINS",
]).annotate({ identifier: "RuleStringOperator" });

const RuleStringExpression = Schema.Struct({
  Evaluate: RuleStringToEvaluate,
  Operator: RuleStringOperator,
  Values: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
}).annotate({ identifier: "RuleStringExpression" });

const RuleNumberEmailAttribute = Schema.Literal("MESSAGE_SIZE").annotate({
  identifier: "RuleNumberEmailAttribute",
});

const RuleNumberToEvaluate = Schema.Union(
  [
    Schema.Struct({ Attribute: RuleNumberEmailAttribute }).annotate({
      title: "Attribute",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RuleNumberToEvaluate" });

const RuleNumberOperator = Schema.Literals([
  "EQUALS",
  "NOT_EQUALS",
  "LESS_THAN",
  "GREATER_THAN",
  "LESS_THAN_OR_EQUAL",
  "GREATER_THAN_OR_EQUAL",
]).annotate({ identifier: "RuleNumberOperator" });

const RuleNumberExpression = Schema.Struct({
  Evaluate: RuleNumberToEvaluate,
  Operator: RuleNumberOperator,
  Value: Schema.Finite,
}).annotate({ identifier: "RuleNumberExpression" });

const RuleIpEmailAttribute = Schema.Literal("SOURCE_IP").annotate({
  identifier: "RuleIpEmailAttribute",
});

const RuleIpToEvaluate = Schema.Union(
  [
    Schema.Struct({ Attribute: RuleIpEmailAttribute }).annotate({
      title: "Attribute",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RuleIpToEvaluate" });

const RuleIpOperator = Schema.Literals([
  "CIDR_MATCHES",
  "NOT_CIDR_MATCHES",
]).annotate({ identifier: "RuleIpOperator" });

const RuleIpExpression = Schema.Struct({
  Evaluate: RuleIpToEvaluate,
  Operator: RuleIpOperator,
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(43),
      resourcePattern_4,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
}).annotate({ identifier: "RuleIpExpression" });

const RuleVerdictAttribute = Schema.Literals(["SPF", "DKIM"]).annotate({
  identifier: "RuleVerdictAttribute",
});

const RuleVerdictToEvaluate = Schema.Union(
  [
    Schema.Struct({ Attribute: RuleVerdictAttribute }).annotate({
      title: "Attribute",
    }),
    Schema.Struct({ Analysis: Analysis }).annotate({ title: "Analysis" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RuleVerdictToEvaluate" });

const RuleVerdictOperator = Schema.Literals(["EQUALS", "NOT_EQUALS"]).annotate({
  identifier: "RuleVerdictOperator",
});

const RuleVerdict = Schema.Literals([
  "PASS",
  "FAIL",
  "GRAY",
  "PROCESSING_FAILED",
]).annotate({ identifier: "RuleVerdict" });

const RuleVerdictExpression = Schema.Struct({
  Evaluate: RuleVerdictToEvaluate,
  Operator: RuleVerdictOperator,
  Values: Schema.Array(RuleVerdict).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
}).annotate({ identifier: "RuleVerdictExpression" });

const RuleDmarcOperator = Schema.Literals(["EQUALS", "NOT_EQUALS"]).annotate({
  identifier: "RuleDmarcOperator",
});

const RuleDmarcPolicy = Schema.Literals([
  "NONE",
  "QUARANTINE",
  "REJECT",
]).annotate({ identifier: "RuleDmarcPolicy" });

const RuleDmarcExpression = Schema.Struct({
  Operator: RuleDmarcOperator,
  Values: Schema.Array(RuleDmarcPolicy).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
}).annotate({ identifier: "RuleDmarcExpression" });

const RuleCondition = Schema.Union(
  [
    Schema.Struct({ BooleanExpression: RuleBooleanExpression }).annotate({
      title: "BooleanExpression",
    }),
    Schema.Struct({ StringExpression: RuleStringExpression }).annotate({
      title: "StringExpression",
    }),
    Schema.Struct({ NumberExpression: RuleNumberExpression }).annotate({
      title: "NumberExpression",
    }),
    Schema.Struct({ IpExpression: RuleIpExpression }).annotate({
      title: "IpExpression",
    }),
    Schema.Struct({ VerdictExpression: RuleVerdictExpression }).annotate({
      title: "VerdictExpression",
    }),
    Schema.Struct({ DmarcExpression: RuleDmarcExpression }).annotate({
      title: "DmarcExpression",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RuleCondition" });

const DropAction = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "DropAction",
});

const ActionFailurePolicy = Schema.Literals(["CONTINUE", "DROP"]).annotate({
  identifier: "ActionFailurePolicy",
});

const MailFrom = Schema.Literals(["REPLACE", "PRESERVE"]).annotate({
  identifier: "MailFrom",
});

const RelayAction = Schema.Struct({
  ActionFailurePolicy: Schema.optionalKey(ActionFailurePolicy),
  Relay: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  MailFrom: Schema.optionalKey(MailFrom),
}).annotate({ identifier: "RelayAction" });

const ArchiveAction = Schema.Struct({
  ActionFailurePolicy: Schema.optionalKey(ActionFailurePolicy),
  TargetArchive: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
}).annotate({ identifier: "ArchiveAction" });

const S3Action = Schema.Struct({
  ActionFailurePolicy: Schema.optionalKey(ActionFailurePolicy),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  S3Bucket: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(62),
    resourcePattern_5,
  ),
  S3Prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(62),
      resourcePattern_6,
    ),
  ),
  S3SseKmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_7,
    ),
  ),
}).annotate({ identifier: "S3Action" });

const SendAction = Schema.Struct({
  ActionFailurePolicy: Schema.optionalKey(ActionFailurePolicy),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
}).annotate({ identifier: "SendAction" });

const AddHeaderAction = Schema.Struct({
  HeaderName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_8,
  ),
  HeaderValue: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
}).annotate({ identifier: "AddHeaderAction" });

const ReplaceRecipientAction = Schema.Struct({
  ReplaceWith: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(254), resourcePattern_9),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
  ),
}).annotate({ identifier: "ReplaceRecipientAction" });

const DeliverToMailboxAction = Schema.Struct({
  ActionFailurePolicy: Schema.optionalKey(ActionFailurePolicy),
  MailboxArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
}).annotate({ identifier: "DeliverToMailboxAction" });

const DeliverToQBusinessAction = Schema.Struct({
  ActionFailurePolicy: Schema.optionalKey(ActionFailurePolicy),
  ApplicationId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_10,
  ),
  IndexId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_10,
  ),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
}).annotate({ identifier: "DeliverToQBusinessAction" });

const SnsNotificationEncoding = Schema.Literals(["UTF-8", "BASE64"]).annotate({
  identifier: "SnsNotificationEncoding",
});

const SnsNotificationPayloadType = Schema.Literals([
  "CONTENT",
  "HEADERS",
]).annotate({ identifier: "SnsNotificationPayloadType" });

const SnsAction = Schema.Struct({
  ActionFailurePolicy: Schema.optionalKey(ActionFailurePolicy),
  TopicArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_11,
  ),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  Encoding: Schema.optionalKey(SnsNotificationEncoding),
  PayloadType: Schema.optionalKey(SnsNotificationPayloadType),
}).annotate({ identifier: "SnsAction" });

const BounceAction = Schema.Struct({
  ActionFailurePolicy: Schema.optionalKey(ActionFailurePolicy),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  Sender: Schema.String.check(Schema.isMaxCodePoints(254), resourcePattern_9),
  StatusCode: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(9),
    resourcePattern_12,
  ),
  SmtpReplyCode: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(3),
    resourcePattern_13,
  ),
  DiagnosticMessage: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_14,
  ),
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(500),
      resourcePattern_15,
    ),
  ),
}).annotate({ identifier: "BounceAction" });

const LambdaInvocationType = Schema.Literals([
  "EVENT",
  "REQUEST_RESPONSE",
]).annotate({ identifier: "LambdaInvocationType" });

const InvokeLambdaAction = Schema.Struct({
  ActionFailurePolicy: Schema.optionalKey(ActionFailurePolicy),
  FunctionArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  InvocationType: LambdaInvocationType,
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  RetryTimeMinutes: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2160),
    ),
  ),
}).annotate({ identifier: "InvokeLambdaAction" });

const RuleAction = Schema.Union(
  [
    Schema.Struct({ Drop: DropAction }).annotate({ title: "Drop" }),
    Schema.Struct({ Relay: RelayAction }).annotate({ title: "Relay" }),
    Schema.Struct({ Archive: ArchiveAction }).annotate({ title: "Archive" }),
    Schema.Struct({ WriteToS3: S3Action }).annotate({ title: "WriteToS3" }),
    Schema.Struct({ Send: SendAction }).annotate({ title: "Send" }),
    Schema.Struct({ AddHeader: AddHeaderAction }).annotate({
      title: "AddHeader",
    }),
    Schema.Struct({ ReplaceRecipient: ReplaceRecipientAction }).annotate({
      title: "ReplaceRecipient",
    }),
    Schema.Struct({ DeliverToMailbox: DeliverToMailboxAction }).annotate({
      title: "DeliverToMailbox",
    }),
    Schema.Struct({ DeliverToQBusiness: DeliverToQBusinessAction }).annotate({
      title: "DeliverToQBusiness",
    }),
    Schema.Struct({ PublishToSns: SnsAction }).annotate({
      title: "PublishToSns",
    }),
    Schema.Struct({ Bounce: BounceAction }).annotate({ title: "Bounce" }),
    Schema.Struct({ InvokeLambda: InvokeLambdaAction }).annotate({
      title: "InvokeLambda",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RuleAction" });

const Rule = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_16,
    ),
  ),
  Conditions: Schema.optionalKey(
    Schema.Array(RuleCondition).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Unless: Schema.optionalKey(
    Schema.Array(RuleCondition).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Actions: Schema.Array(RuleAction).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
}).annotate({ identifier: "Rule" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_17,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_18),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  RuleSetName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_16,
    ),
  ),
  Rules: Schema.Array(Rule).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(40),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSMailManagerRuleSetProps =
  typeof AWSMailManagerRuleSetPropsSchema.Type;

export const AWSMailManagerRuleSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "mailmanagerruleset",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/RuleSetId"],
  });

export const AWSMailManagerRuleSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMailManagerRuleSetResourceSchema,
);

export type AWSMailManagerRuleSetOutputs =
  typeof AWSMailManagerRuleSetOutputsSchema.Type;

export const AWSMailManagerRuleSetOutputsSchema = Schema.Struct({
  RuleSetArn: Schema.optionalKey(Schema.String),
  RuleSetId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
});

export type AWSMailManagerRuleSetRequest =
  typeof AWSMailManagerRuleSetRequestSchema.Type;

export const AWSMailManagerRuleSetRequestSchema = ResourceInputProperties;

/**
 * The AWSMailManagerRuleSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMailManagerRuleSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("mailmanagerruleset"),
});

/**
 * The AWSMailManagerRuleSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMailManagerRuleSetResource<
  Props = AWSMailManagerRuleSetProps,
> extends ResourceDeclaration<
  typeof AWSMailManagerRuleSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The RuleSetArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleSetArn() {
    return this.readOutput(
      "RuleSetArn",
      Schema.requiredKey(AWSMailManagerRuleSetOutputsSchema.fields.RuleSetArn),
    );
  }
  /**
   * The RuleSetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleSetId() {
    return this.readOutput(
      "RuleSetId",
      Schema.requiredKey(AWSMailManagerRuleSetOutputsSchema.fields.RuleSetId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMailManagerRuleSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSMailManagerRuleSetOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMailManagerRuleSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMailManagerRuleSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMailManagerRuleSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMailManagerRuleSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMailManagerRuleSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMailManagerRuleSetResource(fields);
}

/**
 * The AWSMailManagerRuleSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMailManagerRuleSet = Effect.fn("AWSMailManagerRuleSet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMailManagerRuleSetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMailManagerRuleSetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMailManagerRuleSetResourceTypeSchema,
      {
        propsSchema: AWSMailManagerRuleSetPropsSchema,
        requestSchema: AWSMailManagerRuleSetRequestSchema,
        outputsSchema: AWSMailManagerRuleSetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMailManagerRuleSetResource =
      createAWSMailManagerRuleSetDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

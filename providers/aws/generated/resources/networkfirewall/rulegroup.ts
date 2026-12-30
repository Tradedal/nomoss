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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_]{1,32}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(arn:aws.*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^([a-fA-F\\d:\\.]+\\/\\d{1,3})$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_ ]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$", "u"),
);

const VariableDefinition = Schema.String.check(
  Schema.isMinLength(1),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^.*$",
    identifier: "VariableDefinition",
  }),
);

const IPSet = Schema.Struct({
  Definition: Schema.optionalKey(Schema.Array(VariableDefinition)),
}).annotate({ identifier: "IPSet" });

const PortSet = Schema.Struct({
  Definition: Schema.optionalKey(Schema.Array(VariableDefinition)),
}).annotate({ identifier: "PortSet" });

const RuleVariables = Schema.Struct({
  IPSets: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_2), IPSet),
  ),
  PortSets: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_2), PortSet),
  ),
}).annotate({ identifier: "RuleVariables" });

const ResourceArn = Schema.String.annotate({
  description: "A resource ARN.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^(arn:aws.*)$",
    identifier: "ResourceArn",
  }),
);

const IPSetReference = Schema.Struct({
  ReferenceArn: Schema.optionalKey(ResourceArn),
}).annotate({ identifier: "IPSetReference" });

const ReferenceSets = Schema.Struct({
  IPSetReferences: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_2), IPSetReference),
  ),
}).annotate({ identifier: "ReferenceSets" });

const RulesString = Schema.String.check(
  Schema.isMaxCodePoints(1000000).annotate({
    expected: "a string with at most 1000000 code points",
    identifier: "RulesString",
  }),
);

const TargetType = Schema.Literals(["TLS_SNI", "HTTP_HOST"]).annotate({
  identifier: "TargetType",
});

const GeneratedRulesType = Schema.Literals([
  "ALLOWLIST",
  "DENYLIST",
  "ALERTLIST",
  "REJECTLIST",
]).annotate({ identifier: "GeneratedRulesType" });

const RulesSourceList = Schema.Struct({
  Targets: Schema.Array(Schema.String),
  TargetTypes: Schema.Array(TargetType),
  GeneratedRulesType: GeneratedRulesType,
}).annotate({ identifier: "RulesSourceList" });

const Port = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^.*$",
    identifier: "Port",
  }),
);

const Header = Schema.Struct({
  Protocol: Schema.Literals([
    "IP",
    "TCP",
    "UDP",
    "ICMP",
    "HTTP",
    "FTP",
    "TLS",
    "SMB",
    "DNS",
    "DCERPC",
    "SSH",
    "SMTP",
    "IMAP",
    "MSN",
    "KRB5",
    "IKEV2",
    "TFTP",
    "NTP",
    "DHCP",
  ]),
  Source: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_1,
  ),
  SourcePort: Port,
  Direction: Schema.Literals(["FORWARD", "ANY"]),
  Destination: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_1,
  ),
  DestinationPort: Port,
}).annotate({ identifier: "Header" });

const Setting = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(8192),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^.*$",
    identifier: "Setting",
  }),
);

const RuleOption = Schema.Struct({
  Keyword: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Settings: Schema.optionalKey(Schema.Array(Setting)),
}).annotate({ identifier: "RuleOption" });

const StatefulRule = Schema.Struct({
  Action: Schema.Literals(["PASS", "DROP", "ALERT", "REJECT"]),
  Header: Header,
  RuleOptions: Schema.Array(RuleOption),
}).annotate({ identifier: "StatefulRule" });

const Address = Schema.Struct({
  AddressDefinition: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_4,
  ),
}).annotate({ identifier: "Address" });

const PortRangeBound = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535).annotate({
    expected: "a value less than or equal to 65535",
    identifier: "PortRangeBound",
  }),
);

const PortRange = Schema.Struct({
  FromPort: PortRangeBound,
  ToPort: PortRangeBound,
}).annotate({ identifier: "PortRange" });

const ProtocolNumber = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(255).annotate({
    expected: "a value less than or equal to 255",
    identifier: "ProtocolNumber",
  }),
);

const TCPFlag = Schema.Literals([
  "FIN",
  "SYN",
  "RST",
  "PSH",
  "ACK",
  "URG",
  "ECE",
  "CWR",
]).annotate({ identifier: "TCPFlag" });

const TCPFlagField = Schema.Struct({
  Flags: Schema.Array(TCPFlag),
  Masks: Schema.optionalKey(Schema.Array(TCPFlag)),
}).annotate({ identifier: "TCPFlagField" });

const MatchAttributes = Schema.Struct({
  Sources: Schema.optionalKey(Schema.Array(Address)),
  Destinations: Schema.optionalKey(Schema.Array(Address)),
  SourcePorts: Schema.optionalKey(Schema.Array(PortRange)),
  DestinationPorts: Schema.optionalKey(Schema.Array(PortRange)),
  Protocols: Schema.optionalKey(Schema.Array(ProtocolNumber)),
  TCPFlags: Schema.optionalKey(Schema.Array(TCPFlagField)),
}).annotate({ identifier: "MatchAttributes" });

const RuleDefinition = Schema.Struct({
  MatchAttributes: MatchAttributes,
  Actions: Schema.Array(Schema.String),
}).annotate({ identifier: "RuleDefinition" });

const StatelessRule = Schema.Struct({
  RuleDefinition: RuleDefinition,
  Priority: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
}).annotate({ identifier: "StatelessRule" });

const Dimension = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_5,
  ),
}).annotate({ identifier: "Dimension" });

const PublishMetricAction = Schema.Struct({
  Dimensions: Schema.Array(Dimension),
}).annotate({ identifier: "PublishMetricAction" });

const ActionDefinition = Schema.Struct({
  PublishMetricAction: Schema.optionalKey(PublishMetricAction),
}).annotate({ identifier: "ActionDefinition" });

const CustomAction = Schema.Struct({
  ActionName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_6,
  ),
  ActionDefinition: ActionDefinition,
}).annotate({ identifier: "CustomAction" });

const StatelessRulesAndCustomActions = Schema.Struct({
  StatelessRules: Schema.Array(StatelessRule),
  CustomActions: Schema.optionalKey(Schema.Array(CustomAction)),
}).annotate({ identifier: "StatelessRulesAndCustomActions" });

const RulesSource = Schema.Struct({
  RulesString: Schema.optionalKey(RulesString),
  RulesSourceList: Schema.optionalKey(RulesSourceList),
  StatefulRules: Schema.optionalKey(Schema.Array(StatefulRule)),
  StatelessRulesAndCustomActions: Schema.optionalKey(
    StatelessRulesAndCustomActions,
  ),
}).annotate({ identifier: "RulesSource" });

const RuleOrder = Schema.Literals([
  "DEFAULT_ACTION_ORDER",
  "STRICT_ORDER",
]).annotate({ identifier: "RuleOrder" });

const StatefulRuleOptions = Schema.Struct({
  RuleOrder: Schema.optionalKey(RuleOrder),
}).annotate({ identifier: "StatefulRuleOptions" });

const RuleGroup = Schema.Struct({
  RuleVariables: Schema.optionalKey(RuleVariables),
  ReferenceSets: Schema.optionalKey(ReferenceSets),
  RulesSource: RulesSource,
  StatefulRuleOptions: Schema.optionalKey(StatefulRuleOptions),
}).annotate({ identifier: "RuleGroup" });

const SummaryRuleOption = Schema.Literals(["SID", "MSG", "METADATA"]).annotate({
  identifier: "SummaryRuleOption",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_1),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  RuleGroupName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_7,
  ),
  RuleGroup: Schema.optionalKey(RuleGroup),
  Type: Schema.Literals(["STATELESS", "STATEFUL"]),
  Capacity: Schema.Int,
  SummaryConfiguration: Schema.optionalKey(
    Schema.Struct({
      RuleOptions: Schema.optionalKey(Schema.Array(SummaryRuleOption)),
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

export type AWSRuleGroupProps = typeof AWSRuleGroupPropsSchema.Type;

export const AWSRuleGroupResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "networkfirewall",
  resource: "rulegroup",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["RuleGroupName"], ["Capacity"], ["Type"]],
  },
  primaryIdentifier: ["/properties/RuleGroupArn"],
});

export const AWSRuleGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRuleGroupResourceSchema,
);

export type AWSRuleGroupOutputs = typeof AWSRuleGroupOutputsSchema.Type;

export const AWSRuleGroupOutputsSchema = Schema.Struct({
  RuleGroupArn: Schema.optionalKey(ResourceArn),
  RuleGroupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_8,
    ),
  ),
});

export type AWSRuleGroupRequest = typeof AWSRuleGroupRequestSchema.Type;

export const AWSRuleGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSRuleGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRuleGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkfirewall"),
  resource: Schema.tag("rulegroup"),
});

/**
 * The AWSRuleGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRuleGroupResource<
  Props = AWSRuleGroupProps,
> extends ResourceDeclaration<
  typeof AWSRuleGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The RuleGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleGroupArn() {
    return this.readOutput(
      "RuleGroupArn",
      Schema.requiredKey(AWSRuleGroupOutputsSchema.fields.RuleGroupArn),
    );
  }
  /**
   * The RuleGroupId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleGroupId() {
    return this.readOutput(
      "RuleGroupId",
      Schema.requiredKey(AWSRuleGroupOutputsSchema.fields.RuleGroupId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRuleGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRuleGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRuleGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRuleGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRuleGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRuleGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRuleGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRuleGroupResource(fields);
}

/**
 * The AWSRuleGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRuleGroup = Effect.fn("AWSRuleGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRuleGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRuleGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRuleGroupResourceTypeSchema,
    {
      propsSchema: AWSRuleGroupPropsSchema,
      requestSchema: AWSRuleGroupRequestSchema,
      outputsSchema: AWSRuleGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRuleGroupResource = createAWSRuleGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

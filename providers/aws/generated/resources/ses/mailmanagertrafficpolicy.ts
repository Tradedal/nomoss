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
  new globalThis.RegExp(
    "^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\/([0-9]|[12][0-9]|3[0-2])$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9])$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_\\-]+$", "u"),
);

const AcceptAction = Schema.Literals(["ALLOW", "DENY"]).annotate({
  identifier: "AcceptAction",
});

const IngressStringEmailAttribute = Schema.Literal("RECIPIENT").annotate({
  identifier: "IngressStringEmailAttribute",
});

const IngressAnalysis = Schema.Struct({
  Analyzer: Schema.String.check(resourcePattern_1),
  ResultField: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
}).annotate({ identifier: "IngressAnalysis" });

const IngressStringToEvaluate = Schema.Union(
  [
    Schema.Struct({ Attribute: IngressStringEmailAttribute }).annotate({
      title: "Attribute",
    }),
    Schema.Struct({ Analysis: IngressAnalysis }).annotate({
      title: "Analysis",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "IngressStringToEvaluate" });

const IngressStringOperator = Schema.Literals([
  "EQUALS",
  "NOT_EQUALS",
  "STARTS_WITH",
  "ENDS_WITH",
  "CONTAINS",
]).annotate({ identifier: "IngressStringOperator" });

const IngressStringExpression = Schema.Struct({
  Evaluate: IngressStringToEvaluate,
  Operator: IngressStringOperator,
  Values: Schema.Array(Schema.String),
}).annotate({ identifier: "IngressStringExpression" });

const IngressIpv4Attribute = Schema.Literal("SENDER_IP").annotate({
  identifier: "IngressIpv4Attribute",
});

const IngressIpToEvaluate = Schema.Union(
  [
    Schema.Struct({ Attribute: IngressIpv4Attribute }).annotate({
      title: "Attribute",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "IngressIpToEvaluate" });

const IngressIpOperator = Schema.Literals([
  "CIDR_MATCHES",
  "NOT_CIDR_MATCHES",
]).annotate({ identifier: "IngressIpOperator" });

const IngressIpv4Expression = Schema.Struct({
  Evaluate: IngressIpToEvaluate,
  Operator: IngressIpOperator,
  Values: Schema.Array(Schema.String.check(resourcePattern_3)),
}).annotate({ identifier: "IngressIpv4Expression" });

const IngressIpv6Attribute = Schema.Literal("SENDER_IPV6").annotate({
  identifier: "IngressIpv6Attribute",
});

const IngressIpv6ToEvaluate = Schema.Union(
  [
    Schema.Struct({ Attribute: IngressIpv6Attribute }).annotate({
      title: "Attribute",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "IngressIpv6ToEvaluate" });

const IngressIpv6Expression = Schema.Struct({
  Evaluate: IngressIpv6ToEvaluate,
  Operator: IngressIpOperator,
  Values: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(49), resourcePattern_4),
  ),
}).annotate({ identifier: "IngressIpv6Expression" });

const IngressTlsAttribute = Schema.Literal("TLS_PROTOCOL").annotate({
  identifier: "IngressTlsAttribute",
});

const IngressTlsProtocolToEvaluate = Schema.Union(
  [
    Schema.Struct({ Attribute: IngressTlsAttribute }).annotate({
      title: "Attribute",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "IngressTlsProtocolToEvaluate" });

const IngressTlsProtocolOperator = Schema.Literals([
  "MINIMUM_TLS_VERSION",
  "IS",
]).annotate({ identifier: "IngressTlsProtocolOperator" });

const IngressTlsProtocolAttribute = Schema.Literals([
  "TLS1_2",
  "TLS1_3",
]).annotate({ identifier: "IngressTlsProtocolAttribute" });

const IngressTlsProtocolExpression = Schema.Struct({
  Evaluate: IngressTlsProtocolToEvaluate,
  Operator: IngressTlsProtocolOperator,
  Value: IngressTlsProtocolAttribute,
}).annotate({ identifier: "IngressTlsProtocolExpression" });

const IngressAddressListEmailAttribute = Schema.Literal("RECIPIENT").annotate({
  identifier: "IngressAddressListEmailAttribute",
});

const IngressIsInAddressList = Schema.Struct({
  Attribute: IngressAddressListEmailAttribute,
  AddressLists: Schema.Array(Schema.String).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique(),
  ),
}).annotate({ identifier: "IngressIsInAddressList" });

const IngressBooleanToEvaluate = Schema.Union(
  [
    Schema.Struct({ Analysis: IngressAnalysis }).annotate({
      title: "Analysis",
    }),
    Schema.Struct({ IsInAddressList: IngressIsInAddressList }).annotate({
      title: "IsInAddressList",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "IngressBooleanToEvaluate" });

const IngressBooleanOperator = Schema.Literals([
  "IS_TRUE",
  "IS_FALSE",
]).annotate({ identifier: "IngressBooleanOperator" });

const IngressBooleanExpression = Schema.Struct({
  Evaluate: IngressBooleanToEvaluate,
  Operator: IngressBooleanOperator,
}).annotate({ identifier: "IngressBooleanExpression" });

const PolicyCondition = Schema.Union(
  [
    Schema.Struct({ StringExpression: IngressStringExpression }).annotate({
      title: "StringExpression",
    }),
    Schema.Struct({ IpExpression: IngressIpv4Expression }).annotate({
      title: "IpExpression",
    }),
    Schema.Struct({ Ipv6Expression: IngressIpv6Expression }).annotate({
      title: "Ipv6Expression",
    }),
    Schema.Struct({ TlsExpression: IngressTlsProtocolExpression }).annotate({
      title: "TlsExpression",
    }),
    Schema.Struct({ BooleanExpression: IngressBooleanExpression }).annotate({
      title: "BooleanExpression",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "PolicyCondition" });

const PolicyStatement = Schema.Struct({
  Conditions: Schema.Array(PolicyCondition).check(Schema.isMinLength(1)),
  Action: AcceptAction,
}).annotate({ identifier: "PolicyStatement" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_5,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_6),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DefaultAction: AcceptAction,
  MaxMessageSizeBytes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  PolicyStatements: Schema.Array(PolicyStatement),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
  TrafficPolicyName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_7,
    ),
  ),
});

export type AWSMailManagerTrafficPolicyProps =
  typeof AWSMailManagerTrafficPolicyPropsSchema.Type;

export const AWSMailManagerTrafficPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "mailmanagertrafficpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TrafficPolicyId"],
  });

export const AWSMailManagerTrafficPolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMailManagerTrafficPolicyResourceSchema,
);

export type AWSMailManagerTrafficPolicyOutputs =
  typeof AWSMailManagerTrafficPolicyOutputsSchema.Type;

export const AWSMailManagerTrafficPolicyOutputsSchema = Schema.Struct({
  TrafficPolicyArn: Schema.optionalKey(Schema.String),
  TrafficPolicyId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
});

export type AWSMailManagerTrafficPolicyRequest =
  typeof AWSMailManagerTrafficPolicyRequestSchema.Type;

export const AWSMailManagerTrafficPolicyRequestSchema = ResourceInputProperties;

/**
 * The AWSMailManagerTrafficPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMailManagerTrafficPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("mailmanagertrafficpolicy"),
});

/**
 * The AWSMailManagerTrafficPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMailManagerTrafficPolicyResource<
  Props = AWSMailManagerTrafficPolicyProps,
> extends ResourceDeclaration<
  typeof AWSMailManagerTrafficPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The TrafficPolicyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrafficPolicyArn() {
    return this.readOutput(
      "TrafficPolicyArn",
      Schema.requiredKey(
        AWSMailManagerTrafficPolicyOutputsSchema.fields.TrafficPolicyArn,
      ),
    );
  }
  /**
   * The TrafficPolicyId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrafficPolicyId() {
    return this.readOutput(
      "TrafficPolicyId",
      Schema.requiredKey(
        AWSMailManagerTrafficPolicyOutputsSchema.fields.TrafficPolicyId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSMailManagerTrafficPolicyOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSMailManagerTrafficPolicyOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMailManagerTrafficPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMailManagerTrafficPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMailManagerTrafficPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMailManagerTrafficPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMailManagerTrafficPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMailManagerTrafficPolicyResource(fields);
}

/**
 * The AWSMailManagerTrafficPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMailManagerTrafficPolicy = Effect.fn(
  "AWSMailManagerTrafficPolicy",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMailManagerTrafficPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSMailManagerTrafficPolicyPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMailManagerTrafficPolicyResourceTypeSchema,
    {
      propsSchema: AWSMailManagerTrafficPolicyPropsSchema,
      requestSchema: AWSMailManagerTrafficPolicyRequestSchema,
      outputsSchema: AWSMailManagerTrafficPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMailManagerTrafficPolicyResource =
    createAWSMailManagerTrafficPolicyDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

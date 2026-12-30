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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const TargetAddress = Schema.Struct({
  Ip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "One IP address that you want to forward DNS queries to. You can specify only IPv4 addresses. ",
    }),
  ),
  Ipv6: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "One IPv6 address that you want to forward DNS queries to. You can specify only IPv6 addresses. ",
    }),
  ),
  Port: Schema.optionalKey(
    Schema.String.annotate({
      description: "The port at Ip that you want to forward DNS queries to. ",
    }).check(Schema.isMaxCodePoints(65535)),
  ),
  Protocol: Schema.optionalKey(
    Schema.Literals(["Do53", "DoH"]).annotate({
      description: "The protocol that you want to use to forward DNS queries. ",
    }),
  ),
  ServerNameIndication: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The SNI of the target name servers for DoH/DoH-FIPS outbound endpoints",
    }).check(Schema.isMaxCodePoints(255)),
  ),
}).annotate({ identifier: "TargetAddress" });

const ResourceInputProperties = Schema.Struct({
  ResolverEndpointId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the endpoint that the rule is associated with.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  DomainName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "DNS queries for this domain name are forwarded to the IP addresses that are specified in TargetIps",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name for the Resolver rule",
    }).check(Schema.isMaxCodePoints(64)),
  ),
  RuleType: Schema.Literals([
    "FORWARD",
    "SYSTEM",
    "RECURSIVE",
    "DELEGATE",
  ]).annotate({
    description:
      "When you want to forward DNS queries for specified domain name to resolvers on your network, specify FORWARD. When you have a forwarding rule to forward DNS queries for a domain to your network and you want Resolver to process queries for a subdomain of that domain, specify SYSTEM.",
  }),
  DelegationRecord: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name server domain for queries to be delegated to if a query matches the delegation record.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to this resource.",
    }),
  ),
  TargetIps: Schema.optionalKey(
    Schema.Array(TargetAddress).annotate({
      description:
        "An array that contains the IP addresses and ports that an outbound endpoint forwards DNS queries to. Typically, these are the IP addresses of DNS resolvers on your network. Specify IPv4 addresses. IPv6 is not supported.",
    }),
  ),
});

export type AWSResolverRuleProps = typeof AWSResolverRulePropsSchema.Type;

export const AWSResolverRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53resolver",
    resource: "resolverrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RuleType"]],
    },
    primaryIdentifier: ["/properties/ResolverRuleId"],
  });

export const AWSResolverRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResolverRuleResourceSchema,
);

export type AWSResolverRuleOutputs = typeof AWSResolverRuleOutputsSchema.Type;

export const AWSResolverRuleOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the resolver rule.",
    }),
  ),
  ResolverRuleId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the endpoint that the rule is associated with.",
    }),
  ),
});

export type AWSResolverRuleRequest = typeof AWSResolverRuleRequestSchema.Type;

export const AWSResolverRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSResolverRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResolverRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53resolver"),
  resource: Schema.tag("resolverrule"),
});

/**
 * The AWSResolverRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResolverRuleResource<
  Props = AWSResolverRuleProps,
> extends ResourceDeclaration<
  typeof AWSResolverRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSResolverRuleOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ResolverRuleId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResolverRuleId() {
    return this.readOutput(
      "ResolverRuleId",
      Schema.requiredKey(AWSResolverRuleOutputsSchema.fields.ResolverRuleId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResolverRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResolverRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResolverRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResolverRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResolverRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResolverRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResolverRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResolverRuleResource(fields);
}

/**
 * The AWSResolverRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResolverRule = Effect.fn("AWSResolverRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSResolverRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSResolverRulePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSResolverRuleResourceTypeSchema,
    {
      propsSchema: AWSResolverRulePropsSchema,
      requestSchema: AWSResolverRuleRequestSchema,
      outputsSchema: AWSResolverRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSResolverRuleResource = createAWSResolverRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

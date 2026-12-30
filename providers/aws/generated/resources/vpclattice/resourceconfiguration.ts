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
  new globalThis.RegExp("^((\\d{1,5}-\\d{1,5})|(\\d+))$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^arn.*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^rcfg-[0-9a-z]{17}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!rcfg-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^dv-[a-fA-F0-9]{17}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9f\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}$",
    "u",
  ),
);

const PortRange = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(11),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^((\\d{1,5}-\\d{1,5})|(\\d+))$",
    identifier: "PortRange",
  }),
);

const IpResource = Schema.String.check(
  Schema.isMinCodePoints(4),
  Schema.isMaxCodePoints(39).annotate({
    expected: "a string with at most 39 code points",
    identifier: "IpResource",
  }),
);

const ArnResource = Schema.String.check(
  Schema.isMaxCodePoints(1224),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^arn.*",
    identifier: "ArnResource",
  }),
);

const DnsResource = Schema.Struct({
  IpAddressType: Schema.Literals(["IPV4", "IPV6", "DUALSTACK"]),
  DomainName: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(255),
  ),
}).annotate({ identifier: "DnsResource" });

const Id = Schema.String.check(
  Schema.isMinCodePoints(22),
  Schema.isMaxCodePoints(22),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^rcfg-[0-9a-z]{17}$",
    identifier: "Id",
  }),
);

const Tag = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  CustomDomainName: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(255)),
  ),
  PortRanges: Schema.optionalKey(Schema.Array(PortRange)),
  ResourceConfigurationDefinition: Schema.optionalKey(
    Schema.Union(
      [
        Schema.Struct({ IpResource: IpResource }).annotate({
          title: "IpResource",
        }),
        Schema.Struct({ ArnResource: ArnResource }).annotate({
          title: "ArnResource",
        }),
        Schema.Struct({ DnsResource: DnsResource }).annotate({
          title: "DnsResource",
        }),
      ],
      { mode: "oneOf" },
    ),
  ),
  GroupDomain: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(255)),
  ),
  ResourceConfigurationAuthType: Schema.optionalKey(
    Schema.Literals(["NONE", "AWS_IAM"]),
  ),
  ResourceConfigurationGroupId: Schema.optionalKey(Id),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(40),
    resourcePattern_4,
  ),
  AllowAssociationToSharableServiceNetwork: Schema.optionalKey(Schema.Boolean),
  ProtocolType: Schema.optionalKey(Schema.Literal("TCP")),
  ResourceConfigurationType: Schema.Literals([
    "GROUP",
    "CHILD",
    "SINGLE",
    "ARN",
  ]),
  DomainVerificationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(20),
      resourcePattern_5,
    ),
  ),
  ResourceGatewayId: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
});

export type AWSResourceConfigurationProps =
  typeof AWSResourceConfigurationPropsSchema.Type;

export const AWSResourceConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "vpclattice",
    resource: "resourceconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ResourceGatewayId"],
        ["ResourceConfigurationType"],
        ["ProtocolType"],
        ["ResourceConfigurationAuthType"],
        ["CustomDomainName"],
        ["GroupDomain"],
        ["DomainVerificationId"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSResourceConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResourceConfigurationResourceSchema,
);

export type AWSResourceConfigurationOutputs =
  typeof AWSResourceConfigurationOutputsSchema.Type;

export const AWSResourceConfigurationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Id),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
});

export type AWSResourceConfigurationRequest =
  typeof AWSResourceConfigurationRequestSchema.Type;

export const AWSResourceConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSResourceConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("vpclattice"),
  resource: Schema.tag("resourceconfiguration"),
});

/**
 * The AWSResourceConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceConfigurationResource<
  Props = AWSResourceConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSResourceConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSResourceConfigurationOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSResourceConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSResourceConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSResourceConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSResourceConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceConfigurationResource(fields);
}

/**
 * The AWSResourceConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceConfiguration = Effect.fn("AWSResourceConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResourceConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSResourceConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResourceConfigurationResourceTypeSchema,
      {
        propsSchema: AWSResourceConfigurationPropsSchema,
        requestSchema: AWSResourceConfigurationRequestSchema,
        outputsSchema: AWSResourceConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResourceConfigurationResource =
      createAWSResourceConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

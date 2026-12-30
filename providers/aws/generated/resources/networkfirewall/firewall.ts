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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws.*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^vpc-[0-9a-f]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^tgw-[0-9a-z]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^tgw-attach-[0-9a-z]+$", "u"),
);

const ResourceArn = Schema.String.annotate({
  description: "A resource ARN.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^arn:aws.*$",
    identifier: "ResourceArn",
  }),
);

const SubnetMapping = Schema.Struct({
  SubnetId: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("subnet"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["SubnetId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({ description: "A SubnetId." }),
  ]),
  IPAddressType: Schema.optionalKey(
    Schema.String.annotate({ description: "A IPAddressType" }),
  ),
}).annotate({ identifier: "SubnetMapping" });

const AvailabilityZoneMapping = Schema.Struct({
  AvailabilityZone: Schema.String.annotate({
    description: "A AvailabilityZone",
  }),
}).annotate({ identifier: "AvailabilityZoneMapping" });

const ResourceInputItems = Schema.Array(AvailabilityZoneMapping).check(
  Schema.isUnique(),
);

const EnabledAnalysisType = Schema.Literals(["TLS_SNI", "HTTP_HOST"]).annotate({
  description: "An analysis type.",
  identifier: "EnabledAnalysisType",
});

const ResourceInputItems_1 = Schema.Array(EnabledAnalysisType).annotate({
  description:
    "The types of analysis to enable for the firewall. Can be TLS_SNI, HTTP_HOST, or both.",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(255)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_2 = Schema.Array(Tag).check(Schema.isUnique());

const EndpointId = Schema.String.annotate({
  description: "An endpoint Id.",
  identifier: "EndpointId",
});

const SubnetMapping_1 = Schema.Struct({
  SubnetId: Schema.String.annotate({ description: "A SubnetId." }),
  IPAddressType: Schema.optionalKey(
    Schema.String.annotate({ description: "A IPAddressType" }),
  ),
}).annotate({ identifier: "SubnetMapping_1" });

export type AWSFirewallProps = typeof AWSFirewallPropsSchema.Type;

export const AWSFirewallResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "networkfirewall",
  resource: "firewall",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["VpcId"], ["FirewallName"]],
  },
  primaryIdentifier: ["/properties/FirewallArn"],
});

export const AWSFirewallPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FirewallName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
    FirewallPolicyArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("networkfirewall"),
            resource: Schema.Literal("firewallpolicy"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FirewallPolicyArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      ResourceArn,
    ]),
    VpcId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("vpc"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["VpcId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          resourcePattern_3,
        ),
      ]),
    ),
    SubnetMappings: Schema.optionalKey(
      Schema.Array(SubnetMapping).check(Schema.isUnique()),
    ),
    AvailabilityZoneMappings: Schema.optionalKey(ResourceInputItems),
    DeleteProtection: Schema.optionalKey(Schema.Boolean),
    SubnetChangeProtection: Schema.optionalKey(Schema.Boolean),
    AvailabilityZoneChangeProtection: Schema.optionalKey(Schema.Boolean),
    FirewallPolicyChangeProtection: Schema.optionalKey(Schema.Boolean),
    TransitGatewayId: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_4),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_5),
    ),
    EnabledAnalysisTypes: Schema.optionalKey(ResourceInputItems_1),
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSFirewallResourceSchema,
);

export type AWSFirewallOutputs = typeof AWSFirewallOutputsSchema.Type;

export const AWSFirewallOutputsSchema = Schema.Struct({
  FirewallArn: Schema.optionalKey(ResourceArn),
  FirewallId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_6,
    ),
  ),
  TransitGatewayAttachmentId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_7,
    ),
  ),
  EndpointIds: Schema.optionalKey(Schema.Array(EndpointId)),
});

export type AWSFirewallRequest = typeof AWSFirewallRequestSchema.Type;

export const AWSFirewallRequestSchema = Schema.Struct({
  FirewallName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  FirewallPolicyArn: ResourceArn,
  VpcId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  SubnetMappings: Schema.optionalKey(
    Schema.Array(SubnetMapping_1).check(Schema.isUnique()),
  ),
  AvailabilityZoneMappings: Schema.optionalKey(ResourceInputItems),
  DeleteProtection: Schema.optionalKey(Schema.Boolean),
  SubnetChangeProtection: Schema.optionalKey(Schema.Boolean),
  AvailabilityZoneChangeProtection: Schema.optionalKey(Schema.Boolean),
  FirewallPolicyChangeProtection: Schema.optionalKey(Schema.Boolean),
  TransitGatewayId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_4),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_5),
  ),
  EnabledAnalysisTypes: Schema.optionalKey(ResourceInputItems_1),
  Tags: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSFirewallResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFirewallResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkfirewall"),
  resource: Schema.tag("firewall"),
});

/**
 * The AWSFirewallResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFirewallResource<
  Props = AWSFirewallProps,
> extends ResourceDeclaration<
  typeof AWSFirewallResourceTypeSchema.Type,
  Props
> {
  /**
   * The FirewallArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FirewallArn() {
    return this.readOutput(
      "FirewallArn",
      Schema.requiredKey(AWSFirewallOutputsSchema.fields.FirewallArn),
    );
  }
  /**
   * The FirewallId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FirewallId() {
    return this.readOutput(
      "FirewallId",
      Schema.requiredKey(AWSFirewallOutputsSchema.fields.FirewallId),
    );
  }
  /**
   * The TransitGatewayAttachmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayAttachmentId() {
    return this.readOutput(
      "TransitGatewayAttachmentId",
      Schema.requiredKey(
        AWSFirewallOutputsSchema.fields.TransitGatewayAttachmentId,
      ),
    );
  }
  /**
   * The EndpointIds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointIds() {
    return this.readOutput(
      "EndpointIds",
      Schema.requiredKey(AWSFirewallOutputsSchema.fields.EndpointIds),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFirewallOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFirewallOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFirewallDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFirewallDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFirewallResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFirewallResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFirewallResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFirewallResource(fields);
}

/**
 * The AWSFirewall function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFirewall = Effect.fn("AWSFirewall")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFirewallProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFirewallPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFirewallResourceTypeSchema,
    {
      propsSchema: AWSFirewallPropsSchema,
      requestSchema: AWSFirewallRequestSchema,
      outputsSchema: AWSFirewallOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFirewallResource = createAWSFirewallDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

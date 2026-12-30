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
  new globalThis.RegExp("^[A-Za-z0-9 ]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)(?:\\.(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?))+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^\\/.*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[0-9,\\-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9-]{0,61}[A-Za-z0-9]$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(https|http):\\/\\/(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)(?:\\.(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?))+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^(resourceArn|internalId|[a-zA-Z0-9+\\-=._:/@]+)$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:(aws|aws-cn|aws-us-gov):acm:([a-z0-9-]+):[0-9]{12}:certificate\\/.{1,2048}",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^(rtbapp-[a-z0-9-]{1,25}|rtb-gw-[a-z0-9-]{1,25})$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:rtbfabric:[a-zA-Z0-9_-]+:[0-9]{12}:gateway\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const Base64EncodedCertificateChain = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2097152).annotate({
    expected: "a string with at most 2097152 code points",
    identifier: "Base64EncodedCertificateChain",
  }),
);

const CertificateAuthorityCertificates = Schema.Array(
  Base64EncodedCertificateChain,
).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(1),
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "CertificateAuthorityCertificates",
  }),
);

const TrustStoreConfiguration = Schema.Struct({
  CertificateAuthorityCertificates: CertificateAuthorityCertificates,
}).annotate({ identifier: "TrustStoreConfiguration" });

const Description = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[A-Za-z0-9 ]+$",
    identifier: "Description",
  }),
);

const DomainName = Schema.String.check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)(?:\\.(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?))+$",
    identifier: "DomainName",
  }),
);

const Port = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(65535).annotate({
    expected: "a value less than or equal to 65535",
    identifier: "Port",
  }),
);

const GatewayType = Schema.Literals(["EXTERNAL", "INTERNAL"]).annotate({
  identifier: "GatewayType",
});

const AutoScalingGroupNameList = Schema.Array(Schema.String).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "AutoScalingGroupNameList",
  }),
);

const Protocol = Schema.Literals(["HTTP", "HTTPS"]).annotate({
  identifier: "Protocol",
});

const HealthCheckConfig = Schema.Struct({
  Path: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  TimeoutMs: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(100),
      Schema.isLessThanOrEqualTo(5000),
    ),
  ),
  HealthyThresholdCount: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  Port: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(80),
    Schema.isLessThanOrEqualTo(65535),
  ),
  StatusCodeMatcher: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(2000),
      resourcePattern_4,
    ),
  ),
  Protocol: Schema.optionalKey(Protocol),
  UnhealthyThresholdCount: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  IntervalSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(5),
      Schema.isLessThanOrEqualTo(60),
    ),
  ),
}).annotate({ identifier: "HealthCheckConfig" });

const AutoScalingGroupsConfiguration = Schema.Struct({
  AutoScalingGroupNameList: AutoScalingGroupNameList,
  HealthCheckConfig: Schema.optionalKey(HealthCheckConfig),
  RoleArn: Schema.String,
}).annotate({ identifier: "AutoScalingGroupsConfiguration" });

const EksEndpointsConfiguration = Schema.Struct({
  ClusterApiServerCaCertificateChain: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2097152),
  ),
  EndpointsResourceName: Schema.String.check(resourcePattern_5),
  ClusterApiServerEndpointUri: Schema.String.check(
    Schema.isMaxCodePoints(255),
    resourcePattern_6,
  ),
  ClusterName: Schema.String.check(resourcePattern_5),
  EndpointsResourceNamespace: Schema.String.check(resourcePattern_5),
  RoleArn: Schema.String,
}).annotate({ identifier: "EksEndpointsConfiguration" });

const ManagedEndpointConfiguration = Schema.Union(
  [
    Schema.Struct({
      AutoScalingGroupsConfiguration: AutoScalingGroupsConfiguration,
    }),
    Schema.Struct({ EksEndpointsConfiguration: EksEndpointsConfiguration }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ManagedEndpointConfiguration" });

const SubnetIds = Schema.Array(
  Schema.Union([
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
    Schema.String,
  ]),
)
  .annotate({
    description: "The ID of one or more subnets in order to create a gateway.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "SubnetIds",
    }),
  );

const SecurityGroupIds = Schema.Array(
  Schema.Union([Schema.String, Schema.String]),
)
  .annotate({
    description:
      "The ID of one or more security groups in order to create a gateway.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "SecurityGroupIds",
    }),
  );

const ListenerConfig = Schema.Struct({
  Protocols: Schema.Array(Protocol).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2),
  ),
}).annotate({ identifier: "ListenerConfig" });

const VpcId = Schema.String.check(
  Schema.isMinCodePoints(5),
  Schema.isMaxCodePoints(50).annotate({
    expected: "a string with at most 50 code points",
    identifier: "VpcId",
  }),
);

const Tag = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_7,
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const Tags = Schema.Array(Tag)
  .annotate({ description: "Tags to assign to the Responder Gateway." })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(50),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Tags",
    }),
  );

const AcmCertificateArn = Schema.String.check(
  resourcePattern_8.annotate({
    expected:
      "a string matching the RegExp arn:(aws|aws-cn|aws-us-gov):acm:([a-z0-9-]+):[0-9]{12}:certificate\\/.{1,2048}",
    identifier: "AcmCertificateArn",
  }),
);

const GatewayId = Schema.String.check(
  resourcePattern_9.annotate({
    expected:
      "a string matching the RegExp ^(rtbapp-[a-z0-9-]{1,25}|rtb-gw-[a-z0-9-]{1,25})$",
    identifier: "GatewayId",
  }),
);

const Arn = Schema.String.check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048),
  resourcePattern_10.annotate({
    expected:
      "a string matching the RegExp ^arn:aws:rtbfabric:[a-zA-Z0-9_-]+:[0-9]{12}:gateway\\/[a-zA-Z0-9-]+$",
    identifier: "Arn",
  }),
);

const ResponderGatewayStatus = Schema.Literals([
  "PENDING_CREATION",
  "ACTIVE",
  "PENDING_DELETION",
  "DELETED",
  "ERROR",
  "PENDING_UPDATE",
  "ISOLATED",
  "PENDING_ISOLATION",
  "PENDING_RESTORATION",
]).annotate({ identifier: "ResponderGatewayStatus" });

const CreatedTimestamp = Schema.String.annotate({
  identifier: "CreatedTimestamp",
});

const UpdatedTimestamp = Schema.String.annotate({
  identifier: "UpdatedTimestamp",
});

const ExternalInboundEndpoint = Schema.String.check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)(?:\\.(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?))+$",
    identifier: "ExternalInboundEndpoint",
  }),
);

const CertificateAssociationStatus = Schema.Literals([
  "PENDING_ASSOCIATION",
  "ASSOCIATED",
  "PENDING_DISASSOCIATION",
  "DISASSOCIATED",
  "EXPIRED",
  "FAILED",
]).annotate({ identifier: "CertificateAssociationStatus" });

const SubnetIds_1 = Schema.Array(Schema.String)
  .annotate({
    description: "The ID of one or more subnets in order to create a gateway.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "SubnetIds_1",
    }),
  );

export type AWSResponderGatewayProps =
  typeof AWSResponderGatewayPropsSchema.Type;

export const AWSResponderGatewayResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rtbfabric",
    resource: "respondergateway",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSResponderGatewayPropsSchema = annotateResourceSchema(
  Schema.Struct({
    TrustStoreConfiguration: Schema.optionalKey(TrustStoreConfiguration),
    Description: Schema.optionalKey(Description),
    DomainName: Schema.optionalKey(DomainName),
    Port: Port,
    GatewayType: Schema.optionalKey(GatewayType),
    ManagedEndpointConfiguration: Schema.optionalKey(
      ManagedEndpointConfiguration,
    ),
    SubnetIds: SubnetIds,
    SecurityGroupIds: SecurityGroupIds,
    ListenerConfig: Schema.optionalKey(ListenerConfig),
    VpcId: Schema.Union([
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
      VpcId,
    ]),
    Protocol: Protocol,
    Tags: Schema.optionalKey(Tags),
    AcmCertificateArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("certificatemanager"),
              resource: Schema.Literal("certificate"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["CertificateArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        AcmCertificateArn,
      ]),
    ),
  }),
  AWSResponderGatewayResourceSchema,
);

export type AWSResponderGatewayOutputs =
  typeof AWSResponderGatewayOutputsSchema.Type;

export const AWSResponderGatewayOutputsSchema = Schema.Struct({
  GatewayId: Schema.optionalKey(GatewayId),
  Arn: Schema.optionalKey(Arn),
  ResponderGatewayStatus: Schema.optionalKey(ResponderGatewayStatus),
  CreatedTimestamp: Schema.optionalKey(CreatedTimestamp),
  UpdatedTimestamp: Schema.optionalKey(UpdatedTimestamp),
  ExternalInboundEndpoint: Schema.optionalKey(ExternalInboundEndpoint),
  CertificateAssociationStatus: Schema.optionalKey(
    CertificateAssociationStatus,
  ),
});

export type AWSResponderGatewayRequest =
  typeof AWSResponderGatewayRequestSchema.Type;

export const AWSResponderGatewayRequestSchema = Schema.Struct({
  TrustStoreConfiguration: Schema.optionalKey(TrustStoreConfiguration),
  Description: Schema.optionalKey(Description),
  DomainName: Schema.optionalKey(DomainName),
  Port: Port,
  GatewayType: Schema.optionalKey(GatewayType),
  ManagedEndpointConfiguration: Schema.optionalKey(
    ManagedEndpointConfiguration,
  ),
  SubnetIds: SubnetIds_1,
  SecurityGroupIds: SecurityGroupIds,
  ListenerConfig: Schema.optionalKey(ListenerConfig),
  VpcId: VpcId,
  Protocol: Protocol,
  Tags: Schema.optionalKey(Tags),
  AcmCertificateArn: Schema.optionalKey(AcmCertificateArn),
});

/**
 * The AWSResponderGatewayRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSResponderGatewayRelationshipIssues = [
  {
    propertyPath: ["SecurityGroupIds", "*"],
    sourceType: "AWS::EC2::SecurityGroup",
    sourceProperties: [["GroupId"], ["Id"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSResponderGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResponderGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rtbfabric"),
  resource: Schema.tag("respondergateway"),
});

/**
 * The AWSResponderGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResponderGatewayResource<
  Props = AWSResponderGatewayProps,
> extends ResourceDeclaration<
  typeof AWSResponderGatewayResourceTypeSchema.Type,
  Props
> {
  /**
   * The GatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GatewayId() {
    return this.readOutput(
      "GatewayId",
      Schema.requiredKey(AWSResponderGatewayOutputsSchema.fields.GatewayId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSResponderGatewayOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ResponderGatewayStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResponderGatewayStatus() {
    return this.readOutput(
      "ResponderGatewayStatus",
      Schema.requiredKey(
        AWSResponderGatewayOutputsSchema.fields.ResponderGatewayStatus,
      ),
    );
  }
  /**
   * The CreatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTimestamp() {
    return this.readOutput(
      "CreatedTimestamp",
      Schema.requiredKey(
        AWSResponderGatewayOutputsSchema.fields.CreatedTimestamp,
      ),
    );
  }
  /**
   * The UpdatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedTimestamp() {
    return this.readOutput(
      "UpdatedTimestamp",
      Schema.requiredKey(
        AWSResponderGatewayOutputsSchema.fields.UpdatedTimestamp,
      ),
    );
  }
  /**
   * The ExternalInboundEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ExternalInboundEndpoint() {
    return this.readOutput(
      "ExternalInboundEndpoint",
      Schema.requiredKey(
        AWSResponderGatewayOutputsSchema.fields.ExternalInboundEndpoint,
      ),
    );
  }
  /**
   * The CertificateAssociationStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateAssociationStatus() {
    return this.readOutput(
      "CertificateAssociationStatus",
      Schema.requiredKey(
        AWSResponderGatewayOutputsSchema.fields.CertificateAssociationStatus,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResponderGatewayOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResponderGatewayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResponderGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResponderGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResponderGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResponderGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResponderGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResponderGatewayResource(fields);
}

/**
 * The AWSResponderGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResponderGateway = Effect.fn("AWSResponderGateway")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResponderGatewayProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSResponderGatewayPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResponderGatewayResourceTypeSchema,
      {
        propsSchema: AWSResponderGatewayPropsSchema,
        requestSchema: AWSResponderGatewayRequestSchema,
        outputsSchema: AWSResponderGatewayOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResponderGatewayResource =
      createAWSResponderGatewayDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

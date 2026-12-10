// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

interface HostedZoneTag {
  readonly Value: string;
  readonly Key: string;
}
const HostedZoneTag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value of ``Value`` depends on the operation that you want to perform:\n  +  *Add a tag to a health check or hosted zone*: ``Value`` is the value that you want to give the new tag.\n  +  *Edit a tag*: ``Value`` is the new value that you want to assign the tag.",
  }).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  Key: Schema.String.annotate({
    description:
      "The value of ``Key`` depends on the operation that you want to perform:\n  +  *Add a tag to a health check or hosted zone*: ``Key`` is the name that you want to give the new tag.\n  +  *Edit a tag*: ``Key`` is the name of the tag that you want to change the ``Value`` for.\n  +  *Delete a key*: ``Key`` is the name of the tag you want to remove.\n  +  *Give a name to a health check*: Edit the default ``Name`` tag. In the Amazon Route 53 console, the list of your health checks includes a *Name* column that lets you see the name that you've given to each health check.",
  }).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
}).annotate({
  description:
    "A complex type that contains information about a tag that you want to add or edit for the specified health check or hosted zone.",
  identifier: "HostedZoneTag",
});
type ResourceInputItems = globalThis.ReadonlyArray<HostedZoneTag>;
const ResourceInputItems = Schema.Array(HostedZoneTag)
  .annotate({
    description:
      "Adds, edits, or deletes tags for a health check or a hosted zone.\n For information about using tags for cost allocation, see [Using Cost Allocation Tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html) in the *User Guide*.",
  })
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
interface VPC {
  readonly VPCRegion: string;
  readonly VPCId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | string;
}
const VPC = Schema.Struct({
  VPCRegion: Schema.String.annotate({
    description:
      "*Private hosted zones only:* The region that an Amazon VPC was created in.\n  For public hosted zones, omit ``VPCs``, ``VPCId``, and ``VPCRegion``.",
  }),
  VPCId: Schema.Union([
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
    Schema.String.annotate({
      description:
        "*Private hosted zones only:* The ID of an Amazon VPC.\n  For public hosted zones, omit ``VPCs``, ``VPCId``, and ``VPCRegion``.",
    }),
  ]),
}).annotate({
  description:
    "*Private hosted zones only:* A complex type that contains information about an Amazon VPC. Route 53 Resolver uses the records in the private hosted zone to route traffic in that VPC. \n  For public hosted zones, omit ``VPCs``, ``VPCId``, and ``VPCRegion``.",
  identifier: "VPC",
});
interface HostedZoneFeatures {
  readonly EnableAcceleratedRecovery?: boolean;
}
const HostedZoneFeatures = Schema.Struct({
  EnableAcceleratedRecovery: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
}).annotate({
  description:
    "Represents the features configuration for a hosted zone, including the status of various features and any associated failure reasons.",
  identifier: "HostedZoneFeatures",
});
interface HostedZoneConfig {
  readonly Comment?: string;
}
const HostedZoneConfig = Schema.Struct({
  Comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Any comments that you want to include about the hosted zone.",
    }).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({
  description:
    "A complex type that contains an optional comment about your hosted zone. If you don't want to specify a comment, omit both the ``HostedZoneConfig`` and ``Comment`` elements.",
  identifier: "HostedZoneConfig",
});
interface QueryLoggingConfig {
  readonly CloudWatchLogsLogGroupArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "logs";
        readonly resource: "loggroup";
      }>
    | string;
}
const QueryLoggingConfig = Schema.Struct({
  CloudWatchLogsLogGroupArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("logs"),
          resource: Schema.Literal("loggroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the CloudWatch Logs log group that Amazon Route 53 is publishing logs to.",
    }),
  ]),
}).annotate({
  description:
    "A complex type that contains information about a configuration for DNS query logging.",
  identifier: "QueryLoggingConfig",
});
interface VPC_1 {
  readonly VPCRegion: string;
  readonly VPCId: string;
}
const VPC_1 = Schema.Struct({
  VPCRegion: Schema.String.annotate({
    description:
      "*Private hosted zones only:* The region that an Amazon VPC was created in.\n  For public hosted zones, omit ``VPCs``, ``VPCId``, and ``VPCRegion``.",
  }),
  VPCId: Schema.String.annotate({
    description:
      "*Private hosted zones only:* The ID of an Amazon VPC.\n  For public hosted zones, omit ``VPCs``, ``VPCId``, and ``VPCRegion``.",
  }),
}).annotate({
  description:
    "*Private hosted zones only:* A complex type that contains information about an Amazon VPC. Route 53 Resolver uses the records in the private hosted zone to route traffic in that VPC. \n  For public hosted zones, omit ``VPCs``, ``VPCId``, and ``VPCRegion``.",
  identifier: "VPC_1",
});
interface QueryLoggingConfig_1 {
  readonly CloudWatchLogsLogGroupArn: string;
}
const QueryLoggingConfig_1 = Schema.Struct({
  CloudWatchLogsLogGroupArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the CloudWatch Logs log group that Amazon Route 53 is publishing logs to.",
  }),
}).annotate({
  description:
    "A complex type that contains information about a configuration for DNS query logging.",
  identifier: "QueryLoggingConfig_1",
});
export interface AWSHostedZoneProps {
  readonly HostedZoneTags?: ResourceInputItems;
  readonly VPCs?: globalThis.ReadonlyArray<VPC>;
  readonly HostedZoneFeatures?: HostedZoneFeatures;
  readonly HostedZoneConfig?: HostedZoneConfig;
  readonly QueryLoggingConfig?: QueryLoggingConfig;
  readonly Name?: string;
}
export const AWSHostedZoneResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "route53",
  resource: "hostedzone",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});
export const AWSHostedZonePropsSchema = annotateResourceSchema(
  Schema.Struct({
    HostedZoneTags: Schema.optionalKey(ResourceInputItems),
    VPCs: Schema.optionalKey(
      Schema.Array(VPC)
        .annotate({
          description:
            "*Private hosted zones:* A complex type that contains information about the VPCs that are associated with the specified hosted zone.\n  For public hosted zones, omit ``VPCs``, ``VPCId``, and ``VPCRegion``.",
        })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    HostedZoneFeatures: Schema.optionalKey(HostedZoneFeatures),
    HostedZoneConfig: Schema.optionalKey(HostedZoneConfig),
    QueryLoggingConfig: Schema.optionalKey(QueryLoggingConfig),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the domain. Specify a fully qualified domain name, for example, *www.example.com*. The trailing dot is optional; Amazon Route 53 assumes that the domain name is fully qualified. This means that Route 53 treats *www.example.com* (without a trailing dot) and *www.example.com.* (with a trailing dot) as identical.\n If you're creating a public hosted zone, this is the name you have registered with your DNS registrar. If your domain name is registered with a registrar other than Route 53, change the name servers for your domain to the set of ``NameServers`` that are returned by the ``Fn::GetAtt`` intrinsic function.",
      }).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
  AWSHostedZoneResourceSchema,
);
export interface AWSHostedZoneOutputs {
  readonly Id?: string;
  readonly NameServers?: globalThis.ReadonlyArray<string>;
}
export const AWSHostedZoneOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  NameServers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "" }),
  ),
});
export interface AWSHostedZoneRequest {
  readonly HostedZoneTags?: ResourceInputItems;
  readonly VPCs?: globalThis.ReadonlyArray<VPC_1>;
  readonly HostedZoneFeatures?: HostedZoneFeatures;
  readonly HostedZoneConfig?: HostedZoneConfig;
  readonly QueryLoggingConfig?: QueryLoggingConfig_1;
  readonly Name?: string;
}
export const AWSHostedZoneRequestSchema = Schema.Struct({
  HostedZoneTags: Schema.optionalKey(ResourceInputItems),
  VPCs: Schema.optionalKey(
    Schema.Array(VPC_1)
      .annotate({
        description:
          "*Private hosted zones:* A complex type that contains information about the VPCs that are associated with the specified hosted zone.\n  For public hosted zones, omit ``VPCs``, ``VPCId``, and ``VPCRegion``.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  HostedZoneFeatures: Schema.optionalKey(HostedZoneFeatures),
  HostedZoneConfig: Schema.optionalKey(HostedZoneConfig),
  QueryLoggingConfig: Schema.optionalKey(QueryLoggingConfig_1),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the domain. Specify a fully qualified domain name, for example, *www.example.com*. The trailing dot is optional; Amazon Route 53 assumes that the domain name is fully qualified. This means that Route 53 treats *www.example.com* (without a trailing dot) and *www.example.com.* (with a trailing dot) as identical.\n If you're creating a public hosted zone, this is the name you have registered with your DNS registrar. If your domain name is registered with a registrar other than Route 53, change the name servers for your domain to the set of ``NameServers`` that are returned by the ``Fn::GetAtt`` intrinsic function.",
    }).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
});
/**
 * The AWSHostedZoneRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSHostedZoneRelationshipIssues = [];
export const AWSHostedZoneResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("route53"),
  resource: Schema.Literal("hostedzone"),
});
/**
 * The AWSHostedZoneResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSHostedZoneResource<
  Props = AWSHostedZoneProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "route53";
  readonly resource: "hostedzone";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "route53",
        resource: "hostedzone",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSHostedZoneOutputs>["Id"] {
    const value: Required<AWSHostedZoneOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSHostedZoneOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get NameServers(): Required<AWSHostedZoneOutputs>["NameServers"] {
    const value: Required<AWSHostedZoneOutputs>["NameServers"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "NameServers",
        Schema.requiredKey(AWSHostedZoneOutputsSchema.fields.NameServers),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSHostedZoneOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSHostedZoneOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSHostedZoneDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHostedZoneResource<Props> {
  const resource: AWSHostedZoneResource<Props> =
    new AWSHostedZoneResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSHostedZone resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSHostedZone = Effect.fn("AWSHostedZone")(function* (input: {
  logicalId: string;
  props: AWSHostedZoneProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSHostedZonePropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSHostedZoneResourceTypeSchema, {
    propsSchema: AWSHostedZonePropsSchema,
    requestSchema: AWSHostedZoneRequestSchema,
    outputsSchema: AWSHostedZoneOutputsSchema,
    props,
  });
  const resource: AWSHostedZoneResource = createAWSHostedZoneDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});

// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const VpcSettings = Schema.Struct({
  SubnetIds: Schema.Array(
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
      description:
        "The identifiers of the subnets for the directory servers. The two subnets must be in different Availability Zones. AWS Directory Service specifies a directory server and a DNS server in each of these subnets.",
    })
    .check(Schema.isUnique()),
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
    Schema.String.annotate({
      description:
        "The identifier of the VPC in which to create the directory.",
    }),
  ]),
}).annotate({ identifier: "VpcSettings" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of the tag" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag);

const VpcSettings_1 = Schema.Struct({
  SubnetIds: Schema.Array(Schema.String)
    .annotate({
      description:
        "The identifiers of the subnets for the directory servers. The two subnets must be in different Availability Zones. AWS Directory Service specifies a directory server and a DNS server in each of these subnets.",
    })
    .check(Schema.isUnique()),
  VpcId: Schema.String.annotate({
    description: "The identifier of the VPC in which to create the directory.",
  }),
}).annotate({ identifier: "VpcSettings_1" });

export type AWSSimpleADProps = typeof AWSSimpleADPropsSchema.Type;

export const AWSSimpleADResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "directoryservice",
  resource: "simplead",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Size"],
      ["VpcSettings"],
      ["Name"],
      ["Password"],
      ["ShortName"],
      ["Description"],
      ["CreateAlias"],
    ],
  },
  primaryIdentifier: ["/properties/DirectoryId"],
});

export const AWSSimpleADPropsSchema = annotateResourceSchema(
  Schema.Struct({
    CreateAlias: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "The name of the configuration set.",
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "Description for the directory." }),
    ),
    EnableSso: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether to enable single sign-on for a Simple Active Directory in AWS.",
      }),
    ),
    Name: Schema.String.annotate({
      description:
        "The fully qualified domain name for the AWS Managed Simple AD directory.",
    }),
    Password: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The password for the default administrative user named Admin.",
      }),
    ),
    ShortName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The NetBIOS name for your domain.",
      }),
    ),
    Size: Schema.String.annotate({ description: "The size of the directory." }),
    VpcSettings: VpcSettings,
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSSimpleADResourceSchema,
);

export type AWSSimpleADOutputs = typeof AWSSimpleADOutputsSchema.Type;

export const AWSSimpleADOutputsSchema = Schema.Struct({
  Alias: Schema.optionalKey(
    Schema.String.annotate({ description: "The alias for a directory." }),
  ),
  DnsIpAddresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The IP addresses of the DNS servers for the directory, such as [ "172.31.3.154", "172.31.63.203" ].',
    }),
  ),
  DirectoryId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier for a directory.",
    }),
  ),
});

export type AWSSimpleADRequest = typeof AWSSimpleADRequestSchema.Type;

export const AWSSimpleADRequestSchema = Schema.Struct({
  CreateAlias: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The name of the configuration set.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description for the directory." }),
  ),
  EnableSso: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to enable single sign-on for a Simple Active Directory in AWS.",
    }),
  ),
  Name: Schema.String.annotate({
    description:
      "The fully qualified domain name for the AWS Managed Simple AD directory.",
  }),
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The password for the default administrative user named Admin.",
    }),
  ),
  ShortName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The NetBIOS name for your domain.",
    }),
  ),
  Size: Schema.String.annotate({ description: "The size of the directory." }),
  VpcSettings: VpcSettings_1,
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSSimpleADResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSimpleADResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("directoryservice"),
  resource: Schema.tag("simplead"),
});

/**
 * The AWSSimpleADResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSimpleADResource<
  Props = AWSSimpleADProps,
> extends ResourceDeclaration<
  typeof AWSSimpleADResourceTypeSchema.Type,
  Props
> {
  /**
   * The Alias getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Alias() {
    return this.readOutput(
      "Alias",
      Schema.requiredKey(AWSSimpleADOutputsSchema.fields.Alias),
    );
  }
  /**
   * The DnsIpAddresses getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DnsIpAddresses() {
    return this.readOutput(
      "DnsIpAddresses",
      Schema.requiredKey(AWSSimpleADOutputsSchema.fields.DnsIpAddresses),
    );
  }
  /**
   * The DirectoryId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DirectoryId() {
    return this.readOutput(
      "DirectoryId",
      Schema.requiredKey(AWSSimpleADOutputsSchema.fields.DirectoryId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSimpleADOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSimpleADOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSimpleADDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSimpleADDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSimpleADResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSimpleADResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSimpleADResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSimpleADResource(fields);
}

/**
 * The AWSSimpleAD function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSimpleAD = Effect.fn("AWSSimpleAD")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSimpleADProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSimpleADPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSimpleADResourceTypeSchema,
    {
      propsSchema: AWSSimpleADPropsSchema,
      requestSchema: AWSSimpleADRequestSchema,
      outputsSchema: AWSSimpleADOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSimpleADResource = createAWSSimpleADDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
